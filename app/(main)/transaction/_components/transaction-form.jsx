// "use client";

// import { Suspense, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { CalendarIcon, Loader2 } from "lucide-react";
// import { format } from "date-fns";
// import { useRouter, useSearchParams } from "next/navigation";
// import useFetch from "@/hooks/use-fetch";
// import { toast } from "sonner";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Switch } from "@/components/ui/switch";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover";
// // import { Calendar } from "@/components/ui/calendar";
// import { CreateAccountDrawer } from "@/components/create-account-drawer";
// import { cn } from "@/lib/utils";
// import { createTransaction, updateTransaction } from "@/actions/transaction";
// import { transactionSchema } from "@/app/lib/schema";
// import { ReceiptScanner } from "./receipt-scanner";
// import CustomCalendar from "@/components/ui/customcalendar";

// function AddTransactionFormInner({
//   accounts,
//   categories,
//   editMode = false,
//   initialData = null,
// }) {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const editId = searchParams.get("edit");

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     watch,
//     setValue,
//     getValues,
//     reset,
//   } = useForm({
//     resolver: zodResolver(transactionSchema),
//     defaultValues:
//       editMode && initialData
//         ? {
//             type: initialData.type,
//             amount: initialData.amount.toString(),
//             description: initialData.description,
//             accountId: initialData.accountId,
//             category: initialData.category,
//             date: new Date(initialData.date),
//             isRecurring: initialData.isRecurring,
//             ...(initialData.recurringInterval && {
//               recurringInterval: initialData.recurringInterval,
//             }),
//           }
//         : {
//             type: "EXPENSE",
//             amount: "",
//             description: "",
//             accountId: accounts.find((ac) => ac.isDefault)?.id,
//             date: new Date(),
//             isRecurring: false,
//           },
//   });

//   const {
//     loading: transactionLoading,
//     fn: transactionFn,
//     data: transactionResult,
//   } = useFetch(editMode ? updateTransaction : createTransaction);

//   const onSubmit = (data) => {
//     const formData = {
//       ...data,
//       amount: parseFloat(data.amount),
//     };
//     if (editMode) {
//       transactionFn(editId, formData);
//     } else {
//       transactionFn(formData);
//     }
//   };

//   const handleScanComplete = (scannedData) => {
//     if (scannedData) {
//       setValue("amount", scannedData.amount.toString());
//       setValue("date", new Date(scannedData.date));
//       if (scannedData.description) setValue("description", scannedData.description);
//       if (scannedData.category) setValue("category", scannedData.category);
//       toast.success("Receipt scanned successfully");
//     }
//   };

//   useEffect(() => {
//     if (transactionResult?.success && !transactionLoading) {
//       toast.success(
//         editMode ? "Transaction updated successfully" : "Transaction created successfully"
//       );
//       reset();
//       router.push(`/account/${transactionResult.data.accountId}`);
//     }
//   }, [transactionResult, transactionLoading, editMode, reset, router]);

//   const type = watch("type");
//   const isRecurring = watch("isRecurring");
//   const date = watch("date");

//   const filteredCategories = categories.filter(
//     (category) => category.type === type
//   );

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//       {!editMode && (
//         <div className="mb-4">
//           <ReceiptScanner onScanComplete={handleScanComplete} />
//         </div>
//       )}

//       {/* Type */}
//       <div className="space-y-2">
//         <label className="text-sm font-medium text-foreground">Type</label>
//         <Select
//           onValueChange={(value) => setValue("type", value)}
//           defaultValue={type}
//         >
//           <SelectTrigger>
//             <SelectValue placeholder="Select type" />
//           </SelectTrigger>
//           <SelectContent>
//             <SelectItem value="EXPENSE">Expense</SelectItem>
//             <SelectItem value="INCOME">Income</SelectItem>
//           </SelectContent>
//         </Select>
//         {errors.type && (
//           <p className="text-sm text-destructive">{errors.type.message}</p>
//         )}
//       </div>

//       {/* Amount & Account */}
//       <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
//         <div className="space-y-2">
//           <label className="text-sm font-medium text-foreground">Amount</label>
//           <Input
//             type="number"
//             step="0.01"
//             placeholder="0.00"
//             {...register("amount")}
//             className="w-full"
//           />
//           {errors.amount && (
//             <p className="text-sm text-destructive">{errors.amount.message}</p>
//           )}
//         </div>

