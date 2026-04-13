import { makeStyles } from "@mui/styles";
import { FONT_WEIGHT } from "../../theme";

export const useStyles = makeStyles((theme) => ({
  img: {
    display: "block",
    margin: `${theme.spacing(8)} auto`,
  },
  bold: {
    "&.MuiTypography-root": {
      fontWeight: FONT_WEIGHT.BOLD,
    },
  },
  list: {
    lineHeight: 2,
    display: "block",
  },
  price: {
    "&.MuiTypography-root": {
      fontSize: 44,
      fontWeight: FONT_WEIGHT.LIGHT,
      color: theme.palette.common.black,
      display: "inline-block",
    },
  },
  priceDetails: {
    "&.MuiTypography-root": {
      fontSize: 26,
      marginLeft: theme.spacing(2),
      fontWeight: FONT_WEIGHT.LIGHT,
      color: theme.palette.common.black,
      display: "inline-block",
    },
  },
  ul: {
    paddingLeft: 0,
    "&>li": {
      listStyle: "none",
      lineHeight: "2rem",
      verticalAlign: "middle",

      "&:before": {
        content: '"•"',
        fontSize: 90,
        marginRight: theme.spacing(4),
        height: "2rem",
        display: "inline-block",
        lineHeight: "1.1rem",
        verticalAlign: "middle",
        color: theme.palette.secondary.main,
      },
    },
  },
}));
