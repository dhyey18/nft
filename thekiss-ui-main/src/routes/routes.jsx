import { NotFoundPage } from "../pages/404.page";
import { HomePage } from "../pages/home";
import { DedicationsPage } from "../pages/Dedications.page";
import { TokensPage } from "../pages/tokens/Tokens.page";
import { paths } from "./paths";
import { MyTokensPage } from "../pages/my-tokens";
// import { SearchPage } from "../pages/search/Search.page";
import { SearchIntro } from "../pages/search-intro/SearchIntro.page";
import { MaintenanceMode } from "../pages/Maintenance";
import { ShopPage } from "../pages/shop/ShopPage";
import { PartnersPage } from "../pages/partners/PartnersPage";
import { AboutPage } from "../pages/about/About.page";
import { BlogPage } from "../pages/blog";

export const routes = [
  {
    path: paths.maintenance,
    element: <MaintenanceMode />,
  },
  {
    path: paths.home,
    element: <HomePage />,
  },
  {
    path: "tokens/:ord",
    element: <TokensPage />,
  },
  {
    path: "dedications/:reference",
    element: <DedicationsPage />,
  },
  {
    path: "/my-tokens",
    element: <MyTokensPage />,
  },
  {
    path: "/search-intro",
    element: <SearchIntro />,
  },
  // {
  //   path: "/search",
  //   element: <SearchPage />,
  // },
  {
    path: paths.shop,
    element: <ShopPage />,
  },
  {
    path: paths.partners,
    element: <PartnersPage />,
  },
  {
    path: paths.about,
    element: <AboutPage />,
  },
  {
    path: paths.blog,
    element: <BlogPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
  // {
  //   path: paths.faq,
  //   element: <FAQPage />,
  //   exact: true,
  //   middleware: [],
  // },
  // {
  //   path: paths.about,
  //   element: <AboutPage />,
  //   exact: true,
  //   middleware: [],
  // },
];