//         <div className="space-y-2">
//           <label className="text-sm font-medium text-foreground">Account</label>
//           <Select
//             onValueChange={(value) => setValue("accountId", value)}
//             defaultValue={getValues("accountId") || undefined}
//           >
//             <SelectTrigger>
//               <SelectValue placeholder="Select account" />
//             </SelectTrigger>
//             <SelectContent>
//               {accounts.map((account) => (
//                 <SelectItem key={account.id} value={account.id}>
//                   {account.name} (${parseFloat(account.balance).toFixed(2)})
//                 </SelectItem>
//               ))}
//               <CreateAccountDrawer>
//                 <Button
//                   variant="ghost"
//                   className="flex w-full items-center justify-start gap-2 px-2 text-sm"
//                 >
//                   + Create Account
//                 </Button>
//               </CreateAccountDrawer>
//             </SelectContent>
//           </Select>
//           {errors.accountId && (
//             <p className="text-sm text-destructive">{errors.accountId.message}</p>
//           )}
//         </div>
//       </div>

//       {/* Category */}
//       <div className="space-y-2">
//         <label className="text-sm font-medium text-foreground">Category</label>
//         <Select
//           onValueChange={(value) => setValue("category", value)}
//           defaultValue={getValues("category") || undefined}
//         >
//           <SelectTrigger>
//             <SelectValue placeholder="Select category" />
//           </SelectTrigger>
//           <SelectContent>
//             {filteredCategories.map((category) => (
//               <SelectItem key={category.id} value={category.id}>
//                 {category.name}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>
//         {errors.category && (
//           <p className="text-sm text-destructive">{errors.category.message}</p>
//         )}
//       </div>

//       {/* Date */}
//       <div className="space-y-2">
//         <label className="text-sm font-medium text-foreground">Date</label>
//         <Popover>
//           <PopoverTrigger asChild>
//             <Button
//               variant="outline"
//               className={cn(
//                 "flex w-full items-center justify-between border bg-background px-3 text-left font-normal",
//                 !date && "text-muted-foreground"
//               )}
//             >
//               <span>{date ? format(date, "PPP") : "Pick a date"}</span>
//               <CalendarIcon className="h-4 w-4 opacity-50" />
//             </Button>
//           </PopoverTrigger>
//           <PopoverContent className="w-auto p-0" align="start">
//             {/* <Calendar
//               mode="single"
//               selected={date}
//               onSelect={(date) => setValue("date", date)}
//               disabled={(date) =>
//                 date > new Date() || date < new Date("1900-01-01")
//               }
//               initialFocus
//             /> */}
//             <CustomCalendar
//   selected={date}
//   onSelect={(date) => setValue("date", date)}
//   disabled={(date) =>
//     date > new Date() || date < new Date("1900-01-01")
//   }
// />
//           </PopoverContent>
//         </Popover>
//         {errors.date && (
//           <p className="text-sm text-destructive">{errors.date.message}</p>
//         )}
//       </div>

//       {/* Description */}
//       <div className="space-y-2">
//         <label className="text-sm font-medium text-foreground">Description</label>
//         <Input
//           placeholder="Transaction description..."
//           {...register("description")}
//           className="w-full"
//         />
//         {errors.description && (
//           <p className="text-sm text-destructive">{errors.description.message}</p>
//         )}
//       </div>

//       {/* Recurring */}
//       <div className="flex flex-col gap-2 rounded-xl border border-muted bg-muted/40 p-4 shadow-sm md:flex-row md:justify-between md:items-center">
//         <div className="space-y-1">
//           <label className="text-sm font-medium text-foreground">Recurring Transaction</label>
//           <p className="text-xs text-muted-foreground">Schedule to repeat automatically</p>
//         </div>
//         <Switch
//           checked={isRecurring}
//           onCheckedChange={(checked) => setValue("isRecurring", checked)}
//         />
//       </div>

