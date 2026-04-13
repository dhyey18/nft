import { Button as UiButton, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/utils/cn";

interface Props extends ButtonProps {
  alignX?: "left" | "right" | "center";
}

const Button: React.FC<Props> = ({ alignX = "left", ...props }) => {
  return (
    <div
      className={cn(
        "flex w-full py-6",
        alignX === "center"
          ? "justify-center"
          : alignX === "right"
            ? "justify-end"
            : "justify-start"
      )}
    >
      <UiButton {...props} />
    </div>
  );
};

export default Button;
