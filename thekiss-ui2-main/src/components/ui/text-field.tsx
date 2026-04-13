import { CheckedCircleIcon } from "@/assets/svg/checked-circle";
import { DangerIcon } from "@/assets/svg/danger";
import { WarningIcon } from "@/assets/svg/warning";
import { cn } from "@/utils/cn";
import { type VariantProps, cva } from "class-variance-authority";
import type { DetailedHTMLProps, InputHTMLAttributes, ReactNode } from "react";
import React from "react";

const textfieldVariants = cva(
  "rounded-xl space-x-2 bg-background-1 focus-within:ring-2 focus-within:ring-info w-full items-center flex overflow-hidden relative",
  {
    variants: {
      sz: {
        sm: "h-10 px-3 ",
        md: "h-12 px-4 ",
        lg: "h-14 px-4 ",
      },
      status: {
        default: "text-txt",
        success: "text-txt",
        warning: "text-txt",
        error: "text-danger",
      },
    },
    defaultVariants: {
      sz: "md",
      status: "default",
    },
  }
);

interface Props
  extends Omit<
      DetailedHTMLProps<
        InputHTMLAttributes<HTMLInputElement>,
        HTMLInputElement
      >,
      "ref"
    >,
    VariantProps<typeof textfieldVariants> {
  desc?: string;
  descAsStatusColor?: boolean;
  inputClassName?: string;
  align?: "stretch" | "default";
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  label?: string;
}

const TextField = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      desc = "",
      align = "default",
      sz,
      status,
      className,
      inputClassName,
      descAsStatusColor = false,
      label = "",
      leftIcon,
      rightIcon,
      ...props
    },
    ref
  ) => {
    const fontClassName = "font-roboto text-[17px] leading-none";
    const statusColor =
      status === "error"
        ? "text-danger"
        : status === "warning"
          ? "text-warning"
          : status === "success"
            ? "text-success"
            : "text-txt";
    return (
      <div
        className={cn(
          "space-y-2 ",
          align === "stretch" ? "w-full" : "w-full max-w-xs"
        )}
      >
        {label ? (
          <label className="block pb-2">
            <h5 className="">{label}</h5>
          </label>
        ) : null}
        <div className={cn(textfieldVariants({ sz, status, className }))}>
          {leftIcon}
          <input
            className={cn(
              " h-full !min-w-0 flex-1 bg-transparent bg-none placeholder:text-current focus:outline-none",
              fontClassName,
              inputClassName
            )}
            {...props}
            ref={ref}
          />
          {rightIcon ||
            (status === "error" ? (
              <DangerIcon className={statusColor} />
            ) : status === "success" ? (
              <CheckedCircleIcon className={statusColor} />
            ) : status === "warning" ? (
              <WarningIcon className={statusColor} />
            ) : null)}
        </div>
        {desc ? (
          <span
            className={cn(
              "block",
              fontClassName,
              descAsStatusColor ? statusColor : "text-txt"
            )}
          >
            {`* ${desc}`}
          </span>
        ) : null}
      </div>
    );
  }
);

TextField.displayName = "TextField";

export { TextField };
