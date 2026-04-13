import { Box, Button, IconButton, SvgIcon, Typography } from "@mui/material";
import { useSnackbar } from "notistack";
import PropTypes from "prop-types";
import { BackIcon } from "../../../assets/icons";
import { TOKEN_FORM } from "../constants";

export const SuccessAndShare = ({ reference, goToForm }) => {
  const { enqueueSnackbar } = useSnackbar();
  const copyDedicationLink = () => {
    try {
      navigator.clipboard.writeText(
        `https://thekiss.art/dedications/${reference}`
      );
      enqueueSnackbar("Copied to your clipboard", { variant: "info" });
    } catch {
      enqueueSnackbar("Couldn't copy to clipboard", { variant: "error" });
    }
  };

  return (
    <Box sx={{ px: 5 }}>
      <Typography variant="h4">
        <IconButton onClick={() => goToForm(TOKEN_FORM.DETAILS)}>
          <SvgIcon component={BackIcon} color="white" />
        </IconButton>{" "}
        Successful!
      </Typography>
      <Typography
        variant="body1"
        sx={{ mb: 4, borderBottom: "1px solid white" }}
      >
        We will notify the recipient that they have received a gift from you.
      </Typography>

      <Typography variant="caption2">Your Generated Link:</Typography>
      <Typography
        sx={{ my: 3, borderBottom: "1px solid white" }}
        variant="body2"
      >
        https://thekiss.art/dedications/{reference}
      </Typography>
      <Button sx={{ mt: 5 }} variant="secondary" onClick={copyDedicationLink}>
        Copy
      </Button>
    </Box>
  );
};
SuccessAndShare.propTypes = {
  reference: PropTypes.string.isRequired,
  goToForm: PropTypes.func,
};

SuccessAndShare.defaultProps = {
  goToForm: () => {},
};
