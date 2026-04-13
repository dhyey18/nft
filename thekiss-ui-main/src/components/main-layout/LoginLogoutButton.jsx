import {
  Box,
  Button,
  ListItemIcon,
  ListItemText,
  MenuItem,
  MenuList,
  Popover,
  SvgIcon,
  Typography,
} from "@mui/material";
import { useRef, useState } from "react";
import PropTypes from "prop-types";
import { useSkeptic } from "@arteq-tech/skeptic-connect";
import { useSnackbar } from "notistack";
import { MetamaskLogo, WalletConnectLogo } from "../../assets/icons";
import { IfCountdown } from "../if-countdown";
import { FONT_WEIGHT } from "../../theme";
import { GTM_EVENT } from "../../config/gtm-events";

export const LoginLogoutButton = ({ dark }) => {
  const { enqueueSnackbar } = useSnackbar();
  const {
    initWalletConnect,
    initMetamask,
    wcLoginReqDue,
    logout,
    isWalletConnected,
    isMetaMaskInstalled,
  } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success" }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: "error" }),
  });

  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const wrapperRef = useRef(null);

  const variant = dark ? "primary" : "secondary";

  const onPopoverOpen = () => {
    setIsPopoverOpen(true);
    try {
      window?.dataLayer?.push({ event: GTM_EVENT.connect_wallet_clicked });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
    }
  };
  const closePopover = () => {
    setIsPopoverOpen(false);
  };

  return (
    <Box ref={wrapperRef}>
      {isWalletConnected ? (
        <Button variant={variant} onClick={logout} sx={{ whiteSpace: "pre" }}>
          Logout
        </Button>
      ) : (
        <>
          {wcLoginReqDue && wcLoginReqDue > Date.now() ? (
            <Typography
              variant="body1"
              sx={{ fontSize: 17, whiteSpace: "break-spaces" }}
              color={dark ? "common.black" : undefined}
            >
              Please sign the message popped up{" "}
              <Typography
                variant="body1"
                component="span"
                color={dark ? "common.black" : undefined}
                sx={{ fontSize: 17, fontWeight: FONT_WEIGHT.REGULAR }}
              >
                in your wallet app{" "}
              </Typography>
              [<IfCountdown due={wcLoginReqDue / 1000} />]
            </Typography>
          ) : (
            <Button
              variant={variant}
              onClick={onPopoverOpen}
              sx={{ whiteSpace: "pre" }}
            >
              {wcLoginReqDue && wcLoginReqDue > Date.now()
                ? "You have to sign the message popped up in your wallet app..."
                : "Connect Wallet"}
            </Button>
          )}
          <Popover
            open={isPopoverOpen && !wcLoginReqDue}
            anchorEl={wrapperRef.current}
            onClose={closePopover}
            sx={{ mt: 1 }}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "left",
            }}
          >
            <MenuList>
              {isMetaMaskInstalled() && (
                <MenuItem onClick={initMetamask}>
                  <ListItemIcon>
                    <SvgIcon fontSize="large" component={MetamaskLogo} />
                  </ListItemIcon>
                  <ListItemText>
                    <Typography variant="body1_5" ml={1} color="text.secondary">
                      Metamask
                    </Typography>
                  </ListItemText>
                </MenuItem>
              )}
              <MenuItem onClick={initWalletConnect}>
                <ListItemIcon>
                  <SvgIcon fontSize="large" component={WalletConnectLogo} />
                </ListItemIcon>
                <ListItemText>
                  <Typography
                    ml={1}
                    align="left"
                    variant="body1_5"
                    color="text.secondary"
                  >
                    WalletConnect
                  </Typography>
                </ListItemText>
              </MenuItem>
            </MenuList>
          </Popover>
        </>
      )}
    </Box>
  );
};

LoginLogoutButton.propTypes = {
  dark: PropTypes.bool,
};
LoginLogoutButton.defaultProps = {
  dark: false,
};
