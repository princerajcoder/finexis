

"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

// ✅ SAFE SERIALIZER
const serializeDecimal = (obj) => {
  const serialized = { ...obj };

  if (obj.balance !== undefined && obj.balance !== null) {
    serialized.balance = Number(obj.balance);
  }

  if (obj.amount !== undefined && obj.amount !== null) {
    serialized.amount = Number(obj.amount);
  }

  return serialized;
};



// =====================================================
// ✅ GET ACCOUNT WITH TRANSACTIONS (SECURE)
// =====================================================
export async function getAccountWithTransactions(accountId) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    // ✅ FIX: use findFirst + ownership check
    const account = await db.account.findFirst({
      where: {
        id: accountId,
        userId: user.id,
      },
      include: {
        transactions: {
          orderBy: { date: "desc" },
        },
        _count: {
          select: { transactions: true },
        },
      },
    });

    if (!account) return null;

    return {
      ...serializeDecimal(account),
      transactions: account.transactions.map(serializeDecimal),
    };
  } catch (error) {
    console.error("getAccountWithTransactions error:", error);
    return null;
  }
}



// =====================================================
// ✅ BULK DELETE TRANSACTIONS
// =====================================================
export async function bulkDeleteTransactions(transactionIds) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    // ✅ Fetch transactions belonging to user
    const transactions = await db.transaction.findMany({
      where: {
        id: { in: transactionIds },
        userId: user.id,
      },
    });

    // ✅ Calculate balance changes
    const accountBalanceChanges = transactions.reduce((acc, t) => {
      const amount = Number(t.amount) || 0;

      const change =
        t.type === "EXPENSE"
          ? amount
          : -amount;

      acc[t.accountId] = (acc[t.accountId] || 0) + change;

      return acc;
    }, {});

    // ✅ Transaction block
    await db.$transaction(async (tx) => {
      // Delete transactions
      await tx.transaction.deleteMany({
        where: {
          id: { in: transactionIds },
          userId: user.id,
        },
      });

      // Update balances
      for (const [accountId, change] of Object.entries(accountBalanceChanges)) {
        await tx.account.update({
          where: { id: accountId },
          data: {
            balance: {
              increment: change,
            },
          },
        });
      }
    });

    revalidatePath("/dashboard");
    revalidatePath("/account");

    return { success: true };
  } catch (error) {
    console.error("bulkDeleteTransactions error:", error);
    return { success: false, error: error.message };
  }
}



// =====================================================
// ✅ UPDATE DEFAULT ACCOUNT (SECURE)
// =====================================================
export async function updateDefaultAccount(accountId) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) throw new Error("User not found");

    // ✅ Ensure account belongs to user FIRST
    const account = await db.account.findFirst({
      where: {
        id: accountId,
        userId: user.id,
      },
    });

    if (!account) throw new Error("Account not found");

    // ✅ Remove previous default
    await db.account.updateMany({
      where: {
        userId: user.id,
        isDefault: true,
      },
      data: { isDefault: false },
    });

    // ✅ Set new default
    const updated = await db.account.update({
      where: { id: account.id },
      data: { isDefault: true },
    });

    revalidatePath("/dashboard");

    return {
      success: true,
      data: serializeDecimal(updated),
    };
  } catch (error) {
    console.error("updateDefaultAccount error:", error);
    return { success: false, error: error.message };
  }
}