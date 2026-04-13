import { Grid, Paper, SvgIcon, Typography } from "@mui/material";
// import { Link } from "react-router-dom";
import makeStyles from "@mui/styles/makeStyles";
import { footerMenuItems } from "../../config/footer-menu";
import BelvedereLogo from "../../assets/images/belvedere-logo.svg";
import ArteqLogo from "../../assets/images/arteq-logo.svg";
import {
  DiscordIcon,
  FacebookBorderlessIcon,
  InstaBorderlessIcon,
  TwitterBorderlessIcon,
} from "../../assets/icons";

const useStyles = makeStyles((theme) => ({
  link: {
    textDecoration: "none",
  },
  socialWrapper: {
    "&.MuiPaper-root": {
      maxWidth: 800,
      backgroundColor: "#000",
      padding: theme.spacing(5),
      margin: `${theme.spacing(10)} auto ${theme.spacing(5)}`,
      boxShadow: "0 0 35px -5px rgba(255,255,255,.2)",
      borderRadius: theme.shape.borderRadius * 5,
    },
  },
}));

export const Footer = () => {
  const classes = useStyles();
  return (
    <>
      <Paper className={classes.socialWrapper}>
        <Grid
          container
          justifyContent="space-around"
          alignItems="center"
          rowSpacing={2}
        >
          <Grid item sm={12} xs={12} md={4.5}>
            <Grid container justifyContent="space-between" alignItems="center">
              <Grid item>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.belvedere.at/"
                >
                  <img src={BelvedereLogo} alt="belvedere" />
                </a>
              </Grid>
              <Grid item>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://twitter.com/belvederemuseum"
                >
                  <SvgIcon component={TwitterBorderlessIcon} color="white" />
                </a>
              </Grid>
              <Grid item>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.instagram.com/belvederemuseum/"
                >
                  <SvgIcon component={InstaBorderlessIcon} color="white" />
                </a>
              </Grid>
              <Grid item>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.facebook.com/belvederemuseum/"
                >
                  <SvgIcon component={FacebookBorderlessIcon} color="white" />
                </a>
              </Grid>
            </Grid>
          </Grid>
          <Grid item sm={12} xs={12} md={4.5}>
            <Grid
              container
              spacing={0.5}
              alignItems="center"
              justifyContent="space-between"
            >
              <Grid item>
                <a href="https://arteq.io/" target="_blank" rel="noreferrer">
                  <img src={ArteqLogo} alt="arteQ logo" />
                </a>
              </Grid>
              <Grid item>
                <a
                  href="https://twitter.com/arteQio"
                  target="_blank"
                  rel="noreferrer"
                >
                  <SvgIcon component={TwitterBorderlessIcon} color="white" />
                </a>
              </Grid>
              <Grid item>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://www.instagram.com/arteQ.io/"
                >
                  <SvgIcon component={InstaBorderlessIcon} color="white" />
                </a>
              </Grid>
              <Grid item>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="http://facebook.com/arteq.io"
                >
                  <SvgIcon component={FacebookBorderlessIcon} color="white" />
                </a>
              </Grid>
              <Grid item>
                <a
                  target="_blank"
                  rel="noreferrer"
                  href="https://discord.gg/G4Vrn6JXQZ"
                >
                  <SvgIcon component={DiscordIcon} color="white" />
                </a>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Paper>
      <Grid
        container
        rowSpacing={4}
        justifyContent="space-between"
        sx={{ maxWidth: 600, margin: "0 auto", pb: 4, px: 2, mt: 10 }}
      >
        {footerMenuItems.map(({ title, path }) => {
          if (path.indexOf("http") === -1) {
            return (
              <Grid item key={title} md="auto" sm={4} xs={6}>
                <a href={path} className={classes.link}>
                  <Typography variant="footerlink">{title}</Typography>
                </a>
              </Grid>
            );
          }

          return (
            <Grid item key={title}>
              <a
                href={path}
                rel="noreferrer"
                target="_blank"
                className={classes.link}
              >
                <Typography variant="footerlink">{title}</Typography>
              </a>
            </Grid>
          );
        })}
      </Grid>
    </>
  );
};
