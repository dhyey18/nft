import {
  Dialog,
  DialogTitle,
  IconButton,
  Paper,
  SvgIcon,
  Typography,
} from "@mui/material";
import PropTypes from "prop-types";
import { CloseIcon } from "../../assets/icons";

export const Modal = ({ children, isOpen, fullScreen, onClose, title }) => (
  <Dialog
    open={isOpen}
    onClose={onClose}
    fullScreen={fullScreen}
    PaperProps={{
      sx: { width: "100%" },
      style: { borderRadius: 0 },
    }}
  >
    <DialogTitle
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: (theme) => `1px solid ${theme.palette.grey[200]}`,
      }}
    >
      <Typography
        variant="caption2"
        sx={{ fontSize: { xs: 20, sm: 32 } }}
        pr={3}
        color="common.black"
        component="div"
      >
        {title}
      </Typography>
      <IconButton onClick={onClose}>
        <SvgIcon component={CloseIcon} fontSize="medium" color="black" />
      </IconButton>
    </DialogTitle>
    <Paper sx={{ p: 4 }}>{children}</Paper>
  </Dialog>
);

Modal.propTypes = {
  fullScreen: PropTypes.bool,
  title: PropTypes.string,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]).isRequired,
};

Modal.defaultProps = {
  title: "",
  fullScreen: false,
};
