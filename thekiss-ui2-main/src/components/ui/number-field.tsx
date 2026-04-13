import MinusIcon from "@/assets/svg/minus";
import PlusIcon from "@/assets/svg/plus";
import { useControlledState } from "@/hooks/useControlledState";
import { cn } from "@/utils/cn";
import BigNumber from "bignumber.js";
import { type VariantProps, cva } from "class-variance-authority";
import React, { type DetailedHTMLProps, type InputHTMLAttributes } from "react";

const numberfieldVariants = cva(
  "rounded-xl space-x-2 bg-grey-4 h-12  w-full items-center flex overflow-hidden relative",
  {
    variants: {
      status: {
        default: "text-txt",
        success: "text-txt",
        warning: "text-txt",
        error: "text-danger",
      },
    },
    defaultVariants: {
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
      "ref" | "value" | "defaultValue" | "onChange" | "type"
    >,
    VariantProps<typeof numberfieldVariants> {
  desc?: string;
  descAsStatusColor?: boolean;
  inputClassName?: string;
  align?: "stretch" | "default" | "stretch-sm";
  label?: string;
  value?: string | number;
  defaultValue?: string | number;
  onChangeValue?: (v: string | number | undefined) => void;
}

const NumberField = React.forwardRef<HTMLInputElement, Props>(
  (
    {
      desc = "",
      align = "default",
      status,
      className,
      inputClassName,
      descAsStatusColor = false,
      label = "",
      value,
      disabled,
      step = 1,
      min,
      max,
      defaultValue,
      onChangeValue,
      ...props
    },
    ref
  ) => {
    const [_value, setValue] = useControlledState(
      (e) => {
        onChangeValue?.(e);
      },
      defaultValue,
      value
    );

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
          "space-y-2  overflow-hidden",
          align === "stretch"
            ? "w-full"
            : align === "stretch-sm"
              ? "w-full sm:max-w-[165px]"
              : "w-full max-w-[165px]"
        )}
      >
        {label ? (
          <label className="block pb-2">
            <h5 className="">{label}</h5>
          </label>
        ) : null}
        <div className={cn(numberfieldVariants({ status, className }))}>
          <button
            disabled={disabled}
            onClick={() => {
              if (typeof _value !== "undefined") {
                const originalNumber = new BigNumber(_value);
                if (originalNumber.isFinite()) {
                  let v = originalNumber.minus(step);
                  if (typeof min !== "undefined") {
                    const minV = new BigNumber(min);
                    if (minV.isFinite()) {
                      if (v.lt(minV)) v = minV;
                    }
                  }
                  setValue(v.toString());
                }
              }
              //         if(originalNumber)
            }}
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-background text-primary active:opacity-80"
          >
            <MinusIcon />
          </button>
          <div className="h-full flex-1  overflow-hidden">
            <input
              className={cn(
                " h-full w-full  !min-w-0 bg-transparent  bg-none text-center text-txt placeholder:text-current focus:outline-none",
                "font-sans text-xl font-bold leading-none",
                inputClassName
              )}
              {...props}
              disabled={disabled}
              type="number"
              value={_value}
              onChange={(e) => {
                let originalNumber = new BigNumber(e.target.value);
                if (originalNumber.isFinite()) {
                  if (typeof min !== "undefined") {
                    const minV = new BigNumber(min);
                    if (minV.isFinite()) {
                      if (originalNumber.lt(minV)) originalNumber = minV;
                    }
                  }
                  if (typeof max !== "undefined") {
                    const maxV = new BigNumber(max);
                    if (maxV.isFinite()) {
                      if (originalNumber.gt(maxV)) originalNumber = maxV;
                    }
                  }
                  setValue(originalNumber.toString());
                  return;
                }
                setValue(e.target.value);
              }}
              ref={ref}
            />
          </div>
          <button
            onClick={() => {
              if (typeof _value !== "undefined") {
                const originalNumber = new BigNumber(_value);
                if (originalNumber.isFinite()) {
                  let v = originalNumber.plus(step);
                  if (typeof max !== "undefined") {
                    const maxV = new BigNumber(max);
                    if (maxV.isFinite()) {
                      if (v.gt(maxV)) v = maxV;
                    }
                  }
                  setValue(v.toString());
                }
              }
              //         if(originalNumber)
            }}
            disabled={disabled}
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-background text-primary active:opacity-80"
          >
            <PlusIcon />
          </button>
        </div>
        {desc ? (
          <span
            className={cn(
              "block font-roboto text-[17px] leading-none",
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

NumberField.displayName = "NumberField";

export { NumberField };
