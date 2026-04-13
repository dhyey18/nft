import { Outlet } from "react-router-dom";

interface Props {}

const StaticLayout: React.FC<Props> = () => {
  return (
    <div className="relative w-full pb-36 pt-0 md:pt-36">
      <div className="container overflow-hidden">
        <div className="mx-auto w-full max-w-3xl overflow-hidden py-6">
          <div className="w-full overflow-hidden ">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaticLayout;
