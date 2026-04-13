import { ServiceProvider } from "./service";
import { WalletProvider } from "./wallet";

interface Props {
  children: React.ReactNode;
}

const UserProvider: React.FC<Props> = ({ children }) => {
  return (
    <WalletProvider>
      <ServiceProvider>{children}</ServiceProvider>
    </WalletProvider>
  );
};

export { UserProvider };
