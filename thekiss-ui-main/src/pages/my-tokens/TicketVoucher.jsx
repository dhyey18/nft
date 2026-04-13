import { Grid, Typography, TextField, IconButton } from "@mui/material";
import { useSnackbar } from "notistack";
import { FONT_WEIGHT } from "../../theme";
import { useGetTicketVoucher } from "../../services/api/voucher.service";
import { useStyles } from "./my-tokens.styles";
import TicketIcon from "../../assets/icons/ticket.svg";
import { ReactComponent as CopySvg } from "../../assets/images/copy.svg";

export const TicketVoucher = () => {
  const { ticketVoucher } = useGetTicketVoucher();
  const classes = useStyles();
  const { enqueueSnackbar } = useSnackbar();

  const copyToClipboard = (text) => () => {
    navigator.clipboard.writeText(text).then(
      () => {
        enqueueSnackbar("Copied to clipboard!", { variant: "success" });
      },
      () => {
        enqueueSnackbar("Couldn't copy to clipboard.", { variant: "error" });
      }
    );
  };

  return ticketVoucher ? (
    <Grid container spacing={2} mt={5}>
      <Grid item xs="auto">
        <img src={TicketIcon} alt="Ticket Icon" />
      </Grid>
      <Grid item xs>
        <Typography
          variant="body2"
          sx={{ fontWeight: FONT_WEIGHT.BOLD, fontSize: 17 }}
        >
          Belvedere Museum Annual Ticket
        </Typography>
        <Grid container>
          <Grid item sx={2}>
            <Typography mt={3.5} mr={3} variant="body1" color="secondary">
              Redemption Code:{" "}
            </Typography>
          </Grid>
          <Grid item>
            <TextField
              fullWidth
              sx={{ maxWidth: "100%", width: 200, mt: 2.0 }}
              variant="standard"
              className={classes.customInputs}
              InputProps={{
                endAdornment: (
                  <IconButton
                    variat="text"
                    onClick={copyToClipboard(ticketVoucher?.code ?? "")}
                    sx={{
                      color: (theme) => theme.palette.secondary.main,
                    }}
                  >
                    <CopySvg />
                  </IconButton>
                ),
              }}
              value={ticketVoucher?.code ?? ""}
            />
          </Grid>
          <Grid item>
            <Typography
              variant="body1"
              sx={{
                lineHeight: 2,
                mt: 2,
                fontWeight: FONT_WEIGHT.LIGHT,
                fontSize: 15,
              }}
            >
              Use the above code to redeem your Annual Ticket PLUS (Jahreskarte
              Plus){" "}
              <a
                href="https://www.belvedere.at/en/tickets?location[]=annual"
                target="_blank"
                rel="noreferrer"
              >
                <Typography
                  variant="body1"
                  color="secondary"
                  sx={{
                    display: "inline-block",
                    fontWeight: FONT_WEIGHT.LIGHT,
                    fontSize: 15,
                  }}
                >
                  here
                </Typography>
              </a>
              . The promotion is valid until the end of 2022. The ticket is
              valid for 12 months from the date of issue.
            </Typography>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  ) : null;
};
