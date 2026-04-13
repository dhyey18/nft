import { Grid, Typography } from "@mui/material";
import { MainLayout } from "../components/main-layout";
import { FONT_WEIGHT } from "../theme";

export const MaintenanceMode = () => (
  <MainLayout title="Under Maintenance" dontShowFunctionalButtons>
    <Grid
      container
      justifyContent="center"
      mt={25}
      flexDirection="column"
      alignItems="center"
    >
      <Grid item sx={{ maxWidth: 1050 }}>
        <img
          src="/assets/question-mark.png"
          style={{ maxWidth: 194 }}
          srcSet="/assets/question-mark@2x.png 2x"
          alt="question mark"
        />
      </Grid>
      <Grid item mt={5} sx={{ maxWidth: 1050 }}>
        <Typography
          variant="h2"
          sx={{
            textAlign: "center",
            fontWeight: FONT_WEIGHT.EXTRALIGHT,
            fontSize: 40,
          }}
        >
          We are performing a scheduled upgrade to improve your experience on
          our website.
        </Typography>
      </Grid>
      <Grid item mt={1.5}>
        <Typography
          variant="body"
          sx={{ fontWeight: FONT_WEIGHT.EXTRALIGHT, fontSize: 20 }}
          color="secondary"
        >
          Please, check back soon!
        </Typography>
      </Grid>
    </Grid>
  </MainLayout>
);
