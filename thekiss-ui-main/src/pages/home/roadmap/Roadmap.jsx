import { useState } from "react";
import { Box, Grid, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { TimelineItem } from "./TimelineItem";
import { COCOLIGHT, FONT_WEIGHT } from "../../../theme";
import {
  marketingTimeline,
  eventsAndConferencesTimeline,
  commingSoonTimeline,
  perksTimeline,
} from "./constants";

const useStyles = makeStyles((theme) => ({
  tabButton: {
    color: theme.palette.common.white,
    backgroundColor: "transparent",
    border: "none",
    outline: "none",
    fontSize: 24,
    fontFamily: COCOLIGHT,
    paddingLeft: theme.spacing(4),
    paddingRight: theme.spacing(4),
    cursor: "pointer",

    "&.active": {
      color: theme.palette.secondary.main,
      borderBottom: `4px solid ${theme.palette.secondary.main}`,
      paddingBottom: theme.spacing(1),
      marginBottom: theme.spacing(-2),
    },
  },
}));

export const Roadmap = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const classes = useStyles();

  const createTabHandler = (tabId) => () => {
    setSelectedTab(tabId);
  };

  return (
    <>
      <Typography variant="h4" mb={5}>
        Roadmap
      </Typography>
      <Grid
        container
        justifyContent="space-around"
        sx={{
          maxWidth: 950,
          margin: (theme) => `${theme.spacing(5)} auto ${theme.spacing(15)}`,
          borderBottom: "2px solid rgba(255,255,255,0.2)",
          pb: 1,
        }}
      >
        <Grid item>
          <button
            type="button"
            onClick={createTabHandler(0)}
            className={`${classes.tabButton}${
              selectedTab === 0 ? " active" : ""
            }`}
          >
            Utilities
          </button>
        </Grid>
        <Grid item>
          <button
            type="button"
            onClick={createTabHandler(1)}
            className={`${classes.tabButton}${
              selectedTab === 1 ? " active" : ""
            }`}
          >
            Events &amp; Conferences
          </button>
        </Grid>
        <Grid item>
          <button
            type="button"
            onClick={createTabHandler(2)}
            className={`${classes.tabButton}${
              selectedTab === 2 ? " active" : ""
            }`}
          >
            Marketing
          </button>
        </Grid>
        <Grid item>
          <button
            type="button"
            onClick={createTabHandler(3)}
            className={`${classes.tabButton}${
              selectedTab === 3 ? " active" : ""
            }`}
          >
            News
          </button>
        </Grid>
      </Grid>
      <Box
        sx={{
          maxWidth: 700,
          margin: (theme) => `${theme.spacing(8)} auto 0}`,
        }}
      >
        {
          {
            0: (
              <>
                {perksTimeline.map((item) => (
                  <TimelineItem key={item.label} label={item.label}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: FONT_WEIGHT.LIGHT,
                        fontSize: 17,
                      }}
                    >
                      {item.text}
                    </Typography>
                  </TimelineItem>
                ))}
              </>
            ),
            1: (
              <>
                {eventsAndConferencesTimeline.reverse().map((item) => (
                  <TimelineItem key={item.label} label={item.label}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: FONT_WEIGHT.LIGHT,
                        fontSize: 17,
                      }}
                    >
                      {item.text}
                    </Typography>
                  </TimelineItem>
                ))}
              </>
            ),
            2: (
              <>
                {marketingTimeline.map((item) => (
                  <TimelineItem key={item.label} label={item.label}>
                    <Typography variant="body2">{item.text}</Typography>
                  </TimelineItem>
                ))}
              </>
            ),
            3: (
              <>
                {commingSoonTimeline.map((item) => (
                  <TimelineItem key={item.label} label={item.label}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: FONT_WEIGHT.LIGHT,
                        fontSize: 17,
                      }}
                    >
                      {item.text}
                    </Typography>
                  </TimelineItem>
                ))}
              </>
            ),
          }[selectedTab]
        }
      </Box>
    </>
  );
};
