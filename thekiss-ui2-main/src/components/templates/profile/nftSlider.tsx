import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import { useState } from "react";
import "@/styles/keenSlider.css";
import NftSliderCard from "./nftSliderCard";
import { TokenURIData } from "@/types/api";
interface NftSliderProps {
  data: TokenURIData[];
  tokenIds: string[];
}

const NftSlider: React.FC<NftSliderProps> = ({ data, tokenIds }) => {
  const [loaded, setLoaded] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [sliderRef, instanceRef] = useKeenSlider({
    initial: 0,
    loop: true,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
    mode: "free-snap",
    renderMode: "performance",
  });
  return (
    <div className="keen-slider-container w-full">
      <div ref={sliderRef} className="keen-slider">
        {data.map((nft, idx) => (
          <div className="keen-slider__slide" key={idx}>
            <NftSliderCard nft={nft} id={tokenIds[idx]} />
          </div>
        ))}
      </div>
      {loaded && instanceRef.current && (
        <div className="dots">
          {[...Array(data.length).keys()].map((idx) => {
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

export default NftSlider;
