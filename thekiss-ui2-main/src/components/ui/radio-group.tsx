import * as React from "react";
import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/utils/cn";

const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>
>(({ className, ...props }, ref) => {
  return (
    <RadioGroupPrimitive.Root
      className={cn("grid gap-6", className)}
      {...props}
      ref={ref}
    />
  );
});
RadioGroup.displayName = RadioGroupPrimitive.Root.displayName;

interface RadioGroupItemProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  label: string | any;
}

const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(({ className, label, id, ...props }, ref) => {
  return (
    <div className="flex space-x-2">
      <RadioGroupPrimitive.Item
        ref={ref}
        className={cn(
          " flex h-5 w-5 flex-shrink-0 items-center justify-center disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
        id={id}
      >
        <div className="aspect-square h-4 w-4 rounded-full border border-primary text-primary ring-offset-background focus:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-2">
          <RadioGroupPrimitive.Indicator className="flex h-full w-full items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="8"
              height="8"
              viewBox="0 0 8 8"
              fill="none"
            >
              <circle cx="4" cy="4" r="4" fill="currentColor" />
            </svg>
          </RadioGroupPrimitive.Indicator>
        </div>
      </RadioGroupPrimitive.Item>
      <label htmlFor={id}>
        <p className="text-txt">{label}</p>
      </label>
    </div>
  );
});
RadioGroupItem.displayName = RadioGroupPrimitive.Item.displayName;

export { RadioGroup, RadioGroupItem };
