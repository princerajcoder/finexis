// "use client";

// import { useRef, useEffect } from "react";
// import { Camera, Loader2 } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { toast } from "sonner";
// import useFetch from "@/hooks/use-fetch";
// import { scanReceipt } from "@/actions/transaction";

// export function ReceiptScanner({ onScanComplete }) {
//   const fileInputRef = useRef(null);

//   const {
//     loading: scanReceiptLoading,
//     fn: scanReceiptFn,
//     data: scannedData,
//   } = useFetch(scanReceipt);

//   const handleReceiptScan = async (file) => {
//     if (file.size > 5 * 1024 * 1024) {
//       toast.error("File size should be less than 5MB");
//       return;
//     }

//     // ✅ Convert File to base64 before sending
//     const reader = new FileReader();
//     reader.onloadend = async () => {
//       const base64 = reader.result.split(",")[1]; // strip data:image/...;base64,
//       const mimeType = file.type;
//       await scanReceiptFn({ base64, mimeType });
//     };
//     reader.readAsDataURL(file);
//   };

//   useEffect(() => {
//     if (scannedData && !scanReceiptLoading) {
//       onScanComplete(scannedData);
//       toast.success("Receipt scanned successfully");
//     }
//   }, [scanReceiptLoading, scannedData, onScanComplete]);

//   return (
//     <div className="flex items-center gap-4">
//       <input
//         type="file"
//         ref={fileInputRef}
//         className="hidden"
//         accept="image/*"
//         capture="environment"
//         onChange={(e) => {
//           const file = e.target.files?.[0];
//           if (file) handleReceiptScan(file);
//         }}
//       />
//       <Button
//         type="button"
//         variant="outline"
//         className="w-full h-10 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 animate-gradient hover:opacity-90 transition-opacity text-white hover:text-white"
//         onClick={() => fileInputRef.current?.click()}
//         disabled={scanReceiptLoading}
//       >
//         {scanReceiptLoading ? (
//           <>
//             <Loader2 className="mr-2 animate-spin" />
//             <span>Scanning Receipt...</span>
//           </>
//         ) : (
//           <>
//             <Camera className="mr-2" />
//             <span>Scan Receipt with AI</span>
//           </>
//         )}
//       </Button>
//     </div>
//   );
// }

"use client";

import { useRef, useEffect, useCallback } from "react";
import { Camera, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import useFetch from "@/hooks/use-fetch";
import { scanReceipt } from "@/actions/transaction";

export function ReceiptScanner({ onScanComplete }) {
  const fileInputRef = useRef(null);
  const hasProcessedRef = useRef(false);

  const {
    loading: scanReceiptLoading,
    fn: scanReceiptFn,
    data: scannedData,
    setData: setScannedData,
  } = useFetch(scanReceipt);

  const handleReceiptScan = useCallback(
    async (file) => {
      if (scanReceiptLoading) return;

      if (!file) return;

      if (file.size > 5 * 1024 * 1024) {
        toast.error("File size should be less than 5MB");
        return;
      }

      if (!file.type.startsWith("image/")) {
        toast.error("Only image files are supported");
        return;
      }

      hasProcessedRef.current = false; // ✅ reset before new scan

      const reader = new FileReader();

      reader.onloadend = async () => {
        const base64 = reader.result?.split(",")[1];

        if (!base64) {
          toast.error("Failed to process the image. Please try again.");
          return;
        }

        await scanReceiptFn({ base64, mimeType: file.type });
        // ✅ Toast fires exactly once — right after the fn resolves
        // toast.success("");
      };

      reader.onerror = () => {
        toast.error("Failed to read the file. Please try again.");
      };

      reader.readAsDataURL(file);
    },
    [scanReceiptLoading, scanReceiptFn]
  );

  useEffect(() => {
    // ✅ Only handle callback + cleanup, NO toast here
    if (scannedData && !scanReceiptLoading && !hasProcessedRef.current) {
      hasProcessedRef.current = true;

      if (onScanComplete) onScanComplete(scannedData);

      setScannedData(null); // ✅ clear so future re-renders don't re-trigger

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }, [scannedData, scanReceiptLoading]); // ✅ minimal deps — no callbacks

  return (
    <div className="flex items-center gap-4">
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleReceiptScan(file);
        }}
        disabled={scanReceiptLoading}
      />
      <Button
        type="button"
        variant="outline"
        className="w-full h-10 bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 animate-gradient hover:opacity-90 transition-opacity text-white hover:text-white"
        onClick={() => {
          if (!scanReceiptLoading) fileInputRef.current?.click();
        }}
        disabled={scanReceiptLoading}
      >
        {scanReceiptLoading ? (
          <>
            <Loader2 className="mr-2 animate-spin" />
            <span>Scanning Receipt...</span>
          </>
        ) : (
          <>
            <Camera className="mr-2" />
            <span>Scan Receipt with AI</span>
          </>
        )}
      </Button>
    </div>
  );
}