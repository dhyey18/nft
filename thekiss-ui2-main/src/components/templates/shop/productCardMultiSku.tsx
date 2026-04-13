import { Button } from "@/components/ui/button";
import { ShopItemInput } from "@/types/api";
import { CMS_BASE_URL } from "@/utils/cms-constants";
import { Fragment } from "react";

interface ProductCardMultiSkuProps {
  item: ShopItemInput;
}

const ProductCardMultiSku: React.FC<ProductCardMultiSkuProps> = ({ item }) => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 md:grid-cols-2">
        <div className="flex w-full flex-col space-y-8 md:justify-start md:space-y-12">
          <img
            src={`${CMS_BASE_URL}${item.image.data.attributes.url}`}
            // srcSet="/assets/shop/jewelry@2x.png 2x"
            alt="jewelry"
            className="w-full"
          />
          <p className="text-txt md:text-lg">{item.description}</p>
        </div>
        <div className="flex flex-col space-y-8 md:justify-start md:space-y-12">
          <h5 className="text-2xl font-medium text-txt">
            {item.title}
            {/* The Kiss-NFT Pendant by CIRO Wear your digital collectible as an
            exclusive jewellery */}
          </h5>

          {item?.details?.map((p, index) => (
            <Fragment key={index}>
              {p.type === "paragraph" ? (
                <p key={index}>
                  {p.children.map((item, idx) => (
                    <span key={idx}>
                      {item.type === "text" ? (
                        item.code ? (
                          <span
                            dangerouslySetInnerHTML={{
                              __html: item.text || "",
                            }}
                          />
                        ) : (
                          item.text
                        )
                      ) : item.type === "link" ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          {item.children?.[0].text}
                        </a>
                      ) : (
                        ""
                      )}
                    </span>
                  ))}
                </p>
              ) : p.type === "list" ? (
                <ul className=" ml-4 cursor-default list-disc">
                  {p.children.map((item, idx) =>
                    item.type === "list-item" ? (
                      <li
                        className=" leading-8 text-txt marker:text-primary "
                        key={idx}
                      >
                        {item.children?.map((i, index) => (
                          <Fragment key={index}>
                            {i.type === "text" ? (
                              i.code ? (
                                <span
                                  dangerouslySetInnerHTML={{
                                    __html: i.text || "",
                                  }}
                                />
                              ) : (
                                i.text
                              )
                            ) : i.type === "link" ? (
                              <a
                                href={i.url}
                                target="_blank"
                                rel="noreferrer noopener"
                              >
                                {i.children?.[0].text}
                              </a>
                            ) : (
                              ""
                            )}
                          </Fragment>
                        ))}
                      </li>
                    ) : null
                  )}
                </ul>
              ) : null}
            </Fragment>
          ))}
          {/* <li className=" leading-8 text-txt marker:text-primary ">
              E-mail{" "}
              <a
                target="_blank"
                rel="noreferrer"
                href="mailto:shop@belvedere.at"
                className=" font-bold"
              >
                shop@belvedere.at
              </a>{" "}
              with your order
            </li>
            <li className=" leading-8 text-txt marker:text-primary ">
              Receive an order confirmation, pay via bank transfer
            </li>
            <li className=" leading-8 text-txt marker:text-primary ">
              Delivery in 4-5 weeks from completion of order
            </li>
            <li className=" leading-8 text-txt marker:text-primary ">
              Individualization can be discussed directly with the CIRO
              Production under +43 (1) 513 30 76 – 11 or Email:{" "}
              <a
                target="_blank"
                rel="noreferrer"
                href="mailto:office@cirojewelry.com"
                className=" font-bold"
              >
                office@cirojewelry.com
              </a>
            </li> */}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 md:grid-cols-2">
        {item.skus?.map((sku) => (
          <div className="flex w-full flex-col gap-8" key={sku.id}>
            {sku.info ? (
              <p className="leading-7  text-txt">{sku.info}</p>
            ) : null}
            <div className="flex w-full flex-col gap-3">
              {sku.skuOptions.map((item, idx) => (
                <div
                  className="flex w-full flex-wrap items-center gap-2"
                  key={idx}
                >
                  <p className=" w-full !font-bold text-txt md:w-44">
                    {item.key}
                  </p>
                  <p className="flex-1 text-sm text-txt">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="w-full">
              {sku.price ? (
                <p className=" mb-5 flex items-center gap-3">
                  <span className=" text-4xl font-light text-txt">{`€ ${sku.price}`}</span>
                  {sku.vat ? (
                    <span className=" text-2xl">incl. VAT</span>
                  ) : null}
                </p>
              ) : null}
              <Button asChild size={"default"}>
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href={sku.orderLink}
                >
                  Order Now
                </a>
              </Button>
            </div>
          </div>
        ))}
        {/* <div className="flex w-full flex-col gap-8">
          <div className="flex w-full flex-col gap-2">
            {jewelryDetails.map((item, idx) => (
              <div className="flex w-full flex-wrap items-center" key={idx}>
                <p className=" w-full !font-bold text-txt md:w-44">
                  {item.property}
                </p>
                <p className="flex-1 text-sm text-txt">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="w-full">
            <p className=" mb-5 flex items-center gap-3">
              <span className=" text-4xl font-light text-txt">€ 1.990,-</span>
              <span className=" text-2xl">incl. VAT</span>
            </p>
            <Button asChild size={"default"}>
              <a
                target="_blank"
                rel="noreferrer noopener"
                href={`mailto:${jewelryOrder.emailTo}?subject=${jewelryOrder.emailSubject}`}
              >
                Order Now
              </a>
            </Button>
          </div>
        </div>
        <div className="flex w-full flex-col gap-8">
          <p className="leading-7  text-txt">
            Alternatively, you may order The Kiss NFT Pendant together with a
            golden necklace:
          </p>
          <div className="flex w-full flex-col gap-3">
            {secondJewelryDetails.map((item, idx) => (
              <div
                className="flex w-full flex-wrap items-center gap-2"
                key={idx}
              >
                <p className=" w-full !font-bold text-txt md:w-44">
                  {item.property}
                </p>
                <p className="flex-1 text-sm text-txt">{item.value}</p>
              </div>
            ))}
          </div>
          <div className="w-full">
            <p className=" mb-5 flex items-center gap-3">
              <span className=" text-4xl font-light text-txt">€ 2.890,-</span>
              <span className=" text-2xl">incl. VAT</span>
            </p>
            <Button asChild size={"default"}>
              <a
                target="_blank"
                rel="noreferrer noopener"
                href={`mailto:${jewelryOrder.emailTo}?subject=${jewelryOrder.emailSubject}`}
              >
                Order Now
              </a>
            </Button>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default ProductCardMultiSku;
