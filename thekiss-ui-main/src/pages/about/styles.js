import { makeStyles } from "@mui/styles";

export const useStyles = makeStyles({
  root: {
    position: "relative",
    maxWidth: 1100,
    marginTop: 70,
    paddingTop: 30,
  },
  klimtSign: {
    position: "absolute",
    top: 0,
    left: "50%",
    transform: "translate(-50%, 0)",
    zIndex: -1,
    maxWidth: "95%",
  },
  imageCenter: {
    display: "block",
    margin: "0 auto",
  },
});