//       {isRecurring && (
//         <div className="space-y-2">
//           <label className="text-sm font-medium text-foreground">Recurrence interval</label>
//           <Select
//             onValueChange={(value) => setValue("recurringInterval", value)}
//             defaultValue={getValues("recurringInterval") || undefined}
//           >
//             <SelectTrigger>
//               <SelectValue placeholder="Select interval" />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="DAILY">Daily</SelectItem>
//               <SelectItem value="WEEKLY">Weekly</SelectItem>
//               <SelectItem value="MONTHLY">Monthly</SelectItem>
//               <SelectItem value="YEARLY">Yearly</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>
//       )}

//       {/* Buttons - Fixed Layout */}
//       <div className="mt-8 flex w-full flex-col gap-3 pb-8 md:flex-row md:gap-4">
//   <Button
//     type="button"
//     variant="outline"
//     className="w-full flex-1"
//     style={{ cursor: "pointer" }}
//     onClick={() => router.back()}
//   >
//     Cancel
//   </Button>
//   <Button
//     type="submit"
//     className="w-full flex-1"
//     style={{ cursor: "pointer" }}
//     disabled={transactionLoading}
//   >
//     {transactionLoading ? (
//       <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> {editMode ? "Updating..." : "Creating..."}</>
//     ) : editMode ? "Update Transaction" : "Create Transaction"}
//   </Button>
// </div>
//     </form>
//   );
// }

// export function AddTransactionForm(props) {
//   return (
//     <Suspense fallback={<div>Loading form...</div>}>
//       <AddTransactionFormInner {...props} />
//     </Suspense>
//   );
// }

"use client";

import { Suspense, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarIcon, Loader2 } from "lucide-react";
import { format } from "date-fns";
import { useRouter, useSearchParams } from "next/navigation";
import useFetch from "@/hooks/use-fetch";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CreateAccountDrawer } from "@/components/create-account-drawer";
import { cn } from "@/lib/utils";
import { createTransaction, updateTransaction } from "@/actions/transaction";
import { transactionSchema } from "@/app/lib/schema";
import { ReceiptScanner } from "./receipt-scanner";
import CustomCalendar from "@/components/ui/customcalendar";

