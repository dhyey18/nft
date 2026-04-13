import { Typography } from "@mui/material";
import CreateMetamaskIcon from "../../assets/icons/artdrop-steps/create-metamask.svg";
import JoinWhitelistIcon from "../../assets/icons/artdrop-steps/join-whitelist.svg";
import MintIcon from "../../assets/icons/artdrop-steps/mint.svg";
// import PurchaseIcon from "../../assets/icons/artdrop-steps/purchase.svg";
// import DropIcon from "../../assets/icons/artdrop-steps/drop.svg";
import DedicateIcon from "../../assets/icons/artdrop-steps/dedicate.svg";

export const artdropSteps = [
  {
    id: 0,
    label: <>Connect your wallet</>,
    icon: CreateMetamaskIcon,
  },
  {
    id: 1,
    label: <>Payment and purchase</>,
    icon: JoinWhitelistIcon,
  },
  {
    id: 2,
    label: (
      <>
        Minting phase
        <br />
        <Typography variant="whisper">
          Weekly reveal
          <br /> on Fridays
        </Typography>
      </>
    ),
    icon: MintIcon,
  },
  {
    id: 3,
    label: (
      <>
        Dedicate your NFT to
        <br /> a beloved one
      </>
    ),
    icon: DedicateIcon,
  },
];
