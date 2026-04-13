import * as React from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const ScrollArea = ScrollAreaPrimitive.Root;

const scrollVariants = cva("w-full h-full");

interface ScrollAreaViewPortProps
  extends React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Viewport>,
    VariantProps<typeof scrollVariants> {
  type: "horizontal" | "vertical" | "both";
}

const ScrollAreaViewport = React.forwardRef<
  React.ElementRef<typeof ScrollAreaPrimitive.Root>,
  ScrollAreaViewPortProps
>(({ type, className, children, ...props }, ref) => {
  return (
    <>
      <ScrollAreaPrimitive.Viewport
        ref={ref}
        className={cn(scrollVariants({}), className)}
        {...props}
      >
        {children}
      </ScrollAreaPrimitive.Viewport>
      {type !== "horizontal" ? (
        <ScrollAreaPrimitive.Scrollbar
          className="z-layout flex touch-none select-none bg-scroll-bg p-0.5 transition-colors duration-150 ease-out hover:bg-scroll-hover data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col"
          orientation="vertical"
        >
          <ScrollAreaPrimitive.Thumb className="relative flex-1 rounded-[10px] bg-scroll-thumb before:absolute before:left-1/2 before:top-1/2 before:h-full before:min-h-[44px] before:w-full before:min-w-[44px] before:-translate-x-1/2 before:-translate-y-1/2 before:content-['']" />
        </ScrollAreaPrimitive.Scrollbar>
      ) : null}
      {type !== "vertical" ? (
        <ScrollAreaPrimitive.Scrollbar
          className="flex touch-none select-none bg-scroll-bg p-0.5 transition-colors duration-150 ease-out hover:bg-scroll-hover data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col"
          orientation="horizontal"
        >
          <ScrollAreaPrimitive.Thumb className="relative flex-1 rounded-[10px] bg-scroll-thumb before:absolute before:left-1/2 before:top-1/2 before:h-full before:min-h-[44px] before:w-full before:min-w-[44px] before:-translate-x-1/2 before:-translate-y-1/2 before:content-['']" />
        </ScrollAreaPrimitive.Scrollbar>
      ) : null}
      <ScrollAreaPrimitive.Corner className="bg-scroll-hover" />
    </>
  );
});
ScrollAreaViewport.displayName = ScrollAreaPrimitive.Viewport.displayName;

// const SheetHeader = ({
//   className,
//   ...props
// }: React.HTMLAttributes<HTMLDivElement>) => (
//   <div
//     className={cn("flex flex-col space-y-2 text-left ", className)}
//     {...props}
//   />
// );
// SheetHeader.displayName = "SheetHeader";

export {
  //   Sheet,
  //   SheetPortal,
  //   SheetOverlay,
  //   SheetTrigger,
  //   SheetClose,
  //   SheetContent,
  //   SheetHeader,
  //   SheetFooter,
  //   SheetTitle,
  //   SheetDescription,
  ScrollArea,
  ScrollAreaViewport,
};
