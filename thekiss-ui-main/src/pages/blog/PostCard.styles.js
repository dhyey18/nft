import { makeStyles } from "@mui/styles";
import { FONT_WEIGHT } from "../../theme";

export const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(2),
    backgroundColor: "#0d0d0d",
    margin: theme.spacing(5, 0),
    borderRadius: theme.shape.borderRadius,
  },
  img: {
    width: 350,
  },
  intro: {
    fontSize: 14,
    maxHeight: 100,
    overflow: "hidden",
    textOverflow: "ellipsis",
    fontWeight: FONT_WEIGHT.REGULAR,
  },
}));
