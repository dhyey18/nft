import Typography from "@mui/material/Typography";
import PropTypes from "prop-types";

export const OrdinalTH = ({ number, ...rest }) => (
  <sup>
    <Typography
      variant="body1"
      sx={{ fontSize: 12 }}
      component="span"
      {...rest}
    >
      {number > 3
        ? "th"
        : {
            1: "st",
            2: "nd",
            3: "rd",
          }[number]}
    </Typography>
  </sup>
);

OrdinalTH.propTypes = {
  number: PropTypes.number,
};

OrdinalTH.defaultProps = {
  number: 4,
};
