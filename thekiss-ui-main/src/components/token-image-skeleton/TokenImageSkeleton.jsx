import PropTypes from "prop-types";
import { Box, Grid, Skeleton } from "@mui/material";

export const TokenImageSkeleton = ({ className }) => (
  <Box
    sx={{
      backgroundColor: "rgba(255,255,255,1)",
      borderRadius: 7,
      width: 750,
      height: 750,
    }}
    className={className}
  >
    <Grid
      container
      pt={14.5}
      alignItems="flex-end"
      justifyContent="center"
      sx={{ m: 0, width: "100%" }}
    >
      <Grid item xs="auto">
        <Skeleton
          variant="rectangular"
          animation="wave"
          width={414}
          height={414}
        />
      </Grid>
      <Grid item sx="auto" pl={2.5}>
        <Skeleton variant="text" animation="wave" height={50} mb={2} />
        <Skeleton variant="text" animation="wave" height={50} />
        <Skeleton variant="text" animation="wave" height={50} sx={{ mb: 2 }} />
        <Skeleton
          variant="rectangular"
          animation="wave"
          width={205}
          height={205}
        />
      </Grid>
    </Grid>
    <Box
      sx={{
        display: "flex",
        margin: (theme) => `${theme.spacing(7)} auto`,
        flexDirection: "column",
        width: 645,
      }}
    >
      <Skeleton variant="text" animation="wave" height={60} width={612} />
      <Skeleton
        variant="text"
        animation="wave"
        height={80}
        sx={{ mt: 0 }}
        width={645}
      />
    </Box>
  </Box>
);

TokenImageSkeleton.propTypes = {
  className: PropTypes.string,
};

TokenImageSkeleton.defaultProps = {
  className: "",
};
