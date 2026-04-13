import { Grid, Typography } from "@mui/material";
import makeStyles from "@mui/styles/makeStyles";
import { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { getTimeDistance } from "../../../utils/datetime";

const useStyles = makeStyles({
  digits: {
    minWidth: 50,
    display: "inline-blocK",
  },
});

export const CountDown = ({ due }) => {
  const [diff, setDiff] = useState(due - Date.now() / 1e3);
  const classes = useStyles();
  useEffect(() => {
    const intervalID = setInterval(() => {
      setDiff((was) => {
        if (was < 0) {
          clearTimeout(intervalID);
        }
        return was - 1;
      });
    }, 1e3);
    return () => clearInterval(intervalID);
  }, [setDiff]);

  if (setDiff < 0) {
    return "- - -";
  }

  const { days, hours, minutes, seconds } = getTimeDistance(diff);

  return (
    <Grid
      container
      columnSpacing={5}
      justifyContent="center"
      sx={{ color: "white" }}
    >
      <Grid item>
        <Typography variant="caption2" className={classes.digits}>
          {days}
        </Typography>
        <Typography variant="body2" component="span">
          D
        </Typography>
      </Grid>
      <Grid item>
        <Typography variant="caption2" className={classes.digits}>
          {hours}
        </Typography>
        <Typography variant="body2" component="span">
          H
        </Typography>
      </Grid>
      <Grid item>
        <Typography variant="caption2" className={classes.digits}>
          {minutes}
        </Typography>
        <Typography variant="body2" component="span">
          M
        </Typography>
      </Grid>
      <Grid item>
        <Typography variant="caption2" className={classes.digits}>
          {seconds}
        </Typography>
        <Typography variant="body2" component="span">
          S
        </Typography>
      </Grid>
    </Grid>
  );
};

CountDown.propTypes = {
  due: PropTypes.number,
};
CountDown.defaultProps = {
  due: null,
};
