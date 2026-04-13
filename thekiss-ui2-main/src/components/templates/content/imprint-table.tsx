import { Fragment, type ReactNode } from "react";

interface Props {
  contents: { title: ReactNode; desc: ReactNode }[];
}

const ImprintTable: React.FC<Props> = ({ contents }) => {
  return (
    <div className="grid w-full grid-cols-2 items-start gap-x-6 gap-y-4">
      {contents.map((m, idx) => (
        <Fragment key={idx}>
          <div className="flex justify-end ">
            <h5 className="leading-none">{m.title}</h5>
          </div>
          <div className="flex justify-start ">
            <p className="text-start leading-none">{m.desc}</p>
          </div>
        </Fragment>
      ))}
    </div>
  );
};

export default ImprintTable;
