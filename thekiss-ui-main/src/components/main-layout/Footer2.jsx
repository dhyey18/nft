import { Button, Grid, SvgIcon, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { useStyles } from "./footer.styles";
import gustavKlimt from "../../assets/images/gustav-klimat.svg";
import { footerMenuItems2, footerSocials } from "../../config/footer-menu";
import belvedereLogo from "../../assets/images/belvedere-logo.svg";
import { StickyBuyButton } from "../../pages/home/sticky-buy-button";
import { FONT_WEIGHT } from "../../theme";

export const Footer2 = () => {
  const classes = useStyles();
  return (
    <>
      <StickyBuyButton />
      <div className={classes.wrapper}>
        <Grid container className={classes.root}>
          <Grid item md={6}>
            <Typography variant="body3" sx={{ letterSpacing: 3 }}>
              <img
                src={gustavKlimt}
                className={classes.gustavKlimt}
                alt="gustav klimt signature"
              />
              THE KISS NFT
            </Typography>
            <br />
            <br />
            <br />
            <Button
              component="a"
              target="_blank"
              rel="noreferrer"
              variant="primary"
              sx={{ lineHeight: 2.2, px: 7 }}
              href="https://opensea.io/collection/belvedere-arteq-the-kiss-by-gustav-klimt"
            >
              Buy now
            </Button>
          </Grid>
          <Grid item md={6}>
            <Grid container>
              {footerMenuItems2.map((item) => (
                <Grid key={item.groupName} item sm={3}>
                  <Typography
                    variant="gold_bold_18"
                    sx={{
                      mb: 1,
                      display: "block",
                      fontSize: 14,
                    }}
                  >
                    {item.groupName}
                  </Typography>
                  {item.children.map((child) =>
                    child.domesticLink ? (
                      <Link
                        key={child.to + child.title}
                        to={child.to}
                        className={classes.link}
                      >
                        {child.title}
                      </Link>
                    ) : (
                      <a
                        key={child.href + child.title}
                        href={child.url || child.to}
                        className={classes.link}
                        rel="noreferrer"
                        target={child.to ? "_self" : child.target ?? "_blank"}
                      >
                        {child.title}
                      </a>
                    )
                  )}
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </div>
      <div className={classes.bottomStripe}>
        <a href="https://www.belvedere.at/" rel="noreferrer" target="_blank">
          <img src={belvedereLogo} alt="belvedere museum" />
        </a>
        &nbsp;&nbsp;
        {footerSocials.map((social) => (
          <a
            target="_blank"
            rel="noreferrer"
            key={social.url}
            href={social.url}
            title={social.label}
            aria-label={social.label}
            className={classes.socialLink}
          >
            <SvgIcon component={social.icon} />
          </a>
        ))}
        <Button
          variant="primary"
          component="a"
          sx={{
            lineHeight: 2.5,
            padding: (theme) => theme.spacing(0, 2),
            fontSize: 11,
            ml: 3,
            fontWeight: FONT_WEIGHT.BOLD,
          }}
          href="https://thekissnft.medium.com/"
          rel="noreferrer"
          target="_blank"
        >
          Subscribe to News Blog
        </Button>
      </div>
    </>
  );
};
