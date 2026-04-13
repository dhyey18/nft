import { Button, Paper, SvgIcon, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useState } from "react";
import { CookieIcon } from "../../assets/icons";
import { storage, STORAGE_KEYS } from "../../services/storage.service";

const useStyles = makeStyles({
  paper: {
    right: 10,
    bottom: 10,
    maxWidth: 400,
    zIndex: 11000,
    position: "fixed",
  },
});

export const GDPR = () => {
  const classes = useStyles();
  const [isOpen, setIsOpen] = useState(
    !JSON.parse(storage.get(STORAGE_KEYS.ACCEPTED_GDPR))
  );

  const handleAccept = () => {
    storage.set(STORAGE_KEYS.ACCEPTED_GDPR, "true");
    setIsOpen(false);
  };

  if (isOpen) {
    return (
      <Paper className={classes.paper} sx={{ p: 3 }}>
        <Typography mb={3} variant="body1" color="common.black">
          We use our own and third-party cookies to personalize content and to
          analyze web traffic. Read more about cookies
        </Typography>
        <Button
          onClick={handleAccept}
          variant="primary"
          sx={{ pl: 3, pr: 3.5 }}
        >
          <SvgIcon fontSize="small" sx={{ mr: 1 }} component={CookieIcon} />{" "}
          Accept
        </Button>
      </Paper>
    );
  }

  return null;
};
