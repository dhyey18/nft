import { Box, Typography } from "@mui/material";
import { MainLayout } from "../../components/main-layout/main-layout";
import { FONT_WEIGHT } from "../../theme";
import { partnersList } from "./constants";
import { PartnerCard } from "./PartnerCard";

export const PartnersPage = () => (
  <MainLayout>
    <Box py={10}>
      <Typography
        sx={{
          fontSize: 68,
          textTransform: "uppercase",
          letterSpacing: 9,
        }}
        variant="h4"
        mb={8}
        display="block"
        textAlign="center"
      >
        Our Partners
      </Typography>
      <Typography
        variant="gold_caption"
        sx={{ fontSize: 26, mt: 20, mb: 2 }}
        display="block"
        textAlign="center"
      >
        Commercial partner
      </Typography>
      <Typography
        variant="body1"
        textAlign="center"
        sx={{
          maxWidth: 800,
          margin: "0 auto",
          fontSize: 15,
          fontWeight: FONT_WEIGHT.REGULAR,
        }}
      >
        Promoting the NFT collection by sharing it with their network and
        collaborating with The Kiss NFT to raise awareness.
      </Typography>
      <Box
        sx={{
          mt: 3,
          maxWidth: { lg: 1200, md: 900 },
          display: "flex",
          flexWrap: "wrap",
          justifyContent: { lg: "start", md: "center", xs: "center" },
          gap: (theme) => theme.spacing(5),
          margin: (theme) => `${theme.spacing(5)} auto`,
        }}
      >
        {partnersList.map((partner) => (
          <PartnerCard key={partner.name} {...partner} />
        ))}
      </Box>
    </Box>
  </MainLayout>
);
