import Page404 from "@/assets/svg/page-404";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface Props {}

const NotFound: React.FC<Props> = () => {
  return (
    <div className="relative pb-24">
      <div className="container overflow-hidden md:pt-[4.5rem]">
        <div className="flex w-full justify-center py-6">
          <Page404 className="h-auto w-36 md:w-80" />
        </div>
        <div className=" mt-10  hidden flex-col items-center md:flex">
          <h1 className="max-w-3xl text-center text-txt">Oops</h1>
          <h2 className="mt-4 text-center text-txt">{`Lost in Cyberspace!`}</h2>
          <p className="mt-12 max-w-5xl text-center text-txt md:p-big">
            {`Sorry, the page you're looking for seems to have taken a detour.`}
            <br />
            {`Please check the URL or navigate back to explore our other offerings.`}
          </p>
        </div>
        <div className="mt-4 flex  flex-col items-center  md:hidden">
          <h3 className="max-w-3xl text-center text-txt">Oops</h3>
          <p className="mt-6 text-center text-txt p-big">{`Lost in Cyberspace!`}</p>
          <p className="mt-8 max-w-5xl text-center text-txt md:p-big">
            {`Sorry, the page you're looking for seems to have taken a detour.`}
            <br />
            {`Please check the URL or navigate back to explore our other offerings.`}
          </p>
        </div>
        <div className="mt-8 flex w-full justify-center md:mt-12">
          <Button asChild align={"stretch-sm"}>
            <Link to={"/"}>Home page</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
