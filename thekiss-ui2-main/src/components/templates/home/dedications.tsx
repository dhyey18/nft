import QoutIcon from "@/assets/svg/qout";
import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import { dedicationApi } from "@/services/api/dedication";
import { useRequest } from "@/services/api/use-request";

interface Props {}

const RandomDedications: React.FC<Props> = () => {
  const { data, isLoading } = useRequest(dedicationApi.randoms());
  const items = data?.results ?? [];
  const item = items.length ? items[0] : null;
  return (
    <>
      <div>
        <img
          src="/assets/dedication.png"
          srcSet="/assets/dedication@2x.png 2x"
          alt="Single Part"
          className="w-full"
        />
      </div>
      <div className="flex flex-col md:justify-center">
        <h2 className="text-txt">Dedications</h2>
        <div className="mt-8  md:mt-12">
          {isLoading ? (
            <div className="flex h-full min-h-[9.375rem] w-full items-center justify-center">
              <Spinner variant={"primary"} size={"md"} className="" />
            </div>
          ) : item ? (
            <>
              <p className="text-txt md:p-big">{item.message}</p>
              <QoutIcon className="mt-12 text-primary" />
              <p className="mt-4 text-primary md:p-big">{item.to_whom}</p>
            </>
          ) : null}
        </div>
        <div className="mt-8">
          <Button asChild size={"lg"}>
            <a
              rel="noreferrer noopener"
              target="_blank"
              href="https://pixel.arteq.io/collections/1"
            >
              View Dedications
            </a>
          </Button>
        </div>
      </div>
    </>
  );
};

export default RandomDedications;
