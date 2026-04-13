interface NftSliderCardProps {}

const NftCard: React.FC<NftSliderCardProps> = () => {
  return (
    <div className=" w-full px-1">
      <div className="mx-auto h-[350px] w-[305px] cursor-default rounded-xl bg-background-1 p-10 shadow-[3px_3px_6px_0px_rgba(140,142,146,0.00)]">
        <div className="flex w-full items-center justify-center">
          <img
            src={"/assets/token0.png"}
            className="w-full max-w-[225px]"
            alt="The Kiss NFT"
          />
        </div>
        <p className=" mt-6 text-center text-xl font-bold text-txt">
          The Kiss NFT #00000
        </p>
      </div>
    </div>
  );
};

export default NftCard;
