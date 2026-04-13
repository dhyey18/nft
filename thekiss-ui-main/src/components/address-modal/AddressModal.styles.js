import { makeStyles } from "@mui/styles";

export const useStyles = makeStyles((theme) => ({
  addressBox: {
    boxShadow: theme.shadows[5],
    padding: theme.spacing(4),
    margin: theme.spacing(2, 0),
    position: "relative",
  },
  selectedAddress: {
    border: "2px solid black",
  },
  sidePanel: {
    position: "absolute",
    right: 10,
    top: 10,
  },
}));
