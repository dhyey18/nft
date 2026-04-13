import {
  Route,
  RouterProvider,
  Routes,
  createBrowserRouter,
} from "react-router-dom";
import MainLayout from "@/components/templates/layout/main-layout";
import StaticLayout from "@/components/templates/layout/static-layout";
import { getAppRootRelative, getPathByAppRelative } from "./paths";
import LoginPage from "@/pages/login";
import HomePage from "@/pages/home";
import NotFound from "@/pages/404";
import ProfilePage from "@/pages/profile";
import ContactPage from "@/pages/s/contact";
import PrivacyPage from "@/pages/s/privacy";
import ImprintPage from "@/pages/s/imprint";
import PressPage from "@/pages/s/press";
import TosPage from "@/pages/s/tos";
import BlogPage from "@/pages/c/blog";
import FaqPage from "@/pages/c/faq";
import ShopPage from "@/pages/c/shop";
import PartnersPage from "@/pages/c/partners";
import AboutPage from "@/pages/c/about";
import ContentLayout from "@/components/templates/layout/content-layout";
import TokenDetailPage from "@/pages/tokenDetail";
import PaymentsPage from "@/pages/payments";
import DedicationsPage from "@/pages/dedications";

console.log(
  {
    main: getAppRootRelative("main"),
    c: getAppRootRelative("content"),
    s: getAppRootRelative("static"),
  },
  {
    home: getPathByAppRelative("main", "home"),
    login: getPathByAppRelative("main", "login"),
    profile: getPathByAppRelative("main", "myTokens"),
  }
);
const router = createBrowserRouter([
  {
    path: "*",
    Component: MainLayout,
    children: [
      { path: getAppRootRelative("main"), Component: MainApp },
      {
        path: getAppRootRelative("content"),
        Component: ContentLayout,
        children: [
          {
            path: "*",
            Component: ContentApp,
          },
        ],
      },
      {
        path: getAppRootRelative("static"),
        Component: StaticLayout,
        children: [
          {
            path: "*",
            Component: StaticApp,
          },
        ],
      },
    ],
  },
]);

function MainApp() {
  return (
    <Routes>
      <Route
        path={getPathByAppRelative("main", "home")}
        element={<HomePage />}
        index
      />
      <Route
        path={getPathByAppRelative("main", "login")}
        element={<LoginPage />}
      />
      <Route
        path={getPathByAppRelative("main", "myTokens")}
        element={<ProfilePage />}
      />
      <Route
        path={getPathByAppRelative("main", "tokenDetail")}
        element={<TokenDetailPage />}
      />
      <Route
        path={getPathByAppRelative("main", "dedications")}
        element={<DedicationsPage />}
      />
      <Route
        path={getPathByAppRelative("main", "paymentHistory")}
        element={<PaymentsPage />}
      />
      <Route path={"*"} element={<NotFound />} />
    </Routes>
  );
}
function ContentApp() {
  return (
    <Routes>
      <Route
        path={getPathByAppRelative("content", "about")}
        element={<AboutPage />}
      />
      <Route
        path={getPathByAppRelative("content", "blog")}
        element={<BlogPage />}
      />
      <Route
        path={getPathByAppRelative("content", "faq")}
        element={<FaqPage />}
      />
      <Route
        path={getPathByAppRelative("content", "partners")}
        element={<PartnersPage />}
      />
      <Route
        path={getPathByAppRelative("content", "shop")}
        element={<ShopPage />}
      />

      <Route path={"*"} element={<NotFound />} />
    </Routes>
  );
}
function StaticApp() {
  return (
    <Routes>
      <Route
        path={getPathByAppRelative("static", "contact")}
        element={<ContactPage />}
      />
      <Route
        path={getPathByAppRelative("static", "dataProtection")}
        element={<PrivacyPage />}
      />
      <Route
        path={getPathByAppRelative("static", "legalNotice")}
        element={<ImprintPage />}
      />
      <Route
        path={getPathByAppRelative("static", "press")}
        element={<PressPage />}
      />
      <Route
        path={getPathByAppRelative("static", "termsOfService")}
        element={<TosPage />}
      />
      <Route path={"*"} element={<NotFound />} />
    </Routes>
  );
}

const Router = () => {
  return <RouterProvider router={router} fallbackElement={<Fallback />} />;
};

export function Fallback() {
  return <p>Performing initial data load</p>;
}

if (import.meta.hot) {
  import.meta.hot.dispose(() => router.dispose());
}

export default Router;
