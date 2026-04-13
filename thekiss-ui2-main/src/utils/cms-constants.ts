export const CMS_BASE_URL = "https://thekiss-web.azurewebsites.net";
export const CMS_HOME_PAGE_API = `${CMS_BASE_URL}/api/home-page?populate[banner][populate]=*&populate[history][populate]=*&populate[gustavKlimt][populate]=*&populate[followTheCollection][populate]=*&populate[exclusiveCollectible][populate]=*&populate[dedication][populate]=*`;
export const CMS_PARTNERS_PAGE_API = `${CMS_BASE_URL}/api/partners-page?populate[partners][populate]=*`;
export const CMS_FAQ_PAGE_API = `${CMS_BASE_URL}/api/faq-page?populate[categories][populate]=*`;
export const CMS_SHOP_PAGE_API = `${CMS_BASE_URL}/api/shop-page?populate=Items,Items.image,Items.image_2x,Items.video,Items.skus.skuOptions,Items.sku.skuOptions`;
