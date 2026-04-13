export const appRoots = {
  main: "/",
  content: "/c/",
  static: "/s/",
};
export type RouterApps = keyof typeof appRoots;

export const paths = {
  main: {
    home: appRoots.main + "",
    login: appRoots.main + "login",
    myTokens: appRoots.main + "my-tokens",
    maintenance: appRoots.main + "maintenance",
    tokenDetail: appRoots.main + "token/:id",
    dedications: appRoots.main + "dedications/:reference",
    paymentHistory: appRoots.main + "payment-history",
  },
  content: {
    blog: appRoots.content + "blog",
    shop: appRoots.content + "shop",
    about: appRoots.content + "about",
    faq: appRoots.content + "faq",
    partners: appRoots.content + "partners",
  },
  static: {
    press: appRoots.static + "press",
    contact: appRoots.static + "contact",
    termsOfService: appRoots.static + "TOS",
    legalNotice: appRoots.static + "imprint",
    dataProtection: appRoots.static + "privacy",
  },
};
export const getAppRootRelative = (k: RouterApps) => {
  return appRoots[k].slice(1) + "*";
};
export function getPathByAppRelative<A extends RouterApps>(
  app: A,
  path: keyof (typeof paths)[A]
) {
  const p = paths[app][path] as string;

  if (p) {
    return p.slice(appRoots[app].length);
  }
  return "";
}

export const externalPaths = {
  opensea:
    "https://opensea.io/collection/belvedere-arteq-the-kiss-by-gustav-klimt",
  tilemap: "https://pixel.arteq.io/collections/1",
  medium: "https://thekissnft.medium.com/",
  twitter: "https://twitter.com/belvederemuseum",
  instagram: "https://www.instagram.com/belvederemuseum/",
  fb: "https://www.facebook.com/belvederemuseum/",
  tiktok: "https://www.tiktok.com/@belvederemuseum",
};
