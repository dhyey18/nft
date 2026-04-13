import { Outlet } from "react-router-dom";
import "@/styles/generated-content.css";

interface Props {}

const ContentLayout: React.FC<Props> = () => {
  return (
    <div className="relative w-full pb-36 pt-0 md:pt-36">
      <div className="container overflow-hidden">
        <div className="w-full  py-6">
          <div className="w-full overflow-hidden ">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentLayout;
