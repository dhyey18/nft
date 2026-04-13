import { paths, staticPaths } from "../routes/paths";

export const topMenuItems = [
  {
    title: "Home",
    path: paths.home,
  },
  {
    title: "About",
    path: paths.about,
  },
  {
    title: "Collection",
    path: "https://opensea.io/collection/belvedere-arteq-the-kiss-by-gustav-klimt",
    external: true,
  },
  {
    title: "News Blog",
    path: paths.blog,
  },
  {
    title: "Shop",
    path: paths.shop,
  },
  {
    title: "Partners",
    path: paths.partners,
  },
  {
    title: "FAQ",
    path: staticPaths.faq,
  },
  {
    title: "My Tokens",
    path: paths.myTokens,
  },
];
