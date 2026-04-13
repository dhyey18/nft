import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { useState } from "react";
import "@/styles/keenSlider.css";
import { ImageCmsData, VideoCmsData } from "@/types/api";
import { CMS_BASE_URL } from "@/utils/cms-constants";

interface ShopSliderProps {
  image: ImageCmsData;
  video?: VideoCmsData;
  videoUrl?: {
    provider: "youtube" | "vimeo" | "facebook";
    providerUid: string;
    url: string;
  };
}

const ShopSlider: React.FC<ShopSliderProps> = ({ image, video, videoUrl }) => {
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  let length = 0;
  length += image.data ? 1 : 0;
  length += video?.data ? 1 : 0;
  length += videoUrl?.provider === "youtube" ? 1 : 0;

  const [sliderRef, instanceRef] = useKeenSlider({
    initial: 0,
    loop: true,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
    // mode: "free-snap",
    renderMode: "performance",
  });
  return (
    <div className="keen-slider-container w-full">
      <div ref={sliderRef} className="keen-slider">
        {video?.data ? (
          <div className="keen-slider__slide">
            <div className="relative w-full pt-[56.25%]">
              <div className="absolute inset-0 h-full w-full">
                <div className="h-full w-full overflow-hidden">
                  <video
                    controls
                    src={`${CMS_BASE_URL}${video.data.attributes.url}`}
                    className=" h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        ) : null}
        {videoUrl?.provider === "youtube" ? (
          <div className="keen-slider__slide">
            <div className="relative w-full pt-[56.25%]">
              <div className="absolute inset-0 h-full w-full">
                <div className="h-full w-full overflow-hidden">
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${videoUrl.providerUid}`}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>
        ) : null}
        <div className="keen-slider__slide">
          <div className="relative w-full pt-[56.25%]">
            <div className="absolute inset-0 h-full w-full">
              <div className="h-full w-full overflow-hidden">
                <img
                  src={`${CMS_BASE_URL}${image.data.attributes.url}`}
                  alt=""
                  className="h-full w-full  object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {length > 1 && loaded && instanceRef.current && (
        <div className="dots">
          {[...Array(length).keys()].map((idx) => {
            return (
              <button
                key={idx}
                onClick={() => {
                  instanceRef.current?.moveToIdx(idx);
                }}
                className={"dot" + (currentSlide === idx ? " active" : "")}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ShopSlider;
