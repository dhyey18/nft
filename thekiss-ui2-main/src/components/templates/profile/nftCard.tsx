import { TokenURIData } from "@/types/api";
import { Link } from "react-router-dom";
import Button from "../content/button";

interface NftCardProps {
  nft: TokenURIData;
  id: string;
}

const NftCard: React.FC<NftCardProps> = ({ nft, id }) => {
  return (
    // <Link to={`/token/${id}`}>
    <div className="h-max w-[305px] rounded-xl bg-background-1 p-10 !pb-5 shadow-[3px_3px_6px_0px_rgba(140,142,146,0.00)]">
      <div className="w-full">
        <img
          src={nft.image || "/assets/token0.png"}
          className="w-full"
          alt="The Kiss NFT"
        />
      </div>
      <p className=" mt-6 text-xl font-bold text-txt">{nft.name}</p>
      <Button variant={"outline"} asChild className=" bg-transparent">
        <Link to={`/token/${id}`}>More</Link>
      </Button>
      {/* <p className=" mt-4 text-txt">
          Egestas elit dui scelerisque ut eu purus aliquam vitae habitasse.
        </p> */}
    </div>
    // </Link>
  );
};

export default NftCard;
