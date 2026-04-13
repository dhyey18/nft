import { Button, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { paths } from "../../../routes/paths";

export const ShoppingSection = () => (
  <Grid
    container
    alignItems="center"
    justifyContent="center"
    sx={{
      mt: 15,
      p: {
        sm: 1,
        xs: 1,
        md: 4,
        lg: 8,
        xl: 8,
      },
      maxWidth: 1080,
      marginLeft: "auto",
      marginRight: "auto",
    }}
  >
    <Grid item md="auto">
      <img
        src="/assets/shop-thumbnail.png"
        srcSet="/assets/shop-thumbnail@2x.png 2x"
        alt="shop thumbnail"
      />
    </Grid>
    <Grid
      item
      md
      sx={{ pl: { xs: 0, sm: 0, md: 8 }, pt: { xs: 4, sm: 4, md: 0 } }}
    >
      <Typography variant="h6" sx={{ maxWidth: 650 }}>
        Exclusive premium products with your The Kiss NFT
      </Typography>
      <Typography mt={3} mb={4} variant="body1">
        Get your unique porcelain mug with your
        <br /> personal The Kiss NFT!
      </Typography>
      <Button component={Link} to={paths.shop} variant="primary">
        Visit Shop
      </Button>
    </Grid>
  </Grid>
);
