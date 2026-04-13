import { Grid, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import sanitizeHtml from "sanitize-html";
import PropTypes from "prop-types";
import { removeTags } from "../../../services/string";
import { FONT_WEIGHT } from "../../../theme";
import { formatBlogDate } from "../../blog/helpers";

const useStyle = makeStyles((theme) => ({
  blackBG: {
    zIndex: 0,
    position: "absolute",
    left: 125,
    borderRadius: theme.shape.borderRadius * 3,
    top: theme.spacing(-5),
    backgroundColor: theme.palette.common.black,
    width: "100%",
    height: `calc(100% + ${theme.spacing(10)})`,

    [theme.breakpoints.down("xl")]: {
      width: "calc(100% - 115px)",
    },

    [theme.breakpoints.down("md")]: {
      left: 0,
    },
  },
  readMore: {
    textDecoration: "none",
    marginTop: theme.spacing(3),
    display: "block",
  },
}));

export const PostCard = ({ title, desc, thumb, date, url }) => {
  const classes = useStyle();
  return (
    <Grid
      container
      columnSpacing={3}
      sx={{
        maxWidth: 600,
        margin: "0 auto",
        position: "relative",
        p: {
          md: 5,
          lg: 0,
          xl: 0,
          sm: 5,
          xs: 5,
        },
        borderRadius: (theme) => theme.shape.borderRadius,
        transform: {
          md: "translate(-125px, 0)",
          lg: "none",
          xl: "none",
        },
      }}
    >
      <Grid item md sx={{ zIndex: 1 }}>
        <img src={thumb} alt={title} />
      </Grid>
      <Grid item md sx={{ zIndex: 1 }}>
        <Typography
          variant="body1"
          sx={{
            fontSize: 14,
            fontWeight: FONT_WEIGHT.REGULAR,
            color: "#b5b5b5",
            mb: 1,
          }}
        >
          {formatBlogDate(date)}
        </Typography>
        <Typography variant="body4" sx={{ fontWeight: FONT_WEIGHT.BOLD }}>
          {title.slice(0, 30)}
          {title.length > 30 ? "..." : ""}
        </Typography>
        <Typography
          variant="body1"
          sx={{ fontSize: 14, fontWeight: FONT_WEIGHT.REGULAR, mt: 2 }}
          dangerouslySetInnerHTML={{
            __html: sanitizeHtml(`${removeTags(desc).slice(0, 70)}...`),
          }}
        />
        <a
          href={url}
          target="_blank"
          rel="noreferrer"
          className={classes.readMore}
        >
          <Typography variant="gold_bold_18">Read more &gt;</Typography>
        </a>
      </Grid>
      <div className={classes.blackBG} />
    </Grid>
  );
};

PostCard.propTypes = {
  url: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  desc: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  thumb: PropTypes.string.isRequired,
};
