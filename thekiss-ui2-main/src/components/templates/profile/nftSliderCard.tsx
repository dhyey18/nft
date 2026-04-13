import { TokenURIData } from "@/types/api";
import { Link } from "react-router-dom";

interface NftSliderCardProps {
  nft: TokenURIData;
  id: string;
}

const NftSliderCard: React.FC<NftSliderCardProps> = ({ nft, id }) => {
  return (
    <Link to={`/token/${id}`}>
      <div className=" w-full px-1">
        <div className="h-max w-full rounded-xl bg-background-1 p-10 shadow-[3px_3px_6px_0px_rgba(140,142,146,0.00)]">
          <div className="flex w-full items-center justify-center">
            <img
              src={nft.image || "/assets/token0.jpg"}
              className="w-full max-w-[225px]"
              alt="The Kiss NFT"
            />
          </div>
          <p className=" mt-6 text-center text-xl font-bold text-txt">
            {nft.name}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default NftSliderCard;
