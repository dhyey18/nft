import {
  Box,
  Button,
  CircularProgress,
  Grid,
  SvgIcon,
  Typography,
} from "@mui/material";
import { Quotation } from "../../../assets/icons";
import { useRandomDedication } from "../../../services/api/dedication.service";
import { COCOLIGHT } from "../../../theme";

export const RandomDedication = () => {
  const { randomDedication, isLoading } = useRandomDedication();
  return (
    <Grid container sx={{ mb: 15 }}>
      <Grid item sm={6}>
        <Box display="flex" justifyContent="flex-end">
          <img
            alt="Single Part"
            src="assets/dedication.png"
            style={{ width: 550, maxWidth: "100%" }}
          />
        </Box>
      </Grid>
      <Grid item sm={6} display="flex" flexDirection="column">
        <Box
          sx={{
            px: 2,
            pt: 5,
            maxWidth: 600,
            pb: { sm: 0, xs: 10 },
            textAlign: { sm: "left", xs: "center" },
          }}
        >
          <Grid item display="flex" flexDirection="row">
            <Typography
              variant="h4"
              sx={{ fontFamily: COCOLIGHT, fontSize: 46 }}
            >
              Dedications
            </Typography>
          </Grid>

          {isLoading ? (
            <Box
              sx={{
                width: "65%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CircularProgress size={20} sx={{ py: 10 }} color="white" />
            </Box>
          ) : (
            <>
              <Typography variant="body1" sx={{ mt: 3, mb: 5, fontSize: 22 }}>
                {randomDedication?.[0]?.message}
              </Typography>

              <SvgIcon
                component={Quotation}
                viewBox="0 0 38.656 31.687"
                sx={{ mt: 1, ml: 1 }}
              />
              <br />
              <Typography
                variant="body4"
                sx={{
                  mb: 3,
                  fontSize: 22,
                  display: "block",
                  color: (theme) => theme.palette.secondary.main,
                }}
              >
                {randomDedication?.[0]?.to_whom}
              </Typography>
            </>
          )}
          <br />
          <Button
            component="a"
            target="_blank"
            rel="noreferrer"
            variant="primary"
            href="https://pixel.arteq.io/collections/1"
          >
            View dedication
          </Button>
        </Box>
      </Grid>
    </Grid>
  );
};
