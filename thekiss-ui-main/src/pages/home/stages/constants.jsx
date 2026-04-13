import { SvgIcon, Tooltip } from "@mui/material";
import { CheckIcon, CrossCircleIcon, InfoIcon } from "../../../assets/icons";

export const PAYMENT_TYPE = {
  BANK_TRANSFER: "BANK_TRANSFER",
  CRYPTO: "CRYPTO",
  PAYPAL: "PAYPAL",
  CREDIT_CARD: "CREDIT_CARD",
};

export const reserveDropABI = `
  [
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "nrOfTokensToReserve",
          "type": "uint256"
        }
      ],
      "name": "reserveTokens",
      "outputs": [],
      "payable": true,
      "stateMutability": "payable",
      "type": "function"
    }
  ]
`;

export const mapStatusToBadge = {
  0: (
    <Tooltip title="Unknown">
      <SvgIcon component={CrossCircleIcon} color="error" />
    </Tooltip>
  ),
  1: (
    <Tooltip title="Pending">
      <SvgIcon component={InfoIcon} color="info" />
    </Tooltip>
  ),
  2: (
    <Tooltip title="Success">
      <SvgIcon component={CheckIcon} color="success" />
    </Tooltip>
  ),
  3: (
    <Tooltip title="Failed">
      <SvgIcon component={CrossCircleIcon} color="error" />
    </Tooltip>
  ),
};

// export const mapStatusToBadge = {
//   0: <Chip variant="filled" color="error" label="Unknown" />,
//   1: <Chip variant="filled" color="info" label="Pending" />,
//   2: <Chip variant="filled" color="success" label="Success" />,
//   3: <Chip variant="filled" color="error" label="Failed" />,
// };
