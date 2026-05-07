// "use client"

// import * as React from "react"
// import { Drawer as DrawerPrimitive } from "vaul"

// import { cn } from "@/lib/utils"

// function Drawer({
//   ...props
// }) {
//   return <DrawerPrimitive.Root data-slot="drawer" {...props} />;
// }

// function DrawerTrigger({
//   ...props
// }) {
//   return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
// }

// function DrawerPortal({
//   ...props
// }) {
//   return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
// }

// function DrawerClose({
//   ...props
// }) {
//   return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
// }

// function DrawerOverlay({
//   className,
//   ...props
// }) {
//   return (
//     <DrawerPrimitive.Overlay
//       data-slot="drawer-overlay"
//       className={cn(
//         "fixed inset-0 z-50 bg-black/10 supports-backdrop-filter:backdrop-blur-xs data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0",
//         className
//       )}
//       {...props} />
//   );
// }

// function DrawerContent({
//   className,
//   children,
//   ...props
// }) {
//   return (
//     <DrawerPortal data-slot="drawer-portal">
//       <DrawerOverlay />
//       <DrawerPrimitive.Content
//         data-slot="drawer-content"
//         className={cn(
//           "group/drawer-content fixed z-50 flex h-auto flex-col bg-popover text-sm text-popover-foreground data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mt-24 data-[vaul-drawer-direction=bottom]:max-h-[80vh] data-[vaul-drawer-direction=bottom]:rounded-t-xl data-[vaul-drawer-direction=bottom]:border-t data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-3/4 data-[vaul-drawer-direction=left]:rounded-r-xl data-[vaul-drawer-direction=left]:border-r data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-3/4 data-[vaul-drawer-direction=right]:rounded-l-xl data-[vaul-drawer-direction=right]:border-l data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mb-24 data-[vaul-drawer-direction=top]:max-h-[80vh] data-[vaul-drawer-direction=top]:rounded-b-xl data-[vaul-drawer-direction=top]:border-b data-[vaul-drawer-direction=left]:sm:max-w-sm data-[vaul-drawer-direction=right]:sm:max-w-sm",
//           className
//         )}
//         {...props}>
//         <div
//           className="mx-auto mt-4 hidden h-1 w-[100px] shrink-0 rounded-full bg-muted group-data-[vaul-drawer-direction=bottom]/drawer-content:block" />
//         {children}
//       </DrawerPrimitive.Content>
//     </DrawerPortal>
//   );
// }



// function DrawerHeader({
//   className,
//   ...props
// }) {
//   return (
//     <div
//       data-slot="drawer-header"
//       className={cn(
//         "flex flex-col gap-0.5 p-4 group-data-[vaul-drawer-direction=bottom]/drawer-content:text-center group-data-[vaul-drawer-direction=top]/drawer-content:text-center md:gap-0.5 md:text-left",
//         className
//       )}
//       {...props} />
//   );
// }

// function DrawerFooter({
//   className,
//   ...props
// }) {
//   return (
//     <div
//       data-slot="drawer-footer"
//       className={cn("mt-auto flex flex-col gap-2 p-4", className)}
//       {...props} />
//   );
// }

// function DrawerTitle({
//   className,
//   ...props
// }) {
//   return (
//     <DrawerPrimitive.Title
//       data-slot="drawer-title"
//       className={cn("font-heading text-base font-medium text-foreground", className)}
//       {...props} />
//   );
// }

// function DrawerDescription({
//   className,
//   ...props
// }) {
//   return (
//     <DrawerPrimitive.Description
//       data-slot="drawer-description"
//       className={cn("text-sm text-muted-foreground", className)}
//       {...props} />
//   );
// }

// export {
//   Drawer,
//   DrawerPortal,
//   DrawerOverlay,
//   DrawerTrigger,
//   DrawerClose,
//   DrawerContent,
//   DrawerHeader,
//   DrawerFooter,
//   DrawerTitle,
//   DrawerDescription,
// }
"use client"

import * as React from "react"
import { Drawer as DrawerPrimitive } from "vaul"

import { cn } from "@/lib/utils"

const Drawer = ({
  shouldScaleBackground = true,
  ...props
}) => (
  <DrawerPrimitive.Root shouldScaleBackground={shouldScaleBackground} {...props} />
)
Drawer.displayName = "Drawer"

const DrawerTrigger = DrawerPrimitive.Trigger

const DrawerPortal = DrawerPrimitive.Portal

const DrawerClose = DrawerPrimitive.Close

const DrawerOverlay = React.forwardRef(({ className, ...props }, ref) => (
  <DrawerPrimitive.Overlay
    ref={ref}
    className={cn("fixed inset-0 z-50 bg-black/80", className)}
    {...props} />
))
DrawerOverlay.displayName = DrawerPrimitive.Overlay.displayName

const DrawerContent = React.forwardRef(({ className, children, ...props }, ref) => (
  <DrawerPortal>
    <DrawerOverlay />
    <DrawerPrimitive.Content
      ref={ref}
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border bg-background",
        className
      )}
      {...props}>
      <div className="mx-auto mt-4 h-2 w-[100px] rounded-full bg-muted" />
      {children}
    </DrawerPrimitive.Content>
  </DrawerPortal>
))
DrawerContent.displayName = "DrawerContent"

const DrawerHeader = ({
  className,
  ...props
}) => (
  <div
    className={cn("grid gap-1.5 p-4 text-center sm:text-left", className)}
    {...props} />
)
DrawerHeader.displayName = "DrawerHeader"

const DrawerFooter = ({
  className,
  ...props
}) => (
  <div className={cn("mt-auto flex flex-col gap-2 p-4", className)} {...props} />
)
DrawerFooter.displayName = "DrawerFooter"

const DrawerTitle = React.forwardRef(({ className, ...props }, ref) => (
  <DrawerPrimitive.Title
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props} />
))
DrawerTitle.displayName = DrawerPrimitive.Title.displayName

const DrawerDescription = React.forwardRef(({ className, ...props }, ref) => (
  <DrawerPrimitive.Description
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props} />
))
DrawerDescription.displayName = DrawerPrimitive.Description.displayName

export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
}