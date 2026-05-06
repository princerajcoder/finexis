import { checkUser } from "@/lib/checkUser";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";


export default async function DashboardPage() {
  const { userId } = auth();

  // Protect route
  if (!userId) {
    redirect("/");
  }

  const user = await checkUser();

  if (!user) {
    redirect("/");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welcome back, {user.name || user.email}! 🚀</p>
    </div>
  );
}
