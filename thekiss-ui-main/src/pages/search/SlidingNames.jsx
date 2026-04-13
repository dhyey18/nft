import { Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";

const randomNames =
  "Simon Rollins  Braedan Garrett  Iyana Jefferson  Alexia Mayer  Katrina Dorsey  Emily Yoder  Ruth Hayes  Alijah Mccarthy  Akira Soto  Alan Pierce  Lilyana Bean  Sadie Kirby  Teagan Floyd  Jamir Fields  Jaiden Blanchard  Saniyah Shelton  Rylee Duke  Kieran Clarkson  Alyce Cochran  Muhammad Beattie  Mohammed Mcmahon  Ziva Craig  Romy Weston  Jessica Marquez  Joely Redman  Alfie Akhtar  Huzaifa Clay  Trey Acevedo Tanner Kane  Ioan Farrington  Sophia-Rose Ventura  Manpreet Parra  Phillipa Howe  Curtis Clements  Mallory Pitts  Tracey Sheldon  Antoine Aguilar  Lilly-Mai Johns  Willem Navarro  April Santiago  Elliott Edwards  Nicolle Mair  Franklin Mccoy  Saffron Clarke  Kye Mcgee  Katlyn Dickens  Huzaifah Aguirre  Jayden-Lee Sellers  Katelin Thorpe  Macauly Jimenez  Paloma Arellano  Sidrah Schwartz  Rome Evans  Keanu Sadler  Pia Macdonald  Mariyam Vickers  Gabija Molloy  Nela Mackie  Jonah Gibson  Bayley Pemberton  Ben Merrill";

const useStyles = makeStyles({
  tickerWrapperH: {
    display: "flex",
    position: "relative",
    overflow: "hidden",
    "& .heading": {
      backgroundColor: "#1c6547",
      color: "#fff",
      padding: "5px 10px",
      flex: "0 0 auto",
      zIndex: "1000",
      "&:after": {
        content: "",
        position: "absolute",
        top: "0",
      },
    },
  },
  newsTickerH: {
    display: "flex",
    margin: 0,
    padding: "0",
    paddingLeft: "90%",
    zIndex: "999",

    animationIterationCount: "infinite",
    animationTimingFunction: "linear",
    animationName: "tic-h",
    animationDuration: "60s",
    animationDelay: "-30s",
    "&.second": {
      animationDelay: "-30s",
      animationDirection: "reverse",
    },
    "&.third": {
      animationDelay: "-30s",
      animationDuration: "70s",
    },
    "& li": {
      display: "flex",
      width: "100%",
      alignItems: "center",
      whiteSpace: "nowrap",
      paddingLeft: "20px",
      "& a": {
        color: "#212529",
        fontWeight: "bold",
      },
    },
  },
});
export const SlidingNames = () => {
  const classes = useStyles();

  return (
    <>
      <div className={classes.tickerWrapperH}>
        <ul className={classes.newsTickerH}>
          <li>
            <Typography
              variant="footerlink"
              sx={{ color: (theme) => theme.palette.grey[500], lineHeight: 3 }}
              component="pre"
              color="common.black"
            >
              {randomNames.split("  ").slice(0, 20).join("  ")}
            </Typography>
          </li>
        </ul>
      </div>
      <div className={classes.tickerWrapperH}>
        <ul className={`${classes.newsTickerH} second`}>
          <li>
            <Typography
              variant="footerlink"
              sx={{ color: (theme) => theme.palette.grey[500], lineHeight: 2 }}
              component="pre"
              color="common.black"
            >
              {randomNames.split("  ").slice(20, 40).join("  ")}
            </Typography>
          </li>
        </ul>
      </div>
      <div className={classes.tickerWrapperH}>
        <ul className={`${classes.newsTickerH} third`}>
          <li>
            <Typography
              variant="footerlink"
              sx={{ color: (theme) => theme.palette.grey[500], lineHeight: 3 }}
              component="pre"
              color="common.black"
            >
              {randomNames.split("  ").slice(40, 60).join("  ")}
            </Typography>
          </li>
        </ul>
      </div>
    </>
  );
};
