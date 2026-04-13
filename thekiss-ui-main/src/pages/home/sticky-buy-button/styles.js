import { makeStyles } from "@mui/styles";
import { COCOLIGHT, FONT_WEIGHT } from "../../../theme";

const borderRadius = (theme) =>
  `${theme.shape.borderRadius * 1.5}px 0 0 ${theme.shape.borderRadius * 1.5}px`;

export const useStyles = makeStyles((theme) => ({
  root: {
    right: 0,
    top: "20vh",
    zIndex: 250,
    position: "fixed",
    boxShadow: theme.shadows[10],
    borderRadius: borderRadius(theme),
    backgroundColor: theme.palette.secondary.main,
  },
  mainButton: {
    width: 167,
    height: 50,
    overflow: "hidden",
  },
  button: {
    fontSize: 16,
    border: "none",
    cursor: "pointer",
    lineHeight: "50px",
    fontFamily: COCOLIGHT,
    textDecoration: "none",
    padding: "0 40px 0 20px",
    fontWeight: FONT_WEIGHT.BOLD,
    backgroundColor: "transparent",
    color: theme.palette.text.primary,
    borderRadius: borderRadius(theme),
    transition: ".3s width ease-in-out",

    "&.minimized": {
      width: 0,
      padding: 0,
    },
  },
  minimize: {
    top: 0,
    right: 0,
    padding: "0 10px",
    position: "absolute",
    boxShadow: theme.shadows[5],
    borderRadius: borderRadius(theme),
    backgroundColor: theme.palette.secondary.light,
  },
}));
