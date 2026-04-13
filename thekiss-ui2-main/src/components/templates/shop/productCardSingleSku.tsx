import { Button } from "@/components/ui/button";
import { ShopItemInput } from "@/types/api";
import { CMS_BASE_URL } from "@/utils/cms-constants";
import { Fragment } from "react";

interface ProductCardSingleSkuProps {
  item: ShopItemInput;
}

const ProductCardSingleSku: React.FC<ProductCardSingleSkuProps> = ({
  item,
}) => {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 gap-x-6 gap-y-8 py-6 md:grid-cols-2">
        <div className="flex w-full flex-col space-y-8 md:justify-start md:space-y-12">
          <img
            src={`${CMS_BASE_URL}${item.image.data.attributes.url}`}
            // srcSet="/assets/shop/NFT Objekt 01 ENTWURF@2x.png 2x"
            alt="The Kiss NFT Mugs"
            className="w-full"
          />
          <div className="flex w-full flex-col gap-8">
            <div className="flex w-full flex-col gap-3">
              {item.sku?.skuOptions.map((item, idx) => (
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
              {item.sku?.price ? (
                <p className=" mb-5 flex items-center gap-3">
                  <span className=" text-4xl font-light text-txt">{`€ ${item.sku.price}`}</span>
                  {item.sku.vat && <span className=" text-2xl">incl. VAT</span>}
                </p>
              ) : null}
              <Button asChild size={"default"}>
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href={item.sku?.orderLink}
                >
                  Order Now
                </a>
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col space-y-8 md:justify-start md:space-y-12">
          <h5 className="text-2xl font-medium text-txt">{item.title}</h5>
          <p className="text-txt md:text-lg">
            {item.description}
            <br />
          </p>
          {item?.details?.map((p, index) => (
            <Fragment key={index}>
              {p.type === "paragraph" ? (
                <p key={index} className="text-txt md:text-lg">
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
          {/* <ul className=" ml-4 cursor-default list-disc">
            <li className=" leading-8 text-txt marker:text-primary ">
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
              Provide your NFT Token-ID, number of mugs desired
            </li>
            <li className=" leading-8 text-txt marker:text-primary ">
              Receive an order confirmation, pay via bank transfer
            </li>
            <li className=" leading-8 text-txt marker:text-primary ">
              Delivery in 4-5 weeks from completion of order
            </li>
          </ul> */}
        </div>
      </div>
    </div>
  );
};

export default ProductCardSingleSku;
