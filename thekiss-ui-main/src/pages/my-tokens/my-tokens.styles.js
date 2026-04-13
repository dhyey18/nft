import { makeStyles } from "@mui/styles";

export const useStyles = makeStyles((theme) => ({
  topImage: {
    width: "100%",
  },
  qrcode: {
    maxWidth: 300,
    maxHeight: 300,
    width: "100%",
  },
  checkbox: {
    "&.MuiCheckbox-root": {
      color: theme.palette.common.white,
    },
  },
  tokenRow: {
    padding: `${theme.spacing(2)} ${theme.spacing(5)}`,
    margin: `${theme.spacing(1)} 0`,
    backgroundColor: theme.palette.secondary.main,
  },
  tokenRowEmpty: {
    padding: `${theme.spacing(2)} ${theme.spacing(5)}`,
    margin: `${theme.spacing(1)} 0`,
    border: `1px solid ${theme.palette.secondary.main}`,
  },
  customInputs: {
    marginBottom: theme.spacing(3),
    marginTop: theme.spacing(2),

    "& .MuiInput-input": {
      color: theme.palette.common.white,
    },
    "& .MuiInputLabel-root": {
      color: theme.palette.common.white,
    },
    "& .MuiInput-root:after": {
      borderBottomColor: theme.palette.secondary.main,
    },
    "& .MuiInput-root:before": {
      borderBottomColor: theme.palette.secondary.dark,
    },
    "& .MuiInput-root:hover:before": {
      borderBottomColor: theme.palette.secondary.dark,
    },
    "& .MuiFormHelperText-root": {
      color: theme.palette.secondary.main,
    },
  },
}));
