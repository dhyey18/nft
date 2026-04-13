import PageTitle from "@/components/templates/content/page-title";
import ProductCard from "@/components/templates/shop/productCard";
import ProductCardMultiSku from "@/components/templates/shop/productCardMultiSku";
import ProductCardSingleSku from "@/components/templates/shop/productCardSingleSku";
import ProductCardVideoSku from "@/components/templates/shop/productCardVideoSku";
import Spinner from "@/components/ui/spinner";
import useShopCms from "@/hooks/useShopCms";
import { Fragment } from "react";

interface Props {}

const ShopPage: React.FC<Props> = () => {
  const { data } = useShopCms();

  if (!data) {
    return (
      <div className="flex h-full min-h-[30rem] w-full items-center justify-center">
        <Spinner variant={"primary"} size={"md"} className="" />
      </div>
    );
  }

  const _data = data?.data?.attributes;

  return (
    <div className="relative mx-auto w-full max-w-4xl overflow-hidden">
      <PageTitle title={_data.title} />
      <div className="flex w-full flex-col gap-10 md:gap-20">
        {_data?.Items?.map((item, idx) => (
          <Fragment key={idx}>
            {item.__component === "shop.multi-sku" && (
              <ProductCardMultiSku item={item} />
            )}
            {item.__component === "shop.video-sku" && (
              <ProductCardVideoSku item={item} />
            )}
            {item.__component === "shop.no-sku" && <ProductCard item={item} />}
            {item.__component === "shop.single-sku" && (
              <ProductCardSingleSku item={item} />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
};

export default ShopPage;
