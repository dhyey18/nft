import { Button } from "@/components/ui/button";
import { useUI } from "@/services/managed-ui";
import { ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

type Args = [() => Promise<void>];

const NotEnoughEth: React.FC<Props> = () => {
  const { modalView } = useUI();
  const args = modalView.args as Args;
  const action = args[0];

  return (
    <div className="mx-auto w-full max-w-[640px] overflow-hidden p-6 md:p-20">
      <p className="text-2xl font-bold text-white">{`Oops, you don't have enough Sepolia ETH`}</p>
      <p className="mt-6 text-base font-normal text-white">
        {`This is a test environment running on the `}
        <span className="font-semibold text-yellow-400">Sepolia testnet</span>
        {`. You need free Sepolia test ETH to make a purchase — it has no real value.`}
      </p>
      <p className="mt-4 text-base font-normal text-white">Get free Sepolia ETH from a faucet:</p>
      <ul className="mt-3 space-y-2 text-sm">
        <li>
          <a
            href="https://sepoliafaucet.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-400 underline"
          >
            sepoliafaucet.com
          </a>
          {" — 0.5 ETH/day (needs Alchemy account)"}
        </li>
        <li>
          <a
            href="https://faucet.quicknode.com/ethereum/sepolia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-400 underline"
          >
            faucet.quicknode.com
          </a>
          {" — 0.1 ETH/day"}
        </li>
        <li>
          <a
            href="https://www.infura.io/faucet/sepolia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-400 underline"
          >
            infura.io/faucet/sepolia
          </a>
          {" — 0.5 ETH/day (needs Infura account)"}
        </li>
      </ul>
      <p className="mt-4 text-sm text-gray-400">
        After receiving test ETH, make sure MetaMask is set to the <span className="font-semibold">Sepolia</span> network, then try again.
      </p>
      <div className="mt-8 flex w-full">
        <Button align={"stretch"} onClick={action}>
          Try different payment method
        </Button>
      </div>
    </div>
  );
};

export default NotEnoughEth;
