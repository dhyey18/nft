import { Button, Grid, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import GustavKlimat from "../../assets/images/gustav-klimat-gold.svg";
import { FONT_WEIGHT } from "../../theme";

const useStyles = makeStyles((theme) => ({
  wrapper: {
    backgroundColor: theme.palette.common.white,
    width: "calc(100vw - 5px)",
    minHeight: "100vh",
    position: "relative",
  },
  root: {
    minWidth: 800,
    width: "calc(100% - 410px)",
    maxWidth: 1550,
    margin: "0 auto",
    zIndex: 10,
    position: "relative",
    [theme.breakpoints.down("lg")]: {
      minWidth: "100%",
    },
  },
  img: {
    border: `20px solid ${theme.palette.secondary.main}`,
    borderTop: "none",
    boxSizing: "border-box",
    width: "100%",
  },
  gustavLogo: {
    position: "absolute",
    left: 70,
    top: 10,
    [theme.breakpoints.down("lg")]: {
      display: "none",
    },
  },
}));

export const SearchIntro = () => {
  const classes = useStyles();
  const videoRef = useRef(null);
  useEffect(() => {
    function playVideo() {
      videoRef.current?.play();
    }
    document.body.addEventListener("click", playVideo);
    return () => document.body.removeEventListener("click", playVideo);
  }, [videoRef.current]);
  useEffect(() => {
    setTimeout(() => {
      const cfRoot = window.document.body.querySelector(".cookiefirst-root");
      const cfTag = window.document.body.querySelector(
        "[data-cookiefirst-key]"
      );

      cfTag?.remove();
      cfRoot?.remove();
    }, 1000);
  }, []);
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

  return (
    <div className={classes.wrapper}>
      <div className={classes.root}>
        {/* <img
          className={classes.img}
          src="/assets/search-intro.jpg"
          srcSet="/assets/search-intro@2x.jpg 2x"
        /> */}
        {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
        <video
          loop
          autoPlay
          ref={videoRef}
          className={classes.img}
          // src="https://thekiss-assets.s3.eu-central-1.amazonaws.com/search-intro.mp4"
          src="/assets/videos/search-intro-video.mp4"
          poster="/assets/search-intro.jpg"
        />
      </div>
      <div className={classes.root}>
        <Grid
          container
          spacing={3}
          mt={5}
          justifyContent={{ lg: "space-between", md: "flex-start" }}
          alignItems="center"
          px={{ lg: 0, md: 2, sm: 2, xs: 2 }}
        >
          <Grid item lg="auto">
            <img
              alt="thekis qr code"
              src="/assets/thekiss-qr.png"
              srcSet="/assets/thekiss-qr@2x.png 2x"
            />
          </Grid>
          <Grid item lg="auto">
            <Typography
              variant="h4"
              sx={{ fontWeight: FONT_WEIGHT.BOLD }}
              color="common.black"
            >
              GET YOUR KISS NFT NOW
            </Typography>
            <Typography
              variant="caption2"
              color="secondary"
              sx={{ letterSpacing: { md: 18, sm: 0 } }}
            >
              www.thekiss.art
            </Typography>
          </Grid>
          <Grid item xs="auto">
            <Button variant="gold" component={Link} to="/search">
              Show Owners & Dedications
            </Button>
            <br />
            <Button
              component="a"
              sx={{ mt: 2 }}
              target="_self"
              rel="noreferrer"
              variant="wire-secondary"
              href="https://pixel.arteq.io/collections/1"
            >
              Show Pixel Map
            </Button>
          </Grid>
        </Grid>
      </div>
      <img
        className={classes.gustavLogo}
        src={GustavKlimat}
        alt="gustav klimt"
      />
    </div>
  );
};
