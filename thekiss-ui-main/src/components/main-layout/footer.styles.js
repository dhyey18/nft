import { makeStyles } from "@mui/styles";

export const useStyles = makeStyles((theme) => ({
  wrapper: {
    backgroundColor: "#0d0d0d",
    padding: theme.spacing(7, 0),
  },
  root: {
    maxWidth: 1200,
    margin: "0 auto",
    padding: theme.spacing(1, 1),
  },
  gustavKlimt: {
    verticalAlign: "middle",
    marginRight: theme.spacing(4),
  },
  link: {
    fontSize: 14,
    lineHeight: 2,
    display: "block",
    textDecoration: "none",
    color: theme.palette.common.white,
  },
  bottomStripe: {
    maxWidth: 1050,
    display: "flex",
    margin: "0 auto",
    alignItems: "center",
    padding: theme.spacing(3, 0),
    justifyContent: "flex-end",
    color: theme.palette.common.white,
    backgroundColor: theme.palette.common.black,

    [theme.breakpoints.down("lg")]: {
      padding: theme.spacing(3, 5),
    },
  },
  socialLink: {
    textDecoration: "none",
    margin: theme.spacing(0, 2),
    color: theme.palette.common.white,
  },
}));
