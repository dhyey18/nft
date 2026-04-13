import plugin from "tailwindcss/plugin";
import defaultTheme from "tailwindcss/defaultTheme";
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      ...defaultTheme.fontFamily,
      sans: ["Europa", ...defaultTheme.fontFamily.sans],
      roboto: ["Roboto", ...defaultTheme.fontFamily.sans],
    },
    extend: {
      colors: {
        primary: "#D8C432",
        txt: "#D8D8D8",
        accent: "#208C5C",
        success: "#32D88D",
        danger: "#D85932",
        info: "#327AD8",
        warning: "#D8C432",
        background: {
          DEFAULT: "#0D0C0F",
          1: "#232128",
        },
        grey: {
          1: "#0D0C0F",
          2: "#1F1D24",
          3: "#232128",
          4: "#3A3742",
          5: "#53505C",
          6: "#5C5966",
          7: "#736F80",
          8: "#8A8599",
          9: "#A19BB2",
          10: "#B8B1CC",
          11: "#CFC8E5",
          12: "#E6DEFF",
          13: "#8C8E92",
        },
        scroll: {
          bg: "#00000026",
          hover: "#0000004d",
          thumb: "#7C7A85",
        },
      },

      zIndex: {
        layout: 50,
        overlay: 99,
      },
      spacing: {
        header: "5rem",
        "header-md": "4.75rem",
      },

      screens: {
        xs: "375px",
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
        "2xl": "1440px",
      },
      typography: {
        DEFAULT: {
          css: {
            "ol ol ol": {
              "list-style-type": "lower-alpha !important",
            },
          },
        },
      },
    },
  },
  corePlugins: {
    container: false,
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("tailwindcss-animate"),
    plugin(function ({ addBase, addComponents, addUtilities, theme }) {
      addBase({
        html: {
          "--primary-color": theme("colors.primary"),
          "--success-color": theme("colors.success"),
          "--danger-color": theme("colors.danger"),
          "--info-color": theme("colors.info"),
          "--warning-color": theme("colors.warning"),
          "--accent-color": theme("colors.accent"),
          "--text-color": theme("colors.txt"),
          "--background-color": theme("colors.background.DEFAULT"),
          "--surface-color": theme("colors.background-1"),
          "--header-height": theme("spacing.header-md"),
          fontSmoothing: "antialiased",
          fontSynthesis: "none",
          textRendering: "optimizeLegibility",
          color: theme("colors.txt"),
          lineHeight: "normal",
          backgroundColor: theme("colors.background.DEFAULT"),
          boxSizing: "border-box",
          touchAction: "manipulation",
          fontSize: "16px",
          "@screen md": {
            "--header-height": theme("spacing.header"),
          },
        },
        "html, body": {
          overscrollBehaviorX: "none",
          scrollBehavior: "smooth",
          scrollbarColor: "#34384c transparent",
          scrollbarWidth: "thin",
          position: "relative",
          margin: 0,
        },
        "body.loading *": {
          transition: " none !important",
        },
        h1: {
          fontWeight: "700",
          fontSize: "2.0625rem",
          "@screen md": {
            fontSize: "3.5rem",
          },
        },
        h2: {
          fontWeight: "700",
          fontSize: "1.6875rem",
          "@screen md": {
            fontSize: "2.5rem",
          },
        },
        h3: {
          fontWeight: "700",
          fontSize: "1.3125rem",
          "@screen md": {
            fontSize: "1.875rem",
          },
        },
        h4: {
          fontWeight: "700",
          fontSize: "1.1875rem",
          "@screen md": {
            fontWeight: "400",
            fontSize: "1.875rem",
          },
        },
        h5: {
          fontWeight: "700",
          fontSize: "1rem",
          "@screen md": {
            fontSize: "1.25rem",
          },
        },
        "h1, h2, h3, h4, h5, h6": {
          color: theme("colors.white"),
          lineHeight: 1.3,
        },
        p: {
          fontWeight: "400",
          fontSize: "1rem",
          lineHeight: "130%",
          color: theme("colors.txt"),
        },
        a: {
          "-webkit-tap-highlight-color": "rgba(0, 0, 0, 0)",
          textDecoration: "none",
          color: theme("colors.primary"),
          "&:focus": {
            outline: "none",
          },
        },
        button: {
          margin: "0",
          background: "none",
          backgroundColor: "transparent",
          outline: "none",
          "&:focus": {
            outline: "none",
          },
        },
        "input::-webkit-outer-spin-button,input::-webkit-inner-spin-button": {
          "-webkit-appearance": "none",
          margin: 0,
        },
        "input[type=number]": {
          "-moz-appearance": "textfield",
        },
      });
      addUtilities({
        // "#root": {
        //   display: "flex",
        //   flexDirection: "column",
        //   height: "100vh",
        //   position: "relative",
        //   margin: 0,
        //   overflow: "hidden",
        // },

        /* Hide scrollbar for Chrome, Safari and Opera */
        ".no-scrollbar::-webkit-scrollbar": {
          display: "none",
        },
        /* Hide scrollbar for IE, Edge and Firefox */
        ".no-scrollbar": {
          "-ms-overflow-style": "none" /* IE and Edge */,
          scrollbarWidth: "none" /* Firefox */,
        },
        ".p-big": {
          fontSize: "1.25rem",
          fontWeight: "400",
          lineHeight: "normal",
        },

        ".caption": {
          fontSize: "0.875rem",
          fontWeight: "400",
          lineHeight: "normal",
        },
      });
      addComponents({
        ".container": {
          maxWidth: "100%",
          width: "100%",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",

          "@screen md": {
            paddingLeft: "2rem",
            paddingRight: "2rem",
          },

          "@screen lg": {
            paddingLeft: "5rem",
            paddingRight: "5rem",
          },
          "@screen 2xl": {
            maxWidth: "1440px",
          },
        },
      });
    }),
  ],
};
