import { Grid, Typography } from "@mui/material";
import sanitizeHtml from "sanitize-html";
import PropTypes from "prop-types";
import { removeTags } from "../../services/string";
import { FONT_WEIGHT } from "../../theme";
import { useStyles } from "./PostCard.styles";
import { formatBlogDate } from "./helpers";

export const PostCard = ({ title, date, url, description, thumb }) => {
  const classes = useStyles();
  return (
    <Grid container className={classes.root}>
      <Grid item sm="auto">
        <img className={classes.img} src={thumb} alt={title} />
      </Grid>
      <Grid item sm pl={5}>
        <Typography
          variant="subtitle1"
          sx={{
            fontSize: 14,
            fontWeight: FONT_WEIGHT.REGULAR,
            color: "#b5b5b5",
          }}
          mb={1}
        >
          {formatBlogDate(date)}
        </Typography>
        <Typography variant="caption2" sx={{ fontSize: 18 }}>
          {title}
        </Typography>
        <Typography
          variant="body1"
          className={classes.intro}
          mt={3}
          mb={3}
          dangerouslySetInnerHTML={{
            __html: sanitizeHtml(`${removeTags(description).slice(0, 250)}...`),
          }}
        />
        <a href={url} rel="noreferrer" target="_blank">
          <Typography variant="gold_bold_18">Read More &gt;</Typography>
        </a>
      </Grid>
    </Grid>
  );
};

PostCard.propTypes = {
  url: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  thumb: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
};