function AddTransactionFormInner({
  accounts,
  categories,
  editMode = false,
  initialData = null,
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    getValues,
    reset,
  } = useForm({
    resolver: zodResolver(transactionSchema),
    defaultValues:
      editMode && initialData
        ? {
            type: initialData.type,
            amount: initialData.amount.toString(),
            description: initialData.description,
            accountId: initialData.accountId,
            category: initialData.category,
            date: new Date(initialData.date),
            isRecurring: initialData.isRecurring,
            ...(initialData.recurringInterval && {
              recurringInterval: initialData.recurringInterval,
            }),
          }
        : {
            type: "EXPENSE",
            amount: "",
            description: "",
            accountId: accounts.find((ac) => ac.isDefault)?.id,
            date: new Date(),
            isRecurring: false,
          },
  });

  const {
    loading: transactionLoading,
    fn: transactionFn,
    data: transactionResult,
  } = useFetch(editMode ? updateTransaction : createTransaction);

  const onSubmit = (data) => {
    const formData = {
      ...data,
      amount: parseFloat(data.amount),
    };
    if (editMode) {
      transactionFn(editId, formData);
    } else {
      transactionFn(formData);
    }
  };

  const handleScanComplete = (scannedData) => {
    if (scannedData) {
      setValue("amount", scannedData.amount.toString());
      setValue("date", new Date(scannedData.date));
      if (scannedData.description) setValue("description", scannedData.description);
      if (scannedData.category) setValue("category", scannedData.category);
      toast.success("Receipt scanned successfully");
    }
  };

  useEffect(() => {
    if (transactionResult?.success && !transactionLoading) {
      toast.success(
        editMode ? "Transaction updated successfully" : "Transaction created successfully"
      );
      reset();
      router.push(`/account/${transactionResult.data.accountId}`);
    }
  }, [transactionResult, transactionLoading, editMode, reset, router]);

  const type = watch("type");
  const isRecurring = watch("isRecurring");
  const date = watch("date");

  const filteredCategories = categories.filter(
    (category) => category.type === type
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {!editMode && (
        <div className="mb-4">
          <ReceiptScanner onScanComplete={handleScanComplete} />
        </div>
      )}

      {/* Type */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Type</label>
        <Select
          onValueChange={(value) => setValue("type", value)}
          defaultValue={type}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="EXPENSE">Expense</SelectItem>
            <SelectItem value="INCOME">Income</SelectItem>
          </SelectContent>
        </Select>
        {errors.type && (
          <p className="text-sm text-destructive">{errors.type.message}</p>
        )}
      </div>

      {/* Amount & Account */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Amount</label>
          <Input
            type="number"
            step="0.01"
            placeholder="0.00"
            {...register("amount")}
            className="w-full"
          />
          {errors.amount && (
            <p className="text-sm text-destructive">{errors.amount.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Account</label>
          <Select
            onValueChange={(value) => setValue("accountId", value)}
            defaultValue={getValues("accountId") || undefined}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select account" />
            </SelectTrigger>
            <SelectContent>
              {accounts.map((account) => (
                <SelectItem key={account.id} value={account.id}>
                  {account.name} (${parseFloat(account.balance).toFixed(2)})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <CreateAccountDrawer>
            <Button
              variant="ghost"
              className="flex w-full items-center justify-start gap-2 px-2 text-sm font-bold border rounded-md mt-1"
            >
              + Create New Account
            </Button>
          </CreateAccountDrawer>
          
          {errors.accountId && (
            <p className="text-sm text-destructive">{errors.accountId.message}</p>
          )}
        </div>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Category</label>
        <Select
          onValueChange={(value) => setValue("category", value)}
          defaultValue={getValues("category") || undefined}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {filteredCategories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.category && (
          <p className="text-sm text-destructive">{errors.category.message}</p>
        )}
      </div>

      {/* Date */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Date</label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "flex w-full items-center justify-between border bg-background px-3 text-left font-normal",
                !date && "text-muted-foreground"
              )}
            >
              <span>{date ? format(date, "PPP") : "Pick a date"}</span>
              <CalendarIcon className="h-4 w-4 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CustomCalendar
              selected={date}
              onSelect={(date) => setValue("date", date)}
              disabled={(date) =>
                date > new Date() || date < new Date("1900-01-01")
              }
            />
          </PopoverContent>
        </Popover>
        {errors.date && (
          <p className="text-sm text-destructive">{errors.date.message}</p>
        )}
      </div>

      {/* Description */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Description</label>
        <Input
          placeholder="Transaction description..."
          {...register("description")}
          className="w-full"
        />
        {errors.description && (
          <p className="text-sm text-destructive">{errors.description.message}</p>
        )}
      </div>

      {/* Recurring */}
      <div className="flex flex-col gap-2 rounded-xl border border-muted bg-muted/40 p-4 shadow-sm md:flex-row md:justify-between md:items-center">
        <div className="space-y-1">
          <label className="text-sm font-medium text-foreground">Recurring Transaction</label>
          <p className="text-xs text-muted-foreground">Schedule to repeat automatically</p>
        </div>
        <Switch
          checked={isRecurring}
          onCheckedChange={(checked) => setValue("isRecurring", checked)}
        />
      </div>

      {isRecurring && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Recurrence interval</label>
          <Select
            onValueChange={(value) => setValue("recurringInterval", value)}
            defaultValue={getValues("recurringInterval") || undefined}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select interval" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="DAILY">Daily</SelectItem>
              <SelectItem value="WEEKLY">Weekly</SelectItem>
              <SelectItem value="MONTHLY">Monthly</SelectItem>
              <SelectItem value="YEARLY">Yearly</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Buttons */}
      <div className="mt-8 flex w-full flex-col gap-3 pb-8 md:flex-row md:gap-4">
        <Button
          type="button"
          variant="outline"
          className="w-full flex-1 h-14 text-lg font-semibold"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="w-full flex-1 h-14 text-lg font-semibold"
          disabled={transactionLoading}
        >
          {transactionLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {editMode ? "Updating..." : "Creating..."}
            </>
          ) : editMode ? "Update Transaction" : "Create Transaction"}
        </Button>
      </div>
    </form>
  );
}

export function AddTransactionForm(props) {
  return (
    <Suspense fallback={<div>Loading form...</div>}>
      <AddTransactionFormInner {...props} />
    </Suspense>
  );
}