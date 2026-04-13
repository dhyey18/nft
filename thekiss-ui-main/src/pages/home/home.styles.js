import makeStyles from "@mui/styles/makeStyles";

export const useStyles = makeStyles({
  video: {
    minWidth: "100vw",
    minHeight: "100vh",
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: 0,
  },
  threeDPieceVideo: {
    // maxWidth: 1200,
    // width: "100%",
    maxWidth: "100%",
    width: 600,
    height: 600,
    backgroundImage: "url(/assets/own-a-unique.png)",
    backgroundRepeat: "no-repeat",
    backgroundSize: "100%",
    backgroundPosition: "center center",

    "only screen and (min-device-pixel-ratio: 2)": {
      backgroundImage: "url(/assets/own-a-unique@2x.png)",
    },
  },
  shade: {
    display: "block",
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    width: "100vw",
    height: "100vh",
    background:
      "linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 66%, rgba(0,0,0,0) 100%)",
    zIndex: 0,
  },
  firstFoldContents: {
    position: "absolute",
    // bottom: 280,
    bottom: "30vh",
    left: 0,
    width: "100%",
    // transform: "translate(-50%, 0)",
    zIndex: 1,
    display: "inline-flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    maxWidth: "100vw",
    padding: "0 10px",
  },
});
