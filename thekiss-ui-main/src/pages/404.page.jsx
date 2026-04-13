import { Box, Typography } from "@mui/material";
import { MainLayout } from "../components/main-layout/main-layout";

export const NotFoundPage = () => (
  <MainLayout>
    <Box sx={{ minHeight: "50vh", mt: 10 }}>
      <Typography variant="h1" align="center">
        404
      </Typography>
      <Typography variant="h3" align="center">
        page not found
      </Typography>
    </Box>
  </MainLayout>
);
