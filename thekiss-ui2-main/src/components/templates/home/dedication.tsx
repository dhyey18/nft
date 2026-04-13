import { Button } from "@/components/ui/button";
import { ImageListCmsData } from "@/types/api";
import { CMS_BASE_URL } from "@/utils/cms-constants";
interface Props {
  data: {
    title: string;
    description: string;
    note: string;
    images: ImageListCmsData;
  };
}

const Dedication: React.FC<Props> = ({ data }) => {
  return (
    <>
      <div>
        <img
          src={`${CMS_BASE_URL}${data.images.data[0].attributes.url}`}
          // src="/assets/dedication.png"
          // srcSet="/assets/dedication@2x.png 2x"
          alt="Single Part"
          className="w-full"
        />
      </div>
      <div className="flex flex-col md:justify-center">
        <h2 className="text-txt">{data.title}</h2>
        <div className="mt-8  md:mt-12">
          <p className="text-txt md:p-big">
            {data.description}
            {/* {`Dedicate your unique The Kiss NFT to a beloved person and give the gift of life-time! You may choose to show your ownership and dedication online and on screens in the museum `} */}
          </p>
          <p className="mt-4 text-[#797979] md:p-big">
            {data.note}
            {/* {`Note: Dedications are not stored on the blockchain and can be altered`} */}
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <Button variant={"outline"} asChild size={"lg"}>
            <a
              rel="noreferrer noopener"
              target="_blank"
              href="https://search.thekiss.art/"
            >
              See Dedications
            </a>
          </Button>
          <Button variant={"outline"} asChild size={"lg"}>
            <a
              rel="noreferrer noopener"
              target="_blank"
              href="https://pixel.arteq.io/collections/1"
            >
              See Pixel map
            </a>
          </Button>
        </div>
      </div>
    </>
  );
};

export default Dedication;
