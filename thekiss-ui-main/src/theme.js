import { createTheme } from "@mui/material";

const defaultTheme = createTheme();

const buttons = {
  textTransform: "capitalize",
};
const SECONDARY_COLOR = "#c8ac64";
const TERTIARY_COLOR = "#9F8000";

const createColor = (mainColor) =>
  defaultTheme.palette.augmentColor({ color: { main: mainColor } });

export const COCOLIGHT = `CocoSharp, -apple-system, BlinkMacSystemFont, "Segoe UI",
"Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
"Helvetica Neue", sans-serif`;

const SOFIAPRO = `SofiaPro, -apple-system, BlinkMacSystemFont, "Segoe UI",
"Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
"Helvetica Neue", sans-serif`;

export const FONT_WEIGHT = {
  BOLD: 700,
  LIGHT: 300,
  REGULAR: 400,
  EXTRA_LIGHT: 200,
};

export const theme = createTheme({
  components: {
    MuiSvgIcon: {
      variants: [
        {
          props: { fontSize: "huge" },
          style: {
            fontSize: 100,
          },
        },
      ],
    },
    MuiTabs: {
      variants: [
        {
          props: { variant: "primary" },
          style: {
            color: "red",
          },
        },
      ],
    },
    MuiButton: {
      variants: [
        {
          props: { variant: "wire-secondary" },
          style: {
            ...buttons,
            color: defaultTheme.palette.common.black,
            backgroundColor: "transparent",
            boxShadow: "none",
            borderRadius: 9999,
            fontSize: 15,
            fontFamily: COCOLIGHT,
            padding: defaultTheme.spacing(0, 5),
            fontWeight: FONT_WEIGHT.BOLD,
            border: `1px solid ${SECONDARY_COLOR}`,

            "&:hover": {
              backgroundColor: "transparent",
              color: SECONDARY_COLOR,
              boxShadow: "none",

              "& .MuiCircularProgress-root": {
                color: "white",
              },
            },
          },
        },
        {
          props: { variant: "wire-primary" },
          style: {
            ...buttons,
            color: defaultTheme.palette.common.black,
            backgroundColor: "transparent",
            boxShadow: "none",
            borderRadius: 9999,
            fontSize: 13,
            fontFamily: COCOLIGHT,
            padding: defaultTheme.spacing(0, 5),
            fontWeight: FONT_WEIGHT.BOLD,
            border: `1px solid ${defaultTheme.palette.common.black}`,

            "&:hover": {
              backgroundColor: defaultTheme.palette.common.black,
              color: defaultTheme.palette.common.white,
              boxShadow: "none",

              "& .MuiCircularProgress-root": {
                color: "white",
              },
            },
          },
        },
        {
          props: { variant: "contained" },
          style: {
            ...buttons,
            color: defaultTheme.palette.common.black,
            backgroundColor: defaultTheme.palette.common.white,
            boxShadow: defaultTheme.shadows[5],
            borderRadius: 9999,
            fontSize: 15,
            fontFamily: COCOLIGHT,
            padding: defaultTheme.spacing(0, 5),
            fontWeight: FONT_WEIGHT.BOLD,
            border: `2px solid ${defaultTheme.palette.common.white}`,

            "&:hover": {
              backgroundColor: "transparent",
              color: defaultTheme.palette.common.white,
              boxShadow: "none",

              "& .MuiCircularProgress-root": {
                color: "white",
              },
            },
          },
        },
        {
          props: { variant: "link2" },
          style: {
            ...buttons,
            color: defaultTheme.palette.common.white,
            borderRadius: 9999,
            fontSize: 15,
            fontFamily: COCOLIGHT,
            padding: defaultTheme.spacing(0, 5),
            fontWeight: FONT_WEIGHT.BOLD,

            "&:hover": {
              backgroundColor: "transparent",
              color: defaultTheme.palette.common.white,
              boxShadow: "none",

              "& .MuiCircularProgress-root": {
                color: "white",
              },
            },
          },
        },
        {
          props: { variant: "primary" },
          style: {
            ...buttons,
            mixBlendMode: "difference",
            color: defaultTheme.palette.common.black,
            backgroundColor: defaultTheme.palette.common.white,
            boxShadow: defaultTheme.shadows[5],
            borderRadius: 9999,
            fontSize: 15,
            padding: defaultTheme.spacing(0, 5),
            fontWeight: FONT_WEIGHT.LIGHT,
            border: `2px solid ${defaultTheme.palette.common.white}`,

            "&:hover": {
              backgroundColor: "transparent",
              color: defaultTheme.palette.common.white,
              boxShadow: "none",

              "& .MuiCircularProgress-root": {
                color: "white",
              },
            },
          },
        },
        {
          props: { variant: "primary-dark" },
          style: {
            ...buttons,
            color: defaultTheme.palette.common.white,
            backgroundColor: defaultTheme.palette.common.black,
            boxShadow: defaultTheme.shadows[5],
            borderRadius: 9999,
            fontSize: 15,
            padding: defaultTheme.spacing(0, 5),
            fontWeight: FONT_WEIGHT.BOLD,
            border: `2px solid ${defaultTheme.palette.common.black}`,

            "&:hover": {
              backgroundColor: "transparent",
              color: defaultTheme.palette.common.black,
              boxShadow: "none",

              "& .MuiCircularProgress-root": {
                color: "white",
              },
            },
          },
        },
        {
          props: { variant: "secondary" },
          style: {
            ...buttons,
            color: defaultTheme.palette.common.white,
            backgroundColor: "transparent",
            boxShadow: defaultTheme.shadows[5],
            borderRadius: 9999,
            fontSize: 15,
            padding: defaultTheme.spacing(0, 5),
            fontWeight: FONT_WEIGHT.LIGHT,
            border: `2px solid ${defaultTheme.palette.common.white}`,

            "&:hover": {
              backgroundColor: defaultTheme.palette.common.white,
              color: defaultTheme.palette.common.black,
              boxShadow: "none",
            },
          },
        },
        {
          props: { variant: "gold" },
          style: {
            ...buttons,
            color: defaultTheme.palette.common.white,
            backgroundColor: SECONDARY_COLOR,
            boxShadow: defaultTheme.shadows[5],
            borderRadius: 9999,
            fontSize: 15,
            padding: defaultTheme.spacing(0, 5),
            fontWeight: FONT_WEIGHT.LIGHT,
            border: `2px solid ${SECONDARY_COLOR}`,

            "&:hover": {
              backgroundColor: defaultTheme.palette.common.white,
              color: SECONDARY_COLOR,
              boxShadow: "none",
            },
          },
        },
        {
          props: { variant: "square" },
          style: {
            ...buttons,
            fontSize: 19,
            borderRadius: 1,
            backgroundColor: "transparent",
            fontWeight: FONT_WEIGHT.BOLD,
            boxShadow: defaultTheme.shadows[5],
            padding: defaultTheme.spacing(1, 13),
            color: defaultTheme.palette.common.white,
            border: `2px solid ${defaultTheme.palette.common.white}`,

            "&:hover, &.active": {
              boxShadow: "none",
              fontWeight: FONT_WEIGHT.BOLD,
              color: defaultTheme.palette.common.black,
              backgroundColor: defaultTheme.palette.common.white,
            },

            [defaultTheme.breakpoints.down("lg")]: {
              padding: defaultTheme.spacing(0, 8),
            },
            [defaultTheme.breakpoints.down("md")]: {
              padding: defaultTheme.spacing(0, 4),
            },
          },
        },
        {
          props: { variant: "text" },
          style: {
            ...buttons,
            textTransform: "none",
            color: defaultTheme.palette.text.primary,
          },
        },
      ],
      styleOverrides: {
        sizeSmall: {
          fontSize: "1rem",
          padding: "10px 16px",
        },
        sizeMedium: {
          lineHeight: "2.5rem",
          fontSize: "1.3rem",
        },
      },
    },
    MuiInputBase: {
      input: {
        background: "#ff0000",
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          fieldset: {
            borderRadius: 0,
          },
          label: {
            color: defaultTheme.palette.common.black,
          },
        },
      },
    },
    MuiLinearProgress: {
      variants: [
        {
          props: { variant: "determinate" },
          style: {
            backgroundColor: "gray",
            height: 2,
            overflow: "visible",

            "& .MuiLinearProgress-bar": {
              height: 4,
              top: -1,
              get backgroundColor() {
                return theme.palette.secondary.main;
              },
            },
          },
        },
      ],
    },
  },
  palette: {
    primary: createColor("#000"),
    secondary: createColor(SECONDARY_COLOR),
    tertiary: createColor(TERTIARY_COLOR),
    black: createColor("#000"),
    white: createColor("#fff"),
  },
  typography: {
    fontFamily: COCOLIGHT,
    ellipsis: {
      overflow: "hidden",
      whiteSpace: "nowrap",
      textOverflow: "ellipsis",
    },
    link: {
      fontSize: 18,
      color: defaultTheme.palette.common.white,
    },
    footerlink: {
      fontSize: 14,
      color: SECONDARY_COLOR,
    },
    h1: {
      color: defaultTheme.palette.common.white,
      fontWeight: FONT_WEIGHT.EXTRA_LIGHT,
      letterSpacing: 25,
      fontSize: 100,

      [defaultTheme.breakpoints.down("md")]: {
        fontSize: 70,
      },

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 50,
      },
    },
    h2: {
      color: defaultTheme.palette.common.white,
      fontWeight: FONT_WEIGHT.LIGHT,
      letterSpacing: 10,
      fontSize: 80,

      [defaultTheme.breakpoints.down("md")]: {
        fontSize: 60,
      },

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 40,
      },
    },
    h3: {
      color: defaultTheme.palette.common.white,
      fontWeight: FONT_WEIGHT.EXTRA_LIGHT,
      fontSize: 65,

      [defaultTheme.breakpoints.down("md")]: {
        fontSize: 45,
      },

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 32,
      },
    },
    h4: {
      color: defaultTheme.palette.common.white,
      fontWeight: FONT_WEIGHT.REGULAR,
      fontSize: 56,

      [defaultTheme.breakpoints.down("md")]: {
        fontSize: 30,
      },

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 28,
      },
    },
    h5: {
      color: defaultTheme.palette.common.white,
      fontWeight: FONT_WEIGHT.EXTRA_LIGHT,
      fontSize: 56,

      [defaultTheme.breakpoints.down("md")]: {
        fontSize: 30,
      },

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 28,
      },
    },
    h6: {
      color: defaultTheme.palette.common.white,
      fontWeight: FONT_WEIGHT.REGULAR,
      lineHeight: 1.2,
      fontSize: 46,

      [defaultTheme.breakpoints.down("md")]: {
        fontSize: 30,
      },

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 28,
      },
    },
    caption2: {
      fontSize: 32,
      fontWeight: FONT_WEIGHT.BOLD,
      color: defaultTheme.palette.common.white,
    },
    gold_caption: {
      fontSize: 40,
      fontWeight: FONT_WEIGHT.BOLD,
      color: SECONDARY_COLOR,
    },
    caption: {
      fontSize: 14,
      fontWeight: FONT_WEIGHT.BOLD,
    },
    body1: {
      fontSize: 20,
      fontWeight: FONT_WEIGHT.EXTRA_LIGHT,
      color: defaultTheme.palette.common.white,

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 16,
      },
    },
    body18_dark: {
      fontSize: 18,
      lineHeight: 1.44,
      fontWeight: FONT_WEIGHT.LIGHT,
      color: defaultTheme.palette.common.black,

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 16,
      },
    },
    gold_bold_18: {
      fontSize: 18,
      color: TERTIARY_COLOR,
      fontWeight: FONT_WEIGHT.BOLD,
      lineHeight: 1.7,

      [defaultTheme.breakpoints.down("sm")]: {
        fontSize: 16,
      },
    },
    body1_5: {
      fontSize: 20,
      fontWeight: FONT_WEIGHT.LIGHT,
      lineHeight: "2em",
      color: defaultTheme.palette.common.white,
    },
    body2: {
      fontSize: 16,
      color: defaultTheme.palette.common.white,
    },
    body3: {
      fontSize: 19,
      fontWeight: FONT_WEIGHT.LIGHT,
      color: defaultTheme.palette.common.white,
    },
    body4: {
      fontSize: 28,
      fontWeight: FONT_WEIGHT.REGULAR,
      color: defaultTheme.palette.common.white,
    },
    whisper: {
      fontSize: 22,
      fontWeight: FONT_WEIGHT.LIGHT,
      color: "#777676",
    },
    tiny: {
      fontFamily: SOFIAPRO,
      color: defaultTheme.palette.common.white,
      fontWeight: FONT_WEIGHT.LIGHT,
      fontSize: 10,
      display: "block",
    },
  },
});

if (process.env.NODE_ENV === "development") {
  // eslint-disable-next-line no-console
  console.log({ theme });
}
