// "use client";

// import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
// import Link from "next/link";
// import Image from "next/image";
// import { LayoutDashboard } from "lucide-react";

// // import{checkUser} from "@lib/checkUser";

// export default function Header() {

//   const { isSignedIn, isLoaded } = useUser();

//   if (!isLoaded) return null;


//   return (
//     <header className="flex justify-between items-center p-4 bg-white shadow">
      
//       {/* Logo */}
//       <nav>
//         <Link href="/">
//           <Image
//             src="/logo.jpg"
//             alt="Finexis logo"
//             height={60}
//             width={200}
//             className="h-12 w-auto object-contain"
//           />
//         </Link>
//       </nav>

//       {/* Right Side */}
//       <div className="flex items-center gap-4">

//         {/* Navigation Links (only when logged in) */}
//         {isSignedIn && (
//           <div className="flex items-center gap-3">

//             {/* Dashboard */}
//             <Link
//               href="/dashboard"
//               className="flex items-center gap-2 border px-3 py-2 rounded-md hover:bg-gray-100"
//             >
//               <LayoutDashboard size={18} />
//               <span className="hidden md:inline">Dashboard</span>
//             </Link>

//             {/* Add Transaction */}
//             <Link
//               href="/transaction/create"
//               className="flex items-center gap-2 border px-3 py-2 rounded-md hover:bg-gray-100"
//             >
//               <span>➕</span>
//               <span className="hidden md:inline">Add Transaction</span>
//             </Link>

//           </div>
//         )}

//         {/* Auth Section */}
//         {isSignedIn ? (
//          <UserButton
//   appearance={{
//     elements: {
//       avatarBox: "!w-10 !h-10 [&_img]:!w-full [&_img]:!h-full",
//     },
//   }}
//           />
//         ) : (
//           <SignInButton forceRedirectUrl="/dashboard">
//             <button className="border px-4 py-2 rounded-md hover:bg-gray-100">
//               Login
//             </button>
//           </SignInButton>
//         )}

//       </div>
//     </header>
//   );
// }

"use client";

import { useUser, SignInButton, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";
import { LayoutDashboard, ArrowLeftRight } from "lucide-react";

export default function Header() {
  const { isSignedIn, isLoaded } = useUser();

  if (!isLoaded) return null;

  return (
    <header className="flex justify-between items-center px-6 py-3 bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">

      {/* Logo */}
      <nav>
        <Link href="/" className="inline-block group">
          <Image
            src="/logo1.png"
            alt="Finexis logo"
            width={260}
            height={80}
            className="h-16 w-auto object-contain transition-transform duration-500 ease-in-out group-hover:rotate-6 group-hover:scale-105"
          />
        </Link>
      </nav>

      {/* Right Side */}
      <div className="flex items-center gap-3">

        {isSignedIn && (
          <div className="flex items-center gap-2">

            {/* Dashboard */}
            <Link
              href="/dashboard"
              className="group flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
            >
              <LayoutDashboard
                size={17}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <span className="hidden md:inline">Dashboard</span>
            </Link>

            {/* Add Transaction */}
            <Link
              href="/transaction/create"
              className="group relative overflow-hidden flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-[1.03] hover:shadow-[0_4px_20px_rgba(37,99,235,0.35)] active:scale-[0.97] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            >
              {/* Dollar rain */}
              <span className="absolute top-[-20px] left-[10%] text-xs opacity-0 group-hover:animate-[fall_0.6s_ease-in_0s_forwards]">$</span>
              <span className="absolute top-[-20px] left-[35%] text-xs opacity-0 group-hover:animate-[fall_0.6s_ease-in_0.08s_forwards]">$</span>
              <span className="absolute top-[-20px] left-[60%] text-xs opacity-0 group-hover:animate-[fall_0.6s_ease-in_0.04s_forwards]">$</span>
              <span className="absolute top-[-20px] left-[82%] text-xs opacity-0 group-hover:animate-[fall_0.6s_ease-in_0.12s_forwards]">$</span>

              <ArrowLeftRight
                size={16}
                className="relative z-10 transition-transform duration-300 group-hover:rotate-12"
              />
              <span className="relative z-10 hidden md:inline">Add Transaction</span>
            </Link>

          </div>
        )}

        {/* Auth */}
        {isSignedIn ? (
          <UserButton
            appearance={{
              elements: {
                avatarBox: "!w-10 !h-10 [&_img]:!w-full [&_img]:!h-full",
              },
            }}
          />
        ) : (
          <SignInButton forceRedirectUrl="/dashboard">
            <button className="px-4 py-2 rounded-lg text-sm font-medium border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200">
              Login
            </button>
          </SignInButton>
        )}

      </div>
    </header>
  );
}