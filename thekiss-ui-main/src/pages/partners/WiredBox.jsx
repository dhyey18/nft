import { Box, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import PropTypes from "prop-types";

const useStyles = makeStyles((theme) => ({
  root: {
    width: "100%",
    display: "block",
    borderRadius: 10,
    overflow: "hidden",
    textAlign: "center",
    border: `2px solid ${theme.palette.secondary.main}`,
  },
}));

export const WiredBox = ({ name, url, imgSrc, imgSrcSet }) => {
  const classes = useStyles();
  return (
    <Box>
      <Box
        className={classes.root}
        component="a"
        href={url}
        target="_blank"
        rel="noreferrer"
      >
        <img src={imgSrc} alt={name} srcSet={imgSrcSet} />
      </Box>
      <Typography variant="body4" mt={2} textAlign="center" display="block">
        {name}
      </Typography>
    </Box>
  );
};

WiredBox.propTypes = {
  url: PropTypes.string,
  name: PropTypes.string,
  imgSrcSet: PropTypes.string,
  imgSrc: PropTypes.string.isRequired,
};

WiredBox.defaultProps = {
  url: "",
  name: "",
  imgSrcSet: "",
};
