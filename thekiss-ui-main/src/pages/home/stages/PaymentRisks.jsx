import { Box, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";

const useStyles = makeStyles((theme) => ({
  paraph: {
    "&.MuiTypography-root": {
      fontWeight: 300,
      margin: theme.spacing(2, 0),
      fontSize: 14,
      color: theme.palette.common.black,
    },
  },
}));

export const PaymentRisks = () => {
  const classes = useStyles();
  return (
    <Box mt={4}>
      <Typography variant="caption" color="common.black">
        Risk notice:
      </Typography>
      <Typography variant="body2" className={classes.paraph} mt={1}>
        A “The Kiss” NFT represents the exclusive right to use a unique fraction
        of 1/10000 of an ultra-high resolution digital copy of Gustav Klimt’s
        famous artwork “The Kiss” as indicated in the{" "}
        <a href="/s/ambassador_TOS.html" target="_blanl">
          Terms of Service
        </a>
        . By purchasing a “The Kiss” NFT you do not obtain (partial) ownership
        in the actual physical artwork.
      </Typography>
      <Typography variant="body2" className={classes.paraph}>
        “The Kiss” NFTs were created purely as collectibles, not as an
        investment or substitutes for cryptocurrency. “The Kiss” NFTs are no
        financial instruments or grant any profit rights or other monetary
        claims. We make no promise or guarantee that “The Kiss” NFTs will
        subsequently retain monetary value in fiat, cash, or cryptocurrency.
      </Typography>
      <Typography variant="body2" className={classes.paraph}>
        “The Kiss” NFTs can be traded on public trading platforms and other
        markets, which makes them subject to price fluctuations at high
        volatility. Therefore, you have no statutory right to withdraw from the
        contract for the purchase of your “The Kiss” NFTs.
      </Typography>
      <Typography variant="body2" className={classes.paraph}>
        Users are solely and entirely responsible for the safety and management
        of their private wallets in which they hold their “The Kiss NFTs”. Since
        the “The Kiss” NFT smart contract runs on the Ethereum network, there is
        no possibility to undo, reverse, or restore any transactions involving
        “The Kiss” NFTs.
      </Typography>
    </Box>
  );
};
