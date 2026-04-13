import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  SvgIcon,
  Typography,
} from "@mui/material";
import { makeStyles } from "@mui/styles";
import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { DetailsIcon, PuzzleIcon } from "../../../assets/icons";
import { useTokenInfo } from "../../../services/api/token.service";
import { FONT_WEIGHT } from "../../../theme";
import { TOKEN_FORM } from "../constants";

const useStyles = makeStyles((theme) => ({
  tokenInfo: {
    "& a": {
      color: theme.palette.secondary.main,
    },
  },
}));

export const TokenInfo = ({ ord, goToForm }) => {
  const navigate = useNavigate();
  const { tokenInfo, isLoading } = useTokenInfo(ord);
  const classes = useStyles();

  if (!ord) {
    navigate("/", { replace: false });
  }
  if (isLoading || !tokenInfo) {
    return <CircularProgress color="white" />;
  }

  return (
    <Box px={5} className={classes.tokenInfo}>
      <Typography variant="h4" sx={{ mb: 10, fontWeight: FONT_WEIGHT.LIGHT }}>
        Attributes
      </Typography>
      {[
        ["Token Number", tokenInfo?.tokenURIData.attributes[0].value],
        ["Token ID", tokenInfo.tokenId],
        [
          "Coordinates",
          `${tokenInfo.tokenURIData.attributes[1].trait_type}${tokenInfo?.tokenURIData.attributes[1].value}, ${tokenInfo?.tokenURIData.attributes[2].trait_type}${tokenInfo?.tokenURIData.attributes[2].value}`,
        ],
        [
          "Owner address",
          <a
            href={`https://${
              window.network === "rinkeby" ? "rinkeby." : ""
            }etherscan.io/address/${tokenInfo.owner}`}
            rel="noreferrer"
            target="_blank"
          >
            {tokenInfo.owner.slice(0, 8)}...
          </a>,
        ],
        ["Claimed", "Feb 14 2022"],
        ["Created by", "artèQ"],
        ["Blockchain", "Ethereum"],
        [
          "Contract Address",
          <a
            href={`https://${
              window.network === "rinkeby" ? "rinkeby." : ""
            }etherscan.io/address/${window.artDropContract}`}
            rel="noreferrer"
            target="_blank"
          >
            {window.artDropContract.slice(0, 8)}...
          </a>,
        ],
        [
          "Download",
          <>
            <IconButton
              title="NFT"
              component="a"
              variant="contained"
              href={tokenInfo.tokenURIData.arteq.thekiss.token.data.nft[1].url}
              rel="noreferrer"
              target="_blank"
            >
              <SvgIcon color="secondary" component={DetailsIcon} />
            </IconButton>
            {tokenInfo.tile2 && (
              <IconButton
                title="Tile"
                component="a"
                href={tokenInfo.tile2}
                rel="noreferrer"
                target="_blank"
              >
                <SvgIcon color="secondary" component={PuzzleIcon} />
              </IconButton>
            )}
          </>,
        ],
      ].map(([title, value]) => (
        <Grid container mt={2} key={title}>
          <Grid item xs={4}>
            <Typography
              variant="body2"
              sx={{ fontSize: 17, fontWeight: FONT_WEIGHT.BOLD }}
            >
              {title}
            </Typography>
          </Grid>
          <Grid item xs={8}>
            <Typography
              variant="body2"
              sx={{ fontSize: 18, fontWeight: FONT_WEIGHT.LIGHT }}
            >
              {value}
            </Typography>
          </Grid>
        </Grid>
      ))}
      <Button
        onClick={() => goToForm(TOKEN_FORM.DEDICATE)}
        sx={{ mt: 5 }}
        variant="secondary"
      >
        Dedicate this piece
      </Button>
    </Box>
  );
};

TokenInfo.propTypes = {
  ord: PropTypes.string.isRequired,
  goToForm: PropTypes.func.isRequired,
};
