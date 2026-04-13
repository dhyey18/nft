import { cn } from "@/utils/cn";

interface Props {
  src: string;
  alt: string;
  align: "center" | "left" | "right" | "fill";
  width?: number | string;
  height?: number | string;
  imgStyle?: React.CSSProperties;
}

const Image: React.FC<Props> = ({
  src,
  alt,
  align,
  width,
  height,
  imgStyle,
}) => {
  return (
    <div className="relative py-6">
      <div
        className={cn(
          "relative flex h-max w-full",
          align === "center"
            ? "justify-center"
            : align === "left"
              ? "justify-start"
              : align === "right"
                ? "justify-end"
                : ""
        )}
      >
        <img
          src={src}
          alt={alt}
          className={cn("max-w-full", align === "fill" ? "h-auto w-full" : "")}
          width={align !== "fill" ? width : undefined}
          height={align !== "fill" ? height : undefined}
          style={imgStyle}
        />
      </div>
    </div>
  );
};

export default Image;
