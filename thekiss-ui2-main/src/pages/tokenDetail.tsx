import { Button } from "@/components/ui/button";
import Spinner from "@/components/ui/spinner";
import useDedication from "@/hooks/useDedication";
import { tokensApi } from "@/services/api/tokens";
import { useRequestImmutable } from "@/services/api/use-request";
import { useUI } from "@/services/managed-ui";
import { useUser } from "@/services/user";
import { TokenInfoResponse, TokensOrdinalsResponse } from "@/types/api";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Configs } from "@/services/configs";

interface Props {}

const TokenDetailPage: React.FC<Props> = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [nft, setNft] = useState<TokenInfoResponse | undefined>(undefined);
  useUser({ redirectTo: "page" });
  const { id } = useParams();
  const { tokenDetails, setTokenId, tokenId } = useDedication();
  const { data: code } = useRequestImmutable(tokensApi.getRedemption(), {
    shouldRetryOnError: false,
  });
  const { setModalView, openModal } = useUI();

  useEffect(() => {
    if (id) {
      getTokensInFo();
    }
  }, [id]);

  const getTokensInFo = async () => {
    if (!id) return;
    await tokensApi
      .ordinals(id)
      .fetch()
      .then(async (res: TokensOrdinalsResponse) => {
        if (res.results[0]) {
          setTokenId(res.results[0]);
          await tokensApi
            .tokenInfo(res.results[0])
            .fetch()
            .then((res: TokenInfoResponse) => {
              setNft(res);
            })
            .catch((err) => {
              console.log(err);
            });
        }
      })
      .catch((err) => {
        console.log(err);
      });
    setIsLoading(false);
  };

  return (
    <div className="relative pb-24">
      {isLoading ? (
        <div className="flex h-full min-h-[30rem] w-full items-center justify-center">
          <Spinner variant={"primary"} size={"md"} className="" />
        </div>
      ) : (
        <div className="container overflow-hidden md:pt-[4.5rem]">
          <div className="w-full">
            <h2 className=" text-[33px] text-txt md:text-[56px]">
              NFT Detail page
            </h2>
          </div>
          <div className="mt-10 w-full">
            <div className="grid grid-cols-1 gap-14 md:grid-cols-2">
              <div className="flex w-full flex-col gap-12">
                <div className="w-full">
                  <img
                    src={
                      nft?.results?.tokenInfo?.tokenURIData?.image ||
                      "/assets/token0.png"
                    }
                    className="w-full"
                    alt="The Kiss NFT"
                  />
                </div>
                <div className="flex w-full flex-col flex-wrap gap-12 md:flex-row">
                  <Button
                    variant={"outline"}
                    onClick={() => {
                      setModalView(
                        "DOWNLOAD_NFT",
                        { cancelable: true },
                        nft?.results?.tokenInfo?.tokenURIData?.image,
                        nft?.results?.tokenInfo?.tokenURIData?.arteq?.thekiss
                          ?.token?.data?.tile[0]?.url
                      );
                      openModal();
                    }}
                    // asChild
                    className="max-w-[215px] !font-bold"
                  >
                    Download Image File
                  </Button>
                  <Button
                    onClick={() => {
                      setModalView(
                        "TRANSFER_NFT",
                        {
                          cancelable: true,
                        },
                        id
                      );
                      openModal();
                    }}
                    className="w-[215px]"
                  >
                    Transfer NFT
                  </Button>
                </div>
              </div>
              <div className="flex w-full flex-col gap-14">
                <div className="flex w-full flex-col gap-6">
                  <p className=" text-3xl font-bold text-txt">{`My Wallet - NFTs Detail`}</p>
                  <div className="flex w-full flex-col">
                    <p className="flex items-center">
                      <span className=" w-44 text-base font-bold text-txt">{`Token Number:`}</span>
                      <span className=" text-base font-bold text-txt">
                        {nft?.results?.tokenInfo?.tokenURIData?.attributes?.find(
                          (x) => x.trait_type === "Number"
                        )?.value || "-"}
                      </span>
                    </p>
                    <p className="flex items-center">
                      <span className=" w-44 text-base font-bold text-txt">{`Token ID:`}</span>
                      <span className=" text-base font-bold text-txt">
                        {id}
                      </span>
                    </p>
                    <p className="flex items-center">
                      <span className=" w-44 text-base font-bold text-txt">
                        Coordinates:
                      </span>
                      <span className=" text-base font-bold text-txt">
                        {`${
                          nft?.results?.tokenInfo?.tokenURIData?.attributes?.find(
                            (x) => x.trait_type === "X"
                          )?.value || "-"
                        }, ${
                          nft?.results?.tokenInfo?.tokenURIData?.attributes?.find(
                            (x) => x.trait_type === "Y"
                          )?.value || "-"
                        }`}
                      </span>
                    </p>
                    <p className="flex items-center">
                      <span className=" w-44 text-base font-bold text-txt">
                        Blockchain:
                      </span>
                      <span className=" text-base font-bold text-txt">
                        {Configs.get("chain").chain}
                      </span>
                    </p>
                    <p className="flex items-center">
                      <span className=" w-44 text-base font-bold text-txt">
                        Contract Address:
                      </span>
                      <a
                        href={`${
                          Configs.get("chain").blockExplorer
                        }address/${Configs.get("artDropContract")}`}
                        rel="noreferrer"
                        target="_blank"
                        className=" text-base font-bold text-txt underline"
                      >
                        {Configs.get("artDropContract")
                          ? Configs.get("artDropContract").substring(0, 20) +
                            "..."
                          : "-"}
                      </a>
                    </p>
                  </div>
                </div>
                {code?.code ? (
                  <div className="flex w-full flex-col gap-6">
                    <p className=" text-3xl font-bold text-txt">
                      Belvedere Museum Annual Ticket
                    </p>
                    <p className="flex items-center gap-7">
                      <span className=" text-base font-bold text-white">
                        Redemption Code:
                      </span>
                      <span className=" text-base font-bold text-white">
                        {code.code}
                      </span>
                    </p>
                    <p className=" text-base text-txt">
                      {` Use the above code to redeem your annual Ticket PLUS (Jahreskarte Plus) here. The ticket is valid for 12 months from the date of issue.`}
                      <br />
                      Read More in <Link to="/c/faq">FAQ</Link>.
                    </p>
                  </div>
                ) : null}
                <div className="flex w-full flex-col gap-6">
                  <p className=" text-3xl font-bold text-txt">Dedication</p>
                  <p className=" text-base text-txt">
                    {tokenDetails?.dedication?.message ||
                      `You may dedicate this NFT to your loved ones!`}
                  </p>
                  <div className="flex w-full gap-3.5">
                    <Button
                      disabled={!!tokenDetails}
                      variant={"outline"}
                      className=" !font-bold"
                      onClick={() => {
                        setModalView(
                          "DEDICATION_VIEW",
                          { size: "lg", cancelable: true },
                          [tokenId]
                        );
                        openModal();
                      }}
                    >
                      Add
                    </Button>
                    <Button
                      disabled={!tokenDetails}
                      variant={"outline"}
                      className=" !font-bold"
                      onClick={() => {
                        setModalView(
                          "DEDICATION_VIEW",
                          { size: "lg", cancelable: true },
                          [tokenId]
                        );
                        openModal();
                      }}
                    >
                      Change
                    </Button>
                  </div>
                </div>
                <div className="flex w-full flex-col gap-6">
                  <p className=" text-3xl font-bold text-txt">Description</p>
                  <p className=" text-base text-txt">
                    {`This NFT is one of 10.000 tiles of the high-resolution digital image of the masterpiece 'The Kiss' by Gustav Klimt. The Belvedere Museum in Vienna has officially released this limited edition of NFTs in collaboration with arteQ. An individual dedication of love can be added and displayed next to the NFT on the platform thekiss.art.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TokenDetailPage;
