import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import { App } from "./App";
import { addValidations } from "./utils/validations";
// import reportWebVitals from "./reportWebVitals";

addValidations();

// eslint-disable-next-line no-console
console.log(`version: ${process.env.REACT_APP_GIT_SHA}`);
async function render() {
  ReactDOM.render(<App />, document.getElementById("root"));
}

window.SKEPTIC_CONNECT_NETWORK = "mainnet";
window.SKEPTIC_CONNECT_CHAIN = "ethereum";
window.SKEPTIC_CONNECT_SERVICES_BASE_URL =
  "https://skeptic-dev.thekiss.art/skeptic/v1";
window.servicesURL = "https://services-dev.thekiss.art/arteq/thekiss/v1";
window.rcSiteKey = "6LfJSDceAAAAAPLNlczwZMQbOXbATkOZiW0u0GA3";
window.DISABLE_RECAPTCHA = false;

if (process.env.NODE_ENV === "development") {
  window.unzerPublicKey = "s-pub-2a107Bg7wbRyVXMX5d9CRDXlul7so951";
  window.artDropContract = "0x54442d0a5849AC1CFedd78F892154328f2c5b238";
  if (window.location.href.indexOf("search") === -1) {
    // eslint-disable-next-line new-cap
    window.unzerInstance = new window.unzer(window.unzerPublicKey, {
      locale: "en-US",
    });
  }
  window.DUMP_ERRORS = true;
}

window.SKEPTIC_CONNECT_SIGN_MESSAGE =
  "\nWelcome to The Kiss NFT ArtDrop presented by Belvedere + arteQ!\n\nYou need to sign this message in order to use Belvedere + arteQ services. By signing this message, you agree with the privacy policy and the terms of service. They can be found at\nhttps://thekiss.art/s/TOS.html.\n\nEnjoy the NFT world!";

fetch("/config.json")
  .then(async (resp) => {
    const config = await resp.json();
    window.SKEPTIC_CONNECT_CHAIN = config.chain;
    window.SKEPTIC_CONNECT_NETWORK = config.network;
    window.SKEPTIC_CONNECT_SERVICES_BASE_URL = config.skepticServicesURL;
    window.servicesURL = config.servicesURL;
    window.operationMode = config.operationMode;
    window.rcSiteKey = config.rcSiteKey;
    window.unzerPublicKey = config.unzerPublicKey;
    window.artDropContract = config.artDropContract;
    if (window.location.href.indexOf("search") === -1) {
      // eslint-disable-next-line new-cap
      window.unzerInstance = new window.unzer(window.unzerPublicKey, {
        locale: "en-US",
      });
    }
  })
  .catch(() => {
    // eslint-disable-next-line no-console
    console.log("Default settings loaded");
  })
  .finally(render);

// reportWebVitals(console.log);

// TODO: remove this when the issue has been closed: https://github.com/facebook/create-react-app/issues/11773
if (process.env.NODE_ENV === "development") {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) =>
      mutation.addedNodes.forEach((addedElement) => {
        if (addedElement.style?.zIndex === "2147483647") {
          // eslint-disable-next-line no-console
          addedElement.remove();
        }
      })
    );
  });
  observer.observe(document.querySelector("body"), {
    childList: true,
  });
}
