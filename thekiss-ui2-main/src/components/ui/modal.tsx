import * as React from "react";
import * as ModalPrimitive from "@radix-ui/react-dialog";
import { cn } from "@/utils/cn";
import { VariantProps, cva } from "class-variance-authority";
import XIcon from "@/assets/svg/x";

const Modal = ModalPrimitive.Root;

const ModalTrigger = ModalPrimitive.Trigger;

const ModalPortal = ModalPrimitive.Portal;

const ModalClose = ModalPrimitive.Close;

const ModalOverlay = React.forwardRef<
  React.ElementRef<typeof ModalPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof ModalPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <ModalPrimitive.Overlay
    ref={ref}
    id="modal-overlay"
    className={cn(
      "fixed inset-0 z-overlay grid place-items-center overflow-y-auto bg-background/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    )}
    {...props}
  />
));
ModalOverlay.displayName = ModalPrimitive.Overlay.displayName;

const modalVariants = cva(
  " border-background-1 z-overlay relative  border bg-background  shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-90 data-[state=open]:zoom-in-90",
  {
    variants: {
      size: {
        default: "max-w-2xl md:rounded-lg w-full p-6 lg:w-4/5",
        lg: "max-w-7xl md:rounded-[20px]  p-5 md:p-10 w-full",
        content: "w-max md:rounded-lg p-6",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export interface ModalContentProps
  extends React.ComponentPropsWithoutRef<typeof ModalPrimitive.Content>,
    VariantProps<typeof modalVariants> {
  cancelable: boolean;
}

const ModalContent = React.forwardRef<
  React.ElementRef<typeof ModalPrimitive.Content>,
  ModalContentProps
>(({ className, size, children, cancelable, ...props }, ref) => (
  <ModalPortal>
    <ModalOverlay>
      <ModalPrimitive.Content
        ref={ref}
        className={cn(modalVariants({ size }), className)}
        {...props}
        onInteractOutside={(e) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          if ((e.target as any).id !== "modal-overlay") {
            e.preventDefault();
          }
        }}
      >
        {cancelable ? (
          <div className={cn(" flex w-full justify-end bg-background")}>
            <ModalPrimitive.Close className="  rounded-sm opacity-100 transition-opacity hover:opacity-70 focus:outline-none  disabled:pointer-events-none">
              <XIcon
                className={cn(
                  "text-white",
                  size === "lg" ? "h-12 w-12" : "h-6 w-6"
                )}
              />
              <span className="sr-only">Close</span>
            </ModalPrimitive.Close>
          </div>
        ) : null}
        {children}
      </ModalPrimitive.Content>
    </ModalOverlay>
  </ModalPortal>
));
ModalContent.displayName = ModalPrimitive.Content.displayName;

export {
  Modal,
  ModalPortal,
  ModalOverlay,
  ModalClose,
  ModalTrigger,
  ModalContent,
};
