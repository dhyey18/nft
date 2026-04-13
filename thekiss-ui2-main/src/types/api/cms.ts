export interface CmsHomeData {
  data: {
    attributes: {
      banner?: { title: string; description: string; video: VideoCmsData };
      dedication?: {
        title: string;
        description: string;
        note: string;
        images: ImageListCmsData;
      };
      exclusiveCollectible?: HomeSection;
      followTheCollection?: { title: string; description: string };
      gustavKlimt?: HomeSection;
      history?: HomeSection;
    };
    id: number;
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  meta: any;
}

export interface CmsPartnersData {
  data: {
    id: number;
    attributes: {
      title: string;
      description: string;
      createdAt: string;
      updatedAt: string;
      publishedAt: string;
      partners: IPartnerInput[];
    };
  };
}

export interface CmsFaqData {
  data: {
    id: number;
    attributes: {
      title: string;
      createdAt: string;
      updatedAt: string;
      publishedAt: string;
      categories: IFaqCategory[];
    };
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  meta: any;
}

export interface VideoCmsData {
  data: {
    attributes: {
      alternativeText: null | string;
      caption: null | string;
      createdAt: string;
      ext: ".mp4";
      formats: null | string;
      hash: string;
      height: null | number;
      mime: "video/mp4";
      name: string;
      previewUrl: null | string;
      provider: "local";
      provider_metadata: null | string;
      size: number;
      updatedAt: string;
      url: string;
      width: null | number;
    };
  };
}

export interface HomeSection {
  title: string;
  description: string;
  image: ImageCmsData;
  image_2x: ImageCmsData;
}

export interface ImageCmsData {
  data: {
    attributes: {
      name: string;
      alternativeText: null | string;
      caption: null | string;
      width: number;
      height: number;
      formats: {
        thumbnail: {
          name: string;
          hash: string;
          ext: string;
          mime: string;
          path: null;
          width: number;
          height: number;
          size: number;
          url: string;
        };
      };
      hash: string;
      ext: string;
      mime: string;
      size: 50.58;
      url: string;
      previewUrl: null;
      provider: "local";
      provider_metadata: null;
      createdAt: string;
      updatedAt: string;
    };
  };
}

export interface ImageListCmsData {
  data: {
    attributes: {
      name: string;
      alternativeText: null | string;
      caption: null | string;
      width: number;
      height: number;
      formats: {
        thumbnail: {
          name: string;
          hash: string;
          ext: string;
          mime: string;
          path: null;
          width: number;
          height: number;
          size: number;
          url: string;
        };
      };
      hash: string;
      ext: string;
      mime: string;
      size: 50.58;
      url: string;
      previewUrl: null;
      provider: "local";
      provider_metadata: null;
      createdAt: string;
      updatedAt: string;
    };
  }[];
}

export interface IPartnerInput {
  id: number;
  __component: "partners.partner";
  title: string;
  url: string;
  logo: ImageCmsData;
  logo_2x: ImageCmsData;
}

export interface IFaqDescription {
  type: "paragraph";
  children: {
    type: "text" | "link";
    code?: boolean;
    text?: string;
    url?: string;
    children?: { type: "text"; text: string }[];
  }[];
}

export interface IFaqCategory {
  id: number;
  __component: string;
  title: string;
  sections: {
    id: number;
    title: string;
    description: IFaqDescription[];
  }[];
}

export interface CmsShopData {
  data: {
    id: number;
    attributes: {
      createdAt: string;
      updatedAt: string;
      publishedAt: string;
      Items: ShopItemInput[];
      title: string;
    };
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  meta: any;
}

export interface ShopItemInput {
  id: number;
  __component:
    | "shop.no-sku"
    | "shop.multi-sku"
    | "shop.single-sku"
    | "shop.video-sku";
  title: string;
  description: string;
  details?: RichTextBlockInput[];
  price?: string;
  vat?: boolean;
  orderLink?: string;
  extraInfo?: null | string;
  image: ImageCmsData;
  image_2x?: ImageCmsData;
  video?: VideoCmsData;
  videoUrl?: {
    provider: "youtube" | "vimeo" | "facebook";
    providerUid: string;
    url: string;
  };
  skus?: {
    id: number;
    price: string;
    vat: boolean;
    info: null | string;
    orderLink: string;
    skuOptions: { key: string; value: string }[];
  }[];
  sku?: {
    id: number;
    price: string;
    vat: boolean;
    info: null | string;
    orderLink: string;
    skuOptions: { key: string; value: string }[];
  };
}

export interface RichTextBlockInput {
  type: "paragraph" | "list";
  children: {
    type: "text" | "link" | "list-item";
    code?: boolean;
    text?: string;
    url?: string;
    children?: {
      type: "text";
      code?: boolean;
      text?: string;
      url?: string;
      children?: { type: "text"; text: string }[];
    }[];
  }[];
}
