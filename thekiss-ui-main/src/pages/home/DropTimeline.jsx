import { Grid, LinearProgress, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { Fragment } from "react";
import { OrdinalTH } from "../../components/ordinal-th";
import { useIsMobile } from "../../hooks/is-mobile.hook";
import { Checkpoints } from "../../config/checkpoints";
import { useServerNow } from "../../services/api/time.service";

const useStyles = makeStyles((theme) => ({
  dot: {
    width: 20,
    height: 20,
    borderRadius: "50%",
    position: "relative",
    display: "inline-block",
    verticalAlign: "middle",
    border: "2px solid white",
    "&[active]": {
      border: "2px solid transparent",
      backgroundColor: theme.palette.secondary.main,
    },
  },
  topLabel: {
    position: "absolute",
    top: -40,
    left: 11,
    transform: "translate(-50%, 0)",
  },
  bottomLabel: {
    position: "absolute",
    bottom: -40,
    left: 11,
    transform: "translate(-50%, 0)",
  },
}));

const SEGMENT_WIDTH = 300;

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const DropTimeline = () => {
  const classes = useStyles();
  const isMobile = useIsMobile();
  const progressWidth = isMobile ? 120 : SEGMENT_WIDTH;
  const { serverNow } = useServerNow();
  const now = serverNow ? serverNow * 1e3 : Date.now();

  function dateProgressPercentage(ts1, ts2) {
    const diff = ts2 - ts1;
    if (diff < 0) {
      return 0;
    }
    if (now > ts2) {
      return 100;
    }
    const current = now - ts1;
    return Math.floor((current / diff) * 100);
  }

  return (
    <Grid container justifyContent="center" my={10} alignItems="center">
      {Checkpoints.map((cp, i) => (
        <Fragment key={cp.label}>
          <Grid item>
            <div
              className={classes.dot}
              // eslint-disable-next-line react/no-unknown-property
              active={now > cp.date.getTime() ? "true" : null}
            >
              <div className={classes.topLabel}>
                <Typography variant="body1" sx={{ fontWeight: 400 }}>
                  {cp.label}
                </Typography>
              </div>
              <div className={classes.bottomLabel}>
                <Typography
                  variant="body1"
                  color={now > cp.date.getTime() ? "secondary" : undefined}
                  sx={{ whiteSpace: "nowrap" }}
                >
                  {cp.hasFrom && (
                    <span style={{ fontSize: "16px", marginRight: "8px" }}>
                      From
                    </span>
                  )}
                  {cp.date.getDate()}
                  <OrdinalTH
                    number={cp.date.getDate()}
                    color={now > cp.date.getTime() ? "secondary" : undefined}
                  />{" "}
                  of {monthNames[cp.date.getMonth()]}
                </Typography>
              </div>
            </div>
          </Grid>
          {i !== Checkpoints.length - 1 && (
            <Grid item sx={{ width: progressWidth, overflow: "hidden", py: 1 }}>
              <LinearProgress
                value={dateProgressPercentage(
                  cp.date.getTime(),
                  Checkpoints[i + 1].date.getTime()
                )}
                variant="determinate"
              />
            </Grid>
          )}
        </Fragment>
      ))}
      {/* <Grid item>
        <div className={classes.dot} active="true">
          <div className={classes.topLabel}>
            <Typography variant="body1" sx={{ fontWeight: 400 }}>
              Waitlist
            </Typography>
          </div>
          <div className={classes.bottomLabel}>
            <Typography
              variant="body1"
              color="secondary"
              sx={{ whiteSpace: "nowrap" }}
            >
              20
              <OrdinalTH color="secondary" /> of Jan
            </Typography>
          </div>
        </div>
      </Grid>
      <Grid item sx={{ width: progressWidth, overflow: "hidden", py: 1 }}>
        <LinearProgress value={40} variant="determinate" />
      </Grid>
      <Grid item>
        <div className={classes.dot}>
          <div className={classes.topLabel}>
            <Typography variant="body1" sx={{ fontWeight: 400 }}>
              Minting
            </Typography>
          </div>
          <div className={classes.bottomLabel}>
            <Typography variant="body1" sx={{ whiteSpace: "nowrap" }}>
              1
              <OrdinalTH /> of Feb
            </Typography>
          </div>
        </div>
      </Grid>
      <Grid item sx={{ width: progressWidth, overflow: "hidden", py: 1 }}>
        <LinearProgress value={0} variant="determinate" />
      </Grid>
      <Grid item>
        <div className={classes.dot}>
          <div className={classes.topLabel}>
            <Typography variant="body1" sx={{ fontWeight: 400 }}>
              Drop
            </Typography>
          </div>
          <div className={classes.bottomLabel}>
            <Typography variant="body1" sx={{ whiteSpace: "nowrap" }}>
              14
              <OrdinalTH /> of Feb
            </Typography>
          </div>
        </div>
      </Grid> */}
    </Grid>
  );
};
