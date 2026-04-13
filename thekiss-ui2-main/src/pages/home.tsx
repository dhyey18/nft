import GustavKlimt from "@/assets/svg/gustav-klimt";
import BuyButton from "@/components/modules/buy-button";
import Banner from "@/components/templates/home/banner";
import Dedication from "@/components/templates/home/dedication";
// import RandomDedications from "@/components/templates/home/dedications";
import { Button } from "@/components/ui/button";
import Seperator from "@/components/ui/seperator";
import Spinner from "@/components/ui/spinner";
import useCms from "@/hooks/useCms";
import { useUI } from "@/services/managed-ui";
import { CMS_BASE_URL } from "@/utils/cms-constants";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

interface Props {}

const HomePage: React.FC<Props> = () => {
  const [params] = useSearchParams();
  const { setModalView, openModal } = useUI();
  const paymentResult = params.get("fiat_payment_success");
  const { homeData } = useCms();
  const [showPlayer, setShowPlayer] = useState(false);

  const loadVimeoScript = () => {
    if (showPlayer) return;
    // const script = document.createElement("script");
    // script.src = "https://player.vimeo.com/api/player.js";
    // document.head.appendChild(script);
    setShowPlayer(true);
  };

  const handleConsentEvent = (e: CustomEvent<{ vimeo?: boolean }>) => {
    const consent = e.detail || {};
    if (consent.vimeo) {
      loadVimeoScript();
    } else {
      setShowPlayer(false);
    }
  };

  useEffect(() => {
    // Add event listeners
    window.addEventListener(
      "cf_services_consent",
      handleConsentEvent as EventListener
    );
    window.addEventListener(
      "cf_services_consent_loaded",
      handleConsentEvent as EventListener
    );

    // Cleanup event listeners on component unmount
    return () => {
      window.removeEventListener(
        "cf_services_consent",
        handleConsentEvent as EventListener
      );
      window.removeEventListener(
        "cf_services_consent_loaded",
        handleConsentEvent as EventListener
      );
    };
  }, []);

  useEffect(() => {
    // Initial check for consent
    const consent = window?.CookieFirst?.acceptedServices || {};
    if (consent.vimeo) {
      loadVimeoScript();
    } else {
      setShowPlayer(false);
    }
  }, []);

  useEffect(() => {
    if (paymentResult !== null) {
      setModalView(
        "PAYMENT_RESULT",
        {
          cancelable: true,
          size: "lg",
          onModalClose: () =>
            window.history.replaceState({}, document.title, "/"),
        },
        paymentResult.toLocaleLowerCase() === "true" ? "success" : "failed"
      );
      openModal();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!homeData) {
    return (
      <div className="flex h-full min-h-[30rem] w-full items-center justify-center">
        <Spinner variant={"primary"} size={"md"} className="" />
      </div>
    );
  }

  const {
    banner,
    history,
    dedication,
    exclusiveCollectible,
    followTheCollection,
    gustavKlimt,
  } = homeData.data.attributes ?? {};

  return (
    <div className="relative w-full pb-20 md:pb-32">
      <div className="relative w-full overflow-hidden pt-[min(56.25%,100vh-5rem)] ">
        <video
          loop
          muted
          playsInline
          autoPlay
          src={"/assets/Opensea.mp4"}
          className="absolute left-0 top-0 z-0 h-full w-full object-cover"
        />
        <div
          className=" absolute inset-0 flex items-start justify-center pt-12  sm:pt-8 lg:pt-12"
          style={{
            background:
              "linear-gradient(91deg, rgba(13, 12, 15, 0.60) 0.67%, rgba(4, 4, 5, 0.12) 99.3%)",
          }}
        >
          <GustavKlimt className="w-24 text-white  opacity-30 md:w-36 lg:w-48" />
        </div>
        <div className="absolute left-0 top-0 h-full w-full">
          <div className="container hidden h-full items-center  sm:flex">
            {banner ? <Banner data={banner} /> : null}
          </div>
        </div>
      </div>
      <div className="container block  pt-6 sm:hidden">
        <div className="pb-24">{banner ? <Banner data={banner} /> : null}</div>
        <Seperator />
      </div>

      <div className="relative mt-8 bg-background">
        <div className="container overflow-hidden">
          <div className="mx-auto w-full max-w-6xl space-y-8 overflow-hidden">
            {history ? (
              <div className="md:py-6">
                <div className="grid grid-cols-1 justify-items-center gap-8  py-6 md:gap-16 ">
                  {history.image?.data ? (
                    <img
                      src={`${CMS_BASE_URL}${history.image.data.attributes.url}`}
                      // src="/assets/Belvedere300.jpg"
                      alt="300 years aniversary belveder museum"
                      className="order-1 w-full md:order-2"
                    />
                  ) : null}
                  <div className="order-2 md:order-1">
                    <h2 className="text-txt sm:text-center">
                      {history.title}
                      {/* 300 Years of Belvedere */}
                    </h2>
                    <p className="mx-auto mt-8  text-left sm:text-center md:mt-12 md:p-big">
                      {history.description}
                      {/* {`The Belvedere has been a central stage for art for three centuries. One of the first public museums in the world. Unlock the power of art and history through innovation at the Belvedere Museum.`} */}
                    </p>
                  </div>
                </div>
                <div className=" flex justify-center py-6 md:hidden">
                  <BuyButton corners={"full"} align={"stretch-sm"} px={"lg"}>
                    Buy your NFT
                  </BuyButton>
                </div>
              </div>
            ) : null}

            {gustavKlimt ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 md:grid-cols-2">
                <div>
                  <img
                    src={`${CMS_BASE_URL}${gustavKlimt.image.data.attributes.url}`}
                    srcSet={
                      gustavKlimt.image_2x?.data
                        ? `${CMS_BASE_URL}${gustavKlimt.image_2x.data.attributes.url} 2x`
                        : ""
                    }
                    // src="/assets/thekiss.jpg"
                    // srcSet="/assets/thekiss@2x.jpg 2x"
                    alt="TheKiss painting"
                    className="w-full"
                  />
                </div>
                <div className="flex flex-col space-y-8 md:justify-center md:space-y-12">
                  <h2 className="text-txt">
                    {gustavKlimt.title}
                    {/* Gustav Klimt - The Kiss */}
                  </h2>
                  <p className="text-txt md:p-big">
                    {gustavKlimt.description}
                    {/* {`Step into a world of passion and emotion with Gustav Klimt's iconic masterpiece, The Kiss. This renowned work captures the essence of love and the human experience, making it a timeless symbol of beauty and artistic expression.`} */}
                  </p>
                </div>
              </div>
            ) : null}

            {exclusiveCollectible ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 md:grid-cols-2">
                <div className="order-1 md:order-2">
                  <img
                    src={`${CMS_BASE_URL}${exclusiveCollectible.image.data.attributes.url}`}
                    srcSet={
                      exclusiveCollectible.image_2x?.data
                        ? `${CMS_BASE_URL}${exclusiveCollectible.image_2x.data.attributes.url} 2x`
                        : ""
                    }
                    // src="/assets/token0.jpg"
                    // srcSet="/assets/token0@2x.jpg 2x"
                    alt="TheKiss painting"
                    className="w-full"
                  />
                </div>

                <div className="order-2 flex flex-col space-y-8 md:order-1 md:justify-center md:space-y-12">
                  <h2 className="text-txt">
                    {exclusiveCollectible.title}
                    {/* Exclusive Collectible */}
                  </h2>
                  <p className="text-txt md:p-big">
                    {exclusiveCollectible.description}
                    {/* {`Embark on a journey into the heart of art with Gustav Klimt’s digital collectible. Own a piece of its legacy with limited edition NFTs, each with a unique fraction of the high resolution image, for a price of 1,850 €. Don’t miss this once-in-a-lifetime chance to make history and be a part of The Kiss’ timeless legacy and collect the rarest piece of them all.`} */}
                  </p>
                </div>
              </div>
            ) : null}

            {dedication ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 md:grid-cols-2">
                <Dedication data={dedication} />
                {/* <RandomDedications /> */}
              </div>
            ) : null}
            {followTheCollection ? (
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 md:grid-cols-2">
                <div className="flex flex-col space-y-8 md:justify-center md:space-y-12">
                  <h2 className="text-txt">
                    {followTheCollection.title}
                    {/* Follow the Collection */}
                  </h2>
                  <p className="text-txt md:p-big">
                    {followTheCollection.description}
                    {/* {`Stay ahead of the curve and never miss a beat by following the Belvedere's news blog. The Kiss is at the forefront of the NFT revolution and news about the collection will announced there. Whether you're a seasoned collector or just starting out, you won't want to miss the latest news and events from the Belvedere. Subscribe to our blog today.`} */}
                  </p>
                  <div>
                    <Button asChild size={"lg"}>
                      <a
                        target="_blank"
                        rel="noreferrer noopener"
                        href="https://thekissnft.medium.com"
                      >
                        Learn more
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ) : null}
            {showPlayer ? (
              <div className=" flex w-full flex-col items-start py-6 md:items-center ">
                <h2>Watch our video to learn more</h2>
                <div className="relative mt-8 w-full pt-[56.25%] md:mt-16 ">
                  <iframe
                    src="https://player.vimeo.com/video/909084808?h=9071bb96bd&badge=0&autopause=0&player_id=0&app_id=58479"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                    }}
                    title="TheKiss NFT Version 2024 - EN HD"
                  />

                  {/* <iframe
                  src="https://player.vimeo.com/video/771168991/?h=4d23c2a97c&badge=0&autopause=0&player_id=0&app_id=58479"
                  frameBorder="0"
                  // allowFullScreen
                  allow="autoplay; fullscreen; picture-in-picture"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                  }}
                  title="DerKuss-V03.mp4"
                /> */}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
