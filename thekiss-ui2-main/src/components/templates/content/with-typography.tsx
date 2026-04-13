import { type ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

const WithTypeography: React.FC<Props> = ({ children }) => {
  return (
    <div className="generated-content lg:prose-md prose-sm prose-invert  w-full  max-w-none  !font-sans prose-a:!text-primary">
      {children}
    </div>
  );
};

export default WithTypeography;
