import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ScrollTop } from "../components/scroll-top";
// import { GDPR } from "../components/gdpr/GDPR";
import { routes } from "./routes";

export const AppRouter = () => (
  <Router>
    {/* <GDPR /> */}
    <ScrollTop />
    <Routes>
      {routes.map(({ middleware, ...routeProps }) => (
        <Route key={routeProps.path} {...routeProps} />
      ))}
    </Routes>
  </Router>
);
