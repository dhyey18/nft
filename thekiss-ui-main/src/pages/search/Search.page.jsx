/* eslint-disable camelcase */
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  ListItemText,
  MenuItem,
  MenuList,
  SvgIcon,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { makeStyles } from "@mui/styles";
import { useEffect, useState, useRef } from "react";
import { grey } from "@mui/material/colors";
import { useDebouncedEffect } from "../../hooks/debounced-effect.hook";
import { ChevronIcon, MagnifierIcon } from "../../assets/icons";
import GustavLogoSmall from "../../assets/images/gustav-logo-small.svg";
import ArteqLogoSmall from "../../assets/images/arteq-logo-small.svg";
import BelvedereLogoSmall from "../../assets/images/belvedere-logo-small.svg";
import { COCOLIGHT, FONT_WEIGHT } from "../../theme";
import { SlidingNames } from "./SlidingNames";
import { TokenImageSkeleton } from "../../components/token-image-skeleton/TokenImageSkeleton";
import {
  usePublicDedication,
  useTokenSearch,
} from "../../services/api/dedication.service";
import {
  useMyTokens,
  useTokenInfo,
  useTokenOrdinals,
} from "../../services/api/token.service";

const useStyles = makeStyles((theme) => ({
  topImage: {
    width: "100%",
  },
  tokenRow: {
    padding: `${theme.spacing(1)} ${theme.spacing(5)}`,
    margin: `${theme.spacing(1)} 0`,
    border: `1px solid ${theme.palette.secondary.main}`,
    backgroundColor: theme.palette.common.white,
    "&.active": {
      backgroundColor: theme.palette.secondary.main,
    },
  },
  tokenRowEmpty: {
    padding: `${theme.spacing(2)} ${theme.spacing(5)}`,
    margin: `${theme.spacing(1)} 0`,
    border: `1px solid ${theme.palette.secondary.main}`,
  },
  video: {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
  },
  gustavLogo: {
    position: "absolute",
    right: 26,
    top: 63,
  },
  logos: {
    position: "absolute",
    right: 0,
    bottom: 25,
  },
  tokenImage: {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    maxWidth: "80%",
  },
  loadingIcon: {
    position: "absolute",
    right: 8,
    top: 5,
  },
  searchBox: {
    borderRadius: 99999,
    border: `1px solid ${theme.palette.secondary.main}`,
    display: "flex",
    // maxWidth: 580,
    justifyContent: "center",
    position: "relative",
  },
  magnifier: {
    position: "absolute",
    left: 20,
    top: 13,
    color: theme.palette.grey[400],
  },
  searchInput: {
    border: "none",
    outline: "none",
    width: "100%",
    textAlign: "center",
    fontFamily: COCOLIGHT,
    fontWeight: FONT_WEIGHT.LIGHT,
    fontSize: 24,
    backgroundColor: "transparent",
    lineHeight: "2em",
    "&::placeholder": {
      color: theme.palette.grey[400],
    },
  },
}));

const RESET_TIMEOUT = 1 * 60 * 1000;

