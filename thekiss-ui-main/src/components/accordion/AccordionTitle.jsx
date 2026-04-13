import { SvgIcon, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import PropTypes from "prop-types";
import { ChevronIcon } from "../../assets/icons";

const useStyles = makeStyles((theme) => ({
  root: {
    all: "unset",
    width: "100%",
    position: "relative",
    paddingBottom: theme.spacing(1),
  },
  arrow: {
    position: "absolute",
    right: 10,
    top: 5,
  },
}));

export const AccordionTitle = ({ children, open, onClick }) => {
  const classes = useStyles();
  return (
    <button
      type="button"
      className={classes.root}
      open={open}
      onClick={onClick}
    >
      <Typography variant="body4">{children}</Typography>
      <div className={classes.arrow}>
        <SvgIcon
          fontSize="small"
          sx={{
            transition: "all .2s ease-out",
            transform: `scaleY(${open ? "-1" : "1"})`,
          }}
          component={ChevronIcon}
          color="white"
        />
      </div>
    </button>
  );
};

AccordionTitle.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
  open: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};
