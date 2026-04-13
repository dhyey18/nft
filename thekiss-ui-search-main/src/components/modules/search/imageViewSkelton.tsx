import GustavIcon from "../../../assets/svgs/gustav";
import ImageSkelton from "./imageSkelton";

interface ImageViewSkeltonProps {
}

const ImageViewSkelton: React.FC<ImageViewSkeltonProps> = () => {

  return (<div className="nft-image-container">
    <div className="nft-image-icon">
      <GustavIcon />
    </div>
    <ImageSkelton />
  </div>);
}

export default ImageViewSkelton;