import Spinner from "@/components/ui/spinner";
import { dedicationApi } from "@/services/api/dedication";
import { useRequestImmutable } from "@/services/api/use-request";
import { useNavigate, useParams } from "react-router-dom";

interface DedicationsPageProps {}

const DedicationsPage: React.FC<DedicationsPageProps> = () => {
  const { reference } = useParams();
  const navigate = useNavigate();
  const { data, isLoading, error } = useRequestImmutable(
    reference ? dedicationApi.getDedicationByReference(reference) : null,
    { shouldRetryOnError: false, revalidateOnFocus: false }
  );
  if (!reference || (!isLoading && !data && error)) {
    navigate("/");
  }

  if (isLoading) {
    return (
      <div className="flex h-full  min-h-[80dvh] w-full items-center justify-center">
        <Spinner variant={"primary"} size={"md"} className="" />
      </div>
    );
  }
  return (
    <div className="container relative pb-24  ">
      <div className="w-full pt-[2rem] md:pt-[4.5rem]">
        <div className="grid w-full grid-cols-1 gap-x-6  gap-y-4 md:grid-cols-2">
          <div className="flex w-full flex-col items-center justify-center">
            <div className=" flex h-max w-full flex-col gap-4 rounded-2xl bg-background-1 px-4 py-6 md:px-6">
              <p className=" leading-8">
                {" "}
                <span className=" font-semibold">From:</span>
                {` ${data?.results?.dedication?.from ?? ""}`}
              </p>
              <p className=" leading-8">
                {" "}
                <span className=" font-semibold">To:</span>
                {` ${data?.results?.dedication?.to ?? ""}`}
              </p>
              <p className=" leading-8">
                {" "}
                <span className=" font-semibold">Message:</span>
                {` ${data?.results?.dedication?.message ?? ""}`}
              </p>
            </div>
          </div>
          <div className="relative h-max w-full pt-[170%] md:pt-[85%]">
            <div className="absolute inset-0 h-full w-full">
              <div className="relative h-full w-full">
                <img
                  alt="A drop of The kiss"
                  className="relative z-10 mx-auto mb-[350px] w-[calc(100%-20px)] md:w-[calc(50%-20px)]"
                  src={
                    data?.results?.dedication?.tokenInfo?.tokenURIData?.image ??
                    "/assets/token0.png"
                  }
                />
              </div>
              <img
                className=" absolute bottom-[0%] left-0 w-full md:left-[calc(25%)] md:w-1/2"
                src="/assets/envelop.png"
                srcSet="/assets/envelop@2x.png 2x"
                alt="Golden Envelop"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DedicationsPage;
