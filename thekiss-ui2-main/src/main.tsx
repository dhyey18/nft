import React, { lazy } from "react";
import ReactDOM from "react-dom/client";
import { Configs } from "./services/configs.ts";
import "./styles/fonts.css";
import "react-toastify/dist/ReactToastify.css";
import "./styles/index.css";

// eslint-disable-next-line react-refresh/only-export-components
const App = lazy(() => import("./App.tsx"));

console.log(`version: ${import.meta.env.VITE_GIT_SHA}`);

const render = () => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

Configs.initialize(() => {
  if (window.location.href.indexOf("search") === -1) {
    window.unzerInstance = new window.unzer(Configs.get("unzerPublicKey"), {
      locale: "en-US",
    });
  }
  render();
});
