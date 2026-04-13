import { Typography, Box } from "@mui/material";
import { makeStyles } from "@mui/styles";
import PropTypes from "prop-types";
import { FONT_WEIGHT } from "../../../theme";

const useStyles = makeStyles((theme) => ({
  wrapper: {
    textAlign: "left",
    position: "relative",
    paddingBottom: theme.spacing(5),
    paddingLeft: theme.spacing(6.5),

    "& a": {
      color: theme.palette.secondary.main,
    },

    "&:before": {
      content: '""',
      width: 20,
      backgroundColor: theme.palette.common.black,
      height: 20,
      border: `3px solid ${theme.palette.secondary.main}`,
      boxSizing: "border-box",
      display: "inline-block",
      verticalAlign: "middle",
      marginRight: theme.spacing(2),
      position: "absolute",
      left: 0,
      top: 9,
      marginTop: -4,
      borderRadius: "100%",
    },
    "&:after": {
      content: '""',
      position: "absolute",
      width: "100%",
      height: "100%",
      zIndex: -1,
      left: 9,
      top: 27,
      borderLeft: `2px solid rgba(255,255,255,.2)`,
    },
  },
}));

export const TimelineItem = ({ label, children }) => {
  const classes = useStyles();

  return (
    <div className={classes.wrapper}>
      <Typography
        variant="h6"
        display="inline-block"
        mb={2}
        color="common.white"
        sx={{ fontWeight: FONT_WEIGHT.REGULAR, fontSize: 22 }}
      >
        {label}
      </Typography>
      <br />
      <Box>{children}</Box>
    </div>
  );
};

TimelineItem.propTypes = {
  label: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
};

TimelineItem.defaultProps = {
  label: "",
  children: "",
};
