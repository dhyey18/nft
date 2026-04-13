import { Button, Typography } from "@mui/material";

export const WhitelistingFinished = () => (
  <Typography variant="body2" color="common.black" align="center" component="p">
    This whitelist is no longer receiving applications. If you are interested in
    purchasing &quot;The Kiss&quot; NFT by Gustav Klimt, click on the button
    below and enter your contact details. We&lsquo;ll inform you in case of
    future availability.
    <Button
      component="a"
      sx={{ mt: 3 }}
      target="_blank"
      rel="noreferrer"
      variant="primary"
      href="https://forms.gle/eDqBANJidJWX5vau5"
    >
      Fill the form
    </Button>
  </Typography>
);
