import { Box } from "@mui/material";
import { makeStyles } from "@mui/styles";
import PropTypes from "prop-types";

const useStyles = makeStyles({
  root: {
    width: 260,
    height: 150,
    borderRadius: 10,
    overflow: "hidden",
    textAlign: "center",
    backgroundColor: "#0d0d0d",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
});

export const PartnerCard = ({ name, url, imgSrc, imgSrcSet }) => {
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
    </Box>
  );
};

PartnerCard.propTypes = {
  url: PropTypes.string,
  name: PropTypes.string,
  imgSrcSet: PropTypes.string,
  imgSrc: PropTypes.string.isRequired,
};

PartnerCard.defaultProps = {
  url: "",
  name: "",
  imgSrcSet: "",
};
