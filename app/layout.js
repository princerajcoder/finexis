// import { Inter } from "next/font/google";
// import "./globals.css";
// import Header from "@/components/Header";
// import { ClerkProvider } from "@clerk/nextjs";
// import { checkUser } from "@/lib/checkUser";
// import { Toaster } from "sonner";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata = {
//   title: "Finexis",
//   description: "One stop Finance Platform",
// };

// export default async function RootLayout({ children }) {
//   await checkUser();

//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         <ClerkProvider>
//           <Header />
//           <main className="min-h-screen">{children}</main>
//            <Toaster richColors />
//           <footer className="bg-blue-50 py-6">
//             <div className="container mx-auto px-4 text-center text-gray-600">
//               <p>made with ❤️ by prince raj © 2026</p>
//             </div>
//           </footer>
//         </ClerkProvider>
//       </body>
//     </html>
//   );
// }

// import { Inter } from "next/font/google";
// import "./globals.css";
// import Header from "@/components/Header";
// import { ClerkProvider } from "@clerk/nextjs";
// import { checkUser } from "@/lib/checkUser";
// import { Toaster } from "sonner";

// const inter = Inter({ subsets: ["latin"] });

// export const metadata = {
//   title: "Finexis",
//   description: "One stop Finance Platform",
// };

// export default async function RootLayout({ children }) {
//   return (
//     <ClerkProvider>  {/* ✅ ClerkProvider wraps everything first */}
//       <html lang="en">
//         <body className={inter.className}>
//           <RootLayoutInner>{children}</RootLayoutInner>
//         </body>
//       </html>
//     </ClerkProvider>
//   );
// }

// // ✅ checkUser() runs inside ClerkProvider context
// async function RootLayoutInner({ children }) {
//   await checkUser();

//   return (
//     <>
//       <Header />
//       <main className="min-h-screen">{children}</main>
//       <Toaster richColors />
//       <footer className="bg-blue-50 py-6">
//         <div className="container mx-auto px-4 text-center text-gray-600">
//           <p>made with ❤️ by prince raj © 2026</p>
//         </div>
//       </footer>
//     </>
//   );
// }

import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Finexis",
  description: "One stop Finance Platform",
  icons: {
    icon: "/logofevi.png",
  },
};

export default async function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.className} overflow-x-hidden`}>
          <TooltipProvider>
            <RootLayoutInner>{children}</RootLayoutInner>
          </TooltipProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}

async function RootLayoutInner({ children }) {
  const { checkUser } = await import("@/lib/checkUser");
  await checkUser();

  return (
    <>
      <Header />
      <main className="min-h-screen">{children}</main>
      <Toaster richColors />
      <footer className="bg-blue-50 py-6">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>made with ❤️ by prince raj © 2026</p>
        </div>
      </footer>
    </>
  );
}