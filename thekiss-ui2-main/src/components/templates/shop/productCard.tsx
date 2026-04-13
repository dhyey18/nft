import { Button } from "@/components/ui/button";
import { ShopItemInput } from "@/types/api";
import { CMS_BASE_URL } from "@/utils/cms-constants";

interface ProductCardProps {
  item: ShopItemInput;
}

const ProductCard: React.FC<ProductCardProps> = ({ item }) => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 md:grid-cols-2">
        <div className="flex w-full flex-col space-y-8 md:justify-start md:space-y-12">
          <img
            src={`${CMS_BASE_URL}${item.image.data.attributes.url}`}
            // srcSet="/assets/shop/NFT Screen neu@2x.png 2x"
            alt="NFT Screen neu"
            className="w-full"
          />
        </div>
        <div className="flex flex-col space-y-8 md:justify-start md:space-y-12">
          <h5 className="text-2xl font-medium text-txt">{item.title}</h5>
          <p className="text-txt md:text-lg">
            {item.description}
            <br />
            <br />
            {item.extraInfo ? item.extraInfo : null}
          </p>
          <div className="w-full">
            {item.price ? (
              <p className=" mb-5 flex items-center gap-3">
                <span className=" text-4xl font-light text-txt">{`€ ${item.price}`}</span>
                {item.vat ? <span className=" text-2xl">incl. VAT</span> : null}
              </p>
            ) : null}
            <Button asChild size={"default"}>
              <a
                target="_blank"
                rel="noreferrer noopener"
                href={item.orderLink}
              >
                Order Now
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
