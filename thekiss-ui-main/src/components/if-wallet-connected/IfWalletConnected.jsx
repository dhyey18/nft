import { Button, Grid, SvgIcon, Typography } from "@mui/material";
import PropTypes from "prop-types";
import { useSnackbar } from "notistack";
import { useSkeptic } from "@arteq-tech/skeptic-connect";
import { MetamaskLogo, WalletConnectLogo } from "../../assets/icons";
import { IfCountdown } from "../if-countdown";
import { FONT_WEIGHT } from "../../theme";

export const IfWalletConnected = ({ light, children }) => {
  const { enqueueSnackbar } = useSnackbar();
  const {
    logout,
    initMetamask,
    wcLoginReqDue,
    isWaitingForLogin,
    initWalletConnect,
    isWalletConnected,
    isMetaMaskInstalled,
  } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success" }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: "error" }),
  });

  const variant = light ? "secondary" : "primary";

  if (wcLoginReqDue && wcLoginReqDue > Date.now()) {
    return (
      <Typography variant="body1" color="common.black">
        Please sign the message popped up{" "}
        <Typography
          color="common.black"
          variant="body1"
          sx={{ fontWeight: FONT_WEIGHT.REGULAR }}
          component="span"
        >
          in your wallet app{" "}
        </Typography>
        [<IfCountdown due={wcLoginReqDue / 1000} />]
      </Typography>
    );
  }

  if (isWalletConnected && !isWaitingForLogin) {
    return (
      children ?? (
        <Button variant={variant} onClick={logout} sx={{ whiteSpace: "pre" }}>
          Logout
        </Button>
      )
    );
  }

  return (
    <Grid container direction="column" alignItems="center">
      <Grid item>
        <Typography
          variant="caption"
          color="common.black"
          sx={{ mb: 3, display: "block" }}
        >
          You&rsquo;ll need to sign in by your wallet address:
        </Typography>
      </Grid>
      <Grid item>
        {isMetaMaskInstalled() && (
          <Button onClick={initMetamask} sx={{ whiteSpace: "pre" }}>
            <SvgIcon component={MetamaskLogo} /> Metamask
          </Button>
        )}
        <Grid item>
          <Button onClick={initWalletConnect}>
            <SvgIcon sx={{ mr: 1 }} component={WalletConnectLogo} />{" "}
            WalletConnect
          </Button>
        </Grid>
      </Grid>
    </Grid>
  );
};

IfWalletConnected.propTypes = {
  light: PropTypes.bool,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};

IfWalletConnected.defaultProps = {
  light: false,
  children: null,
};
