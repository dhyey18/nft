import GustavKlimt from "@/assets/svg/gustav-klimt";
import Logo from "@/assets/svg/logo";
import BuyButton from "@/components/modules/buy-button";
import { FooterMenuItems, FooterSocials } from "@/constants/layout";
import { useUser } from "@/services/user";
import { Link } from "react-router-dom";

interface Props {}

const Footer: React.FC<Props> = () => {
  const {
    service: { requestBuy },
  } = useUser();
  return (
    <footer className="overflow-hidde relative  flex-shrink-0 bg-green-400">
      <div className="w-full overflow-hidden bg-background-1 py-4">
        <div className="container overflow-hidden">
          <div className="-mx-3 flex flex-wrap overflow-hidden">
            <div className="order-2 my-6 flex w-full overflow-hidden  px-3 lg:order-1 lg:w-1/3   xl:w-1/2">
              <div className="flex w-full flex-col items-center space-y-12 lg:items-start">
                <GustavKlimt noMixBlend className="text-white/30" />
                <BuyButton align={"stretch-sm"}>Buy your NFT</BuyButton>
              </div>
            </div>
            <div className="order-1 my-6 w-full overflow-hidden px-3 lg:order-2 lg:flex-1">
              <div className="grid w-full grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
                {FooterMenuItems.map((m) => (
                  <div key={m.groupName} className="space-y-6">
                    <h5 className="text-primary p-big">{m.groupName}</h5>
                    <div className="flex flex-col space-y-4">
                      {m.groupName === "Explore" ? (
                        <p className=" cursor-pointer" onClick={requestBuy}>
                          {"Buy NFT"}
                        </p>
                      ) : null}
                      {m.children.map((ch) => {
                        const href = ch.url ?? ch.to;
                        return (
                          <Link
                            to={href}
                            key={href + ch.title}
                            target={!ch.domesticLink ? "_blank" : undefined}
                            rel={
                              !ch.domesticLink
                                ? "noreferrer noopener"
                                : undefined
                            }
                          >
                            <p className="">{ch.title}</p>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full bg-background py-2">
        <div className="container overflow-hidden">
          <div className="-mx-3 flex flex-wrap overflow-hidden">
            <div className="order-2 my-4 w-full  overflow-hidden px-3 md:order-1 md:flex-1">
              <div className=" flex items-center justify-center space-x-4 md:justify-start">
                <Logo className="text-white" />
                <p className="text-sm text-txt">
                  belvedere 2023 ©.
                  <br className=" sm:hidden" /> All Rights Reserved.
                </p>
              </div>
            </div>
            <div className="order-1 my-4 flex w-full overflow-hidden px-3 md:order-2 md:w-max">
              <div className="mx-auto flex w-full max-w-xs justify-between space-x-6 md:mr-24 lg:mr-12">
                {FooterSocials.map((m) => (
                  <a
                    key={m.url}
                    className="text-white no-underline"
                    target="_blank"
                    rel="noreferrer"
                    href={m.url}
                    title={m.label}
                    aria-label={m.label}
                  >
                    {m.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
