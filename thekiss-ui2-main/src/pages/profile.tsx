// import NoNftProfile from "@/components/templates/profile/noNftProfile";
import Profile from "@/components/templates/profile/profile";
import { tokensApi } from "@/services/api/tokens";
import { useUser } from "@/services/user";
import { useEffect, useState } from "react";
import { Configs } from "@/services/configs";
import Spinner from "@/components/ui/spinner";
import {
  IdentifyBalanceResponse,
  TokenInfoResponse,
  TokenURIData,
  TokensOrdinalsResponse,
} from "@/types/api";
import NoNftProfile from "@/components/templates/profile/noNftProfile";
import SubscribeForm from "@/components/templates/profile/subscribeForm";

interface Props {}

const ProfilePage: React.FC<Props> = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [nftList, setNftList] = useState<TokenURIData[]>([]);
  const [tokenIds, setTokenIds] = useState<string[]>([]);

  const {
    wallet: { account },
  } = useUser({ redirectTo: "page" });
  useEffect(() => {
    if (account) {
      getNfts();
    }
  }, [account]);

  const getNfts = () => {
    setIsLoading(true);
    const dep = {
      identityAddress: {
        address: account?.toLowerCase() || "",
        chain: Configs.get("chain").chain,
      },
      nfts: [
        {
          crypto_address: {
            address: Configs.get("artDropContract").toLowerCase(),
            chain: Configs.get("chain").chain,
          },
          network: Configs.get("chain").network,
        },
      ],
    };
    tokensApi
      .identify({
        ...dep,
      })
      .fetch()
      .then((res) => {
        getTokensInFo(res);
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const getTokensInFo = async (data: IdentifyBalanceResponse) => {
    const list = [];
    const ids = [];
    for (const nft of data.nfts) {
      for (const token of nft.tokens) {
        if (token.metadata) {
          list.push(token.metadata);
          ids.push(token.token_id);
        } else {
          await tokensApi
            .ordinals(token.token_id)
            .fetch()
            .then(async (res: TokensOrdinalsResponse) => {
              if (res.results[0]) {
                await tokensApi
                  .tokenInfo(res.results[0])
                  .fetch()
                  .then((res: TokenInfoResponse) => {
                    list.push(res.results.tokenInfo.tokenURIData);
                    ids.push(token.token_id);
                  })
                  .catch((err) => {
                    console.log(err);
                  });
              }
            })
            .catch((err) => {
              console.log(err);
            });
        }
      }
    }
    setNftList([...list]);
    setTokenIds([...ids]);
    setIsLoading(false);
  };
  return (
    <div className="container relative pb-24 ">
      {isLoading ? (
        <div className="flex h-full min-h-[30rem] w-full items-center justify-center">
          <Spinner variant={"primary"} size={"md"} className="" />
        </div>
      ) : nftList.length ? (
        <Profile data={nftList} tokenIds={tokenIds} />
      ) : (
        <NoNftProfile />
      )}
      {!isLoading && (
        <div className="mt-28 w-full">
          <SubscribeForm isHolder={nftList.length ? true : false} />
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