export const SearchPage = () => {
  const classes = useStyles();
  const [query, setQuery] = useState("");
  const [tokenImageLoaded, setTokenImageLoaded] = useState(true);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedToken, setSelectedToken] = useState();
  const [ownerName, setOwnerName] = useState("");
  useDebouncedEffect(() => setDebouncedQuery(query), [query], 500);
  const { tokenSearch, isLoading: tokenSearchIsLoading } =
    useTokenSearch(debouncedQuery);
  const [selectedAddress, setSelectedAddress] = useState();
  const { myTokens: addressTokens, isLoading: tokenDetailIsLoading } =
    useMyTokens(selectedAddress, { enabled: Boolean(selectedAddress) });
  const { tokenOrdinals } = useTokenOrdinals(
    addressTokens?.map((t) => t.token_id),
    {
      enabled: Boolean(addressTokens?.length),
    }
  );
  const { publicDedication } = usePublicDedication(
    tokenOrdinals?.[selectedToken?.index]
  );
  const { tokenInfo } = useTokenInfo(tokenOrdinals?.[selectedToken?.index], {
    enabled: Boolean(selectedToken),
  });
  const resetTimerRef = useRef(null);
  const navigate = useNavigate();
  const redirectToSearchIntro = () => {
    navigate("/search-intro");
  };
  const resetTimer = () => {
    clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(redirectToSearchIntro, RESET_TIMEOUT);
  };
  useEffect(() => {
    resetTimer();
    return () => {
      clearTimeout(resetTimerRef.current);
    };
  }, []);
  // const fakeAddress = (~~(Math.random() * 3)) %2 ===0 ? "0xbd33b53b6394d72145250900d3c64518679591d8" : "0xae1566d1bb657f8b64153537c8e1e446bb06a80e";
  const createTokenClickHandler =
    ({ address, title, first_name, middle_name, last_name }) =>
    () => {
      setSelectedToken();
      setSelectedAddress(address);
      resetTimer();
      setOwnerName(
        [title, first_name, middle_name, last_name].filter(Boolean).join(" ")
      );
    };

  useEffect(() => {
    let chatBtn = document.getElementById("freshworks-container");
    let observer;
    if (chatBtn) {
      chatBtn.style.display = "none";
      return () => {};
    }
    const callback = (mutationsList) => {
      mutationsList.forEach((mutation) => {
        if (
          mutation.type === "childList" &&
          mutation?.target?.id === "live-chat-widget"
        ) {
          chatBtn = mutation.target;
          chatBtn.style.display = "none";
        }
      });
    };
    try {
      observer = new MutationObserver(callback);
      observer.observe(document.body, {
        attributes: false,
        childList: true,
        subtree: true,
      });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
    }
    return () => {
      if (chatBtn && chatBtn?.style) {
        chatBtn.style.display = "";
      }
      observer?.disconnect();
    };
  }, []);
  useEffect(() => {
    setTimeout(() => {
      const cfRoot = window.document.body.querySelector(".cookiefirst-root");
      const cfTag = window.document.body.querySelector(
        "[data-cookiefirst-key]"
      );

      cfTag.remove();
      cfRoot.remove();
    }, 1000);
  }, []);

  return (
    <Grid
      container
      sx={{
        backgroundColor: (theme) => theme.palette.common.white,
        height: "100vh",
      }}
    >
      <Grid item md={6}>
        <Box
          sx={{
            position: "relative",
            height: "100vh",
            width: "100%",
            overflow: "hidden",
          }}
        >
          <video
            loop
            muted
            autoPlay
            playsInline
            src={
              selectedToken && selectedAddress
                ? "/assets/search@blured.mp4"
                : "/assets/search.mp4"
            }
            className={classes.video}
          />
          {!(selectedToken && selectedAddress) && (
            <img
              src={GustavLogoSmall}
              className={classes.gustavLogo}
              alt="Gustav Klimt"
            />
          )}
          {tokenInfo && (
            <img
              src={tokenInfo?.tokenURIData?.image}
              className={classes.tokenImage}
              onLoad={() => setTokenImageLoaded(true)}
              alt={`The Kiss nft #${tokenInfo.token_id}`}
            />
          )}
          {!tokenImageLoaded && selectedToken && selectedAddress && (
            <TokenImageSkeleton className={classes.tokenImage} />
          )}
        </Box>
      </Grid>
      <Grid
        item
        md={6}
        align="center"
        sx={{ px: 2, maxHeight: "100vh", overflow: "auto" }}
      >
        {addressTokens && (
          <Box mt={3}>
            <Button
              variant="wire-secondary"
              onClick={() => setSelectedAddress("")}
            >
              Home
            </Button>
            <Button
              sx={{ ml: 2, pl: 3 }}
              startIcon={
                <SvgIcon
                  component={ChevronIcon}
                  sx={{ transform: "rotate(90deg)" }}
                />
              }
              variant="wire-primary"
              onClick={() => setSelectedAddress("")}
            >
              back
            </Button>
          </Box>
        )}
        <Typography
          variant="h3"
          mb={5}
          color="secondary.main"
          align="center"
          mt={5}
          sx={{ fontSize: 82, fontWeight: FONT_WEIGHT.REGULAR }}
        >
          The Owners of
          <br /> &#34;The Kiss&#34; NFT
        </Typography>
        {addressTokens ? (
          <>
            {addressTokens?.map((token, i) => (
              <Box
                key={token.token_id}
                sx={{ maxWidth: 565 }}
                className={`${classes.tokenRow}${
                  selectedToken?.token_id === token?.token_id ? " active" : ""
                }`}
              >
                <Grid
                  container
                  key={token.token_uri}
                  spacing={8}
                  alignItems="center"
                >
                  <Grid item>
                    <Typography
                      variant="body1"
                      sx={{
                        fontFamily: COCOLIGHT,
                        fontWeight: FONT_WEIGHT.BOLD,
                        fontSize: 17,
                      }}
                      color="common.black"
                    >
                      {i + 1}.
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography
                      variant="body1"
                      sx={{
                        fontFamily: COCOLIGHT,
                        fontWeight: FONT_WEIGHT.BOLD,
                        fontSize: 17,
                      }}
                      color="common.black"
                    >
                      {tokenOrdinals?.[i]
                        ? `#${tokenOrdinals?.[i]}`
                        : token.metadata.attributes[0].value}
                    </Typography>
                  </Grid>
                  <Grid item sx={{ marginLeft: "auto" }}>
                    <Button
                      variant="standard"
                      sx={{
                        fontWeight: FONT_WEIGHT.BOLD,
                        fontSize: 15,
                        color: (theme) =>
                          selectedToken?.token_id === token?.token_id
                            ? theme.palette.common.white
                            : theme.palette.common.black,
                      }}
                      disabled={selectedToken?.token_id === token?.token_id}
                      onClick={() => {
                        resetTimer();
                        // eslint-disable-next-line no-param-reassign
                        token.index = i;
                        setTokenImageLoaded(false);
                        setSelectedToken(token);
                      }}
                    >
                      view
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            ))}
            {Boolean(tokenInfo) && (
              <Box sx={{ textAlign: "left", mt: 8, maxWidth: 645 }}>
                {[
                  ["Owner", ownerName],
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
                ].map(([title, value]) => (
                  <Grid container mt={2} key={title}>
                    <Grid item xs={4}>
                      <Typography
                        variant="body2"
                        color="common.black"
                        sx={{ fontSize: 17, fontWeight: FONT_WEIGHT.BOLD }}
                      >
                        {title}
                      </Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <Typography
                        variant="body2"
                        color="common.black"
                        sx={{ fontSize: 18, fontWeight: FONT_WEIGHT.LIGHT }}
                      >
                        {value}
                      </Typography>
                    </Grid>
                  </Grid>
                ))}
              </Box>
            )}
            {Boolean(publicDedication) && (
              <Box sx={{ textAlign: "left", mb: 10, mt: 4, maxWidth: 645 }}>
                <Typography
                  variant="body1"
                  mb={3}
                  color="secondary"
                  sx={{
                    maxWidth: 600,
                    borderBottom: (theme) =>
                      `1px solid ${theme.palette.secondary.main}`,
                  }}
                >
                  Dedication
                </Typography>
                <Typography
                  variant="body1"
                  color="common.black"
                  display="inline"
                  sx={{ fontSize: 14 }}
                >
                  To:{" "}
                </Typography>
                <Typography variant="caption">{publicDedication.to}</Typography>
                <br />
                <Typography
                  variant="body1"
                  color="common.black"
                  display="inline"
                  sx={{ fontSize: 14 }}
                >
                  From:{" "}
                </Typography>
                <Typography variant="caption">
                  {publicDedication.from}
                </Typography>
                <Typography
                  variant="body1"
                  mt={3}
                  sx={{ fontSize: 18, fontWeight: FONT_WEIGHT.LIGHT }}
                  color="common.black"
                >
                  {publicDedication.message}
                </Typography>
              </Box>
            )}
          </>
        ) : (
          <>
            {Boolean(query) || <SlidingNames />}
            <Box sx={{ maxWidth: 645 }}>
              <Typography
                variant="body1"
                color="common.black"
                align="center"
                mt={5}
                mb={5}
                sx={{ fontSize: 25, fontWeight: FONT_WEIGHT.LIGHT }}
              >
                If you have made your Token information / Dedication Public, on{" "}
                <span style={{ textDecoration: "underline" }}>
                  www.thekiss.art
                </span>
                , you may view it here
              </Typography>
              <div className={classes.searchBox}>
                <SvgIcon
                  className={classes.magnifier}
                  component={MagnifierIcon}
                />
                <input
                  type="text"
                  value={query}
                  onChange={({ currentTarget: { value } }) => {
                    resetTimer();
                    setQuery(value);
                  }}
                  className={classes.searchInput}
                  placeholder="Search your name"
                />
                <div className={classes.loadingIcon}>
                  {(tokenSearchIsLoading || tokenDetailIsLoading) && (
                    <CircularProgress sx={{ color: grey[400] }} />
                  )}
                </div>
              </div>
              <MenuList mt={5} sx={{ maxWidth: 600 }}>
                {tokenSearch?.map(
                  ({ first_name, middle_name, title, last_name, address }) => (
                    <MenuItem
                      onClick={createTokenClickHandler({
                        address,
                        title,
                        first_name,
                        middle_name,
                        last_name,
                      })}
                    >
                      <ListItemText>
                        <Typography variant="body1" color="common.black">
                          {title} {first_name} {middle_name} {last_name}
                        </Typography>
                      </ListItemText>
                    </MenuItem>
                  )
                )}
              </MenuList>
            </Box>
          </>
        )}
      </Grid>
      <Box className={classes.logos}>
        <img src={BelvedereLogoSmall} alt="Belvedere Logo" />
        <br />
        <img src={ArteqLogoSmall} alt="Arteq Logo" />
      </Box>
    </Grid>
  );
};
