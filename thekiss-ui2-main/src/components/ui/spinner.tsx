import { cn } from "@/utils/cn";
import { type VariantProps, cva } from "class-variance-authority";

const spinnerVariants = cva(
  "relative inline-flex animate-spin  rounded-full border-solid border-l-transparent  after:rounded-full",
  {
    variants: {
      variant: {
        current: "border-r-current border-t-current border-b-current",
        primary: "border-r-primary border-t-primary border-b-primary",
      },
      size: {
        sm: "w-4 h-4 border-[0.1em]",
        md: "w-8 h-8 border-[0.15em]",
        lg: "w-12 h-12 border-[0.2em]",
      },
    },
    defaultVariants: {
      variant: "current",
      size: "md",
    },
  }
);

interface Props extends VariantProps<typeof spinnerVariants> {
  className?: string;
}

const Spinner: React.FC<Props> = ({ size, variant, className, ...props }) => {
  return (
    <span
      style={{ textIndent: "-9999em" }}
      className={cn(spinnerVariants({ variant, size, className }))}
      role="status"
      aria-hidden="true"
      {...props}
    >
      <span aria-label="Loading" className="sr-only">
        Loading...
      </span>
    </span>
  );
};

export default Spinner;
