import { cn } from "@/utils/cn";
import { type ReactNode } from "react";

interface Props {
  imageSide?: "left" | "right";
  imageSideMobile?: "top" | "bottom";
  imageAlign?: "center" | "top" | "bottom";
  textAlign?: "center" | "top" | "bottom";
  singleCol?: boolean;
  title: string;
  caption?: ReactNode;
  date?: string;
  children?: ReactNode;
  src?: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  imgStyle?: React.CSSProperties;
}

const Card: React.FC<Props> = ({
  imageSide = "left",
  singleCol = false,
  imageSideMobile = "top",
  imageAlign = "center",
  textAlign = "center",
  src,
  alt,
  width,
  date,
  height,
  imgStyle,
  title,
  caption,
  children,
}) => {
  return (
    <div className="relative w-full overflow-hidden py-3">
      <div className="-mx-6 flex flex-wrap overflow-hidden">
        <div
          className={cn(
            "my-3 w-full overflow-hidden px-6 ",
            singleCol ? "" : "md:w-max",
            imageSide === "left"
              ? imageSideMobile === "top"
                ? "order-1"
                : "order-2 md:order-1"
              : imageSideMobile === "top"
                ? "order-1 md:order-2"
                : "order-2"
          )}
        >
          <div
            className={cn(
              "flex h-full justify-center md:justify-start",
              imageAlign === "center"
                ? "items-center"
                : imageAlign === "bottom"
                  ? "items-end"
                  : "items-start"
            )}
          >
            {src ? (
              <img
                width={width}
                height={height}
                src={src}
                alt={alt ?? title}
                style={imgStyle}
                className="h-auto max-w-full md:max-w-none"
              />
            ) : null}
          </div>
        </div>
        <div
          className={cn(
            "my-3 w-full overflow-hidden px-6 md:flex-1",
            imageSide === "left"
              ? imageSideMobile === "top"
                ? "order-2"
                : "order-1 md:order-2"
              : imageSideMobile === "top"
                ? "order-2 md:order-1"
                : "order-1"
          )}
        >
          <div
            className={cn(
              "flex h-full ",
              textAlign === "center"
                ? "items-center"
                : textAlign === "bottom"
                  ? "items-end"
                  : "items-start"
            )}
          >
            <div className=" h-max text-base font-normal leading-[130%] text-txt">
              <div className="mb-6 md:mb-12">
                {date ? <p className="mb-4 text-sm text-txt">{date}</p> : null}
                <h2 className="break-words text-txt">{title}</h2>
                {caption ? (
                  <p className="mt-4 text-txt p-big">{caption}</p>
                ) : null}
              </div>
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
