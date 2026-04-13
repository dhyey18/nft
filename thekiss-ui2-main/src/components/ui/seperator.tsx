import { cn } from "@/utils/cn";

interface Props {
  mobileOnly?: boolean;
}

const Seperator: React.FC<Props> = ({ mobileOnly = true }) => {
  return (
    <div
      className={cn(
        " h-8 justify-center  pt-5",
        mobileOnly ? "flex md:hidden" : "flex"
      )}
    >
      <div className="h-1 w-1/3 min-w-[120px] rounded-full bg-txt" />
    </div>
  );
};

export default Seperator;
