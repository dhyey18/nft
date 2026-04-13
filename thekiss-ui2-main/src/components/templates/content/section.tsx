import { cn } from "@/utils/cn";
import { type ReactNode } from "react";

interface Props {
  title?: string;
  contents?: ReactNode[];
  children?: ReactNode;
}

const Section: React.FC<Props> = ({ title, contents, children }) => {
  return (
    <div className="w-full  py-6">
      {title ? <h2 className="mb-6 text-txt">{title}</h2> : null}
      {contents
        ? contents.map((m, i) => (
            <div
              key={i}
              className={cn(
                "text-base font-normal leading-[130%] text-txt",
                i !== contents.length - 1 || children ? "mb-6" : ""
              )}
            >
              {m}
            </div>
          ))
        : null}
      {children ? (
        <div className="text-base font-normal leading-[130%] text-txt">
          {children}
        </div>
      ) : null}
    </div>
  );
};

export default Section;
