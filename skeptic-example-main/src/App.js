import { WalletConnect } from "./examples/WalletConnect";
import { SkepticProvider } from "@qomet/skeptic-connect";
import { BrowserRouter, Route } from "react-router-dom";
import { PostalServices } from "./examples/PostalServices";
import { WelcomePage } from "./WelcomePage";
import { SideMenu } from "./components/SideMenu";
import "./App.css";

function App() {
  return (
    <SkepticProvider
      infuraId='4784dc2433044128b07d9a4bf480922a'
      servicesBaseURL='https://skeptic-dev.arteq.io/skeptic/v1'
      startingNetwork='goerli'
      allowNetworkChange={false}
      signMessage='Welcome to Skeptic Connect example project!'
    >
      <BrowserRouter>
        <div className="container">
        <SideMenu />
        <Route path="/" exact component={WelcomePage} />
        <Route path="/identity" component={WalletConnect} />
        <Route path="/postal-services" component={PostalServices} />
        </div>
      </BrowserRouter>
    </SkepticProvider>
  );
}

export default App;
