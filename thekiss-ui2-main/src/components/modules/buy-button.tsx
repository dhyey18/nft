import { useUser } from "@/services/user";
import { Button, type ButtonProps } from "../ui/button";
import React from "react";

interface Props extends ButtonProps {}

const BuyButton = React.forwardRef<HTMLButtonElement, Props>(
  ({ onClick, ...props }, ref) => {
    const {
      service: { requestBuy },
    } = useUser();
    return (
      <Button
        ref={ref}
        {...props}
        onClick={(e) => {
          requestBuy();
          onClick?.(e);
        }}
      />
    );
  }
);

BuyButton.displayName = "BuyButton";

export default BuyButton;
