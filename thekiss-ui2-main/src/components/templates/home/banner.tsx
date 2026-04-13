import BuyButton from "@/components/modules/buy-button";
import { Fragment } from "react";
import { Link } from "react-router-dom";

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: { title: string; description: string; video: any };
}

const Banner: React.FC<Props> = ({ data }) => {
  return (
    <div className="w-full max-w-[760px] overflow-hidden">
      <h1 className="text-txt">
        {data.title.split(" * ").map((part, index) => (
          <Fragment key={index}>
            {part}
            <br />
          </Fragment>
        ))}
        {/* The Kiss NFT -<br /> Exclusive Collectible */}
      </h1>
      <p className="mt-8 md:mt-12">
        {data.description}
        {/* {`Explore the artistry of Gustav Klimt with limited edition NFTs
    featuring unique fractions of The Kiss. Own a piece of its
    legacy for 1,850 €. Don't miss this chance to be a part of
    history and collect this rare masterpiece.`} */}
      </p>
      <div className="mt-6 flex flex-col flex-wrap  gap-2 space-x-0 space-y-4 sm:flex-row sm:items-center sm:space-y-0 md:mt-12">
        <BuyButton align={"stretch-sm"} size={"lg"}>
          Buy your NFT
        </BuyButton>
        <div className="w-full" />
        <Link to="/c/faq">
          <p className=" text-center text-2xl text-primary underline">
            How to buy NFTs
          </p>
        </Link>
      </div>
    </div>
  );
};

export default Banner;
