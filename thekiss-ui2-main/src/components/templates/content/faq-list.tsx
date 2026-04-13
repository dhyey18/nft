import { Button } from "@/components/ui/button";
import { useState } from "react";

export type FaqType = { q: React.ReactNode; a: React.ReactNode };
export type FaqElement = { title: string; elements: FaqType[] };

interface Props {
  elements: FaqElement[];
}

const FaqList: React.FC<Props> = ({ elements }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  return (
    <div className="relative w-full">
      <div className="relative w-full  py-4 ">
        <div className="flex space-x-4 overflow-x-auto no-scrollbar  md:overflow-x-visible">
          {elements.map((m, idx) => (
            <Button
              key={idx}
              variant={idx === selectedIdx ? "default" : "outline"}
              onClick={() => setSelectedIdx(idx)}
              px={"lg"}
              className="flex-shrink-0"
            >
              {m.title}
            </Button>
          ))}
        </div>
      </div>
      <div className="w-full overflow-hidden ">
        {elements[selectedIdx].elements.map((m, idx) => (
          <div key={idx} className="w-full py-6">
            <div className="mb-4 h-0 w-full border-t-2 border-t-txt" />
            <h3 className="text-txt">
              {idx + 1 + ". "}
              {m.q}
            </h3>
            <div className="mt-6 text-base font-normal leading-[130%] text-txt">
              {m.a}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FaqList;
