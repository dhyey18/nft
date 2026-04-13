import { Box, Button, Grid, Typography } from "@mui/material";
import { grey } from "@mui/material/colors";
import { MainLayout } from "../../components/main-layout/main-layout";
import {
  jewelleryDetails,
  jewelleryOrder,
  mugDetails,
  order,
  secondJewelleryDetails,
} from "./constants";
import { useStyles } from "./styles";

export const ShopPage = () => {
  const classes = useStyles();

  return (
    <MainLayout>
      <Box
        pt={22.5}
        pb={10}
        sx={{
          px: { md: 2, sm: 2, xs: 2 },
          backgroundColor: grey[300],
        }}
      >
        <Box sx={{ maxWidth: 1060, margin: "0 auto" }}>
          <Typography
            variant="h4"
            sx={{
              textAlign: "center",
              color: (theme) => theme.palette.tertiary.main,
            }}
          >
            UNLOCK THE MAGIC OF THE KISS WITH YOUR VERY OWN UNIQUE NFT
          </Typography>

          <Grid
            container
            mt={{ xs: 5, sm: 8, md: 10 }}
            spacing={5}
            justifyContent="center"
            // alignItems="center"
          >
            <Grid item md={6} sm={12} order={{ sm: 1, md: 1 }}>
              <Grid container sm={12} spacing={1} flexWrap="nowrap">
                <Grid item sm="49%">
                  <img
                    src="/assets/CIRO Jewellery_C.JakobKotzmuth.png"
                    srcSet="/assets/CIRO Jewellery_C.JakobKotzmuth@2x.png 2x"
                    alt="The Kiss NFT Jewellery"
                  />
                </Grid>
                <Grid item sm="51%">
                  <img
                    src="/assets/Mask Group.png"
                    srcSet="/assets/Mask Group@2x.png 2x"
                    alt="The Kiss NFT Jewellery"
                  />
                </Grid>
              </Grid>

              <Typography
                variant="body18_dark"
                sx={{ display: "block" }}
                mt={5}
              >
                The Belvedere “The Kiss NFT” pendant is handmade in Austria by
                the jewellery company CIRO (established 1917). The best quality
                of rock crystal (cut in Austria) is used with a special cut for
                the magnifying effect.
              </Typography>
            </Grid>
            <Grid item md={6} sm={12} order={{ sm: 2, md: 2 }}>
              <Typography
                variant="body1_5"
                sx={{
                  fontSize: 30,
                  lineHeight: 1.3,
                  mb: 5,
                  display: "block",
                }}
                color="common.black"
              >
                The Kiss-NFT Pendant by CIRO Wear your digital collectible as an
                exclusive jewellery
              </Typography>

              <ul
                className={classes.ul}
                style={{ textIndent: "-30px", marginLeft: 55 }}
              >
                <li>
                  E-mail{" "}
                  <Typography
                    component="a"
                    target="_blank"
                    rel="noreferrer"
                    variant="gold_bold_18"
                    href="mailto:shop@belvedere.at"
                  >
                    shop@belvedere.at
                  </Typography>{" "}
                  with your order
                </li>
                <li>Receive an order confirmation, pay via bank transfer</li>
                <li>Delivery in 4-5 weeks from completion of order</li>
                <li>
                  Individualization can be discussed directly with the CIRO
                  Production under +43 (1) 513 30 76 – 11 or Email:{" "}
                  <Typography
                    component="a"
                    target="_blank"
                    rel="noreferrer"
                    variant="gold_bold_18"
                    href="mailto:office@cirojewelry.com"
                  >
                    office@cirojewelry.com
                  </Typography>{" "}
                </li>
              </ul>
            </Grid>

            <Grid item md={6} sm={12} order={{ sm: 3, md: 3 }}>
              <Grid container gap={3} mb={5}>
                <Grid item xs="auto">
                  {jewelleryDetails.map(({ property }) => (
                    <Typography
                      key={property}
                      variant="body18_dark"
                      className={`${classes.bold} ${classes.list}`}
                    >
                      {property}
                    </Typography>
                  ))}
                </Grid>
                <Grid item xs>
                  {jewelleryDetails.map(({ value }) => (
                    <Typography
                      key={value}
                      variant="body18_dark"
                      className={classes.list}
                    >
                      {value}
                    </Typography>
                  ))}
                </Grid>
              </Grid>
              <Box
                sx={{
                  display: {
                    sm: "block",
                    md: "inline-block",
                  },
                  maxWidth: 300,
                  margin: "0 auto",
                }}
              >
                <Typography variant="body1" className={classes.price}>
                  &euro; 1.990,-
                </Typography>
                <Typography variant="body1" className={classes.priceDetails}>
                  incl. VAT
                </Typography>
                <br />
                <br />
                <Button
                  variant="primary-dark"
                  component="a"
                  href={`mailto:${jewelleryOrder.emailTo}?subject=${jewelleryOrder.emailSubject}`}
                >
                  Order Now
                </Button>
              </Box>
            </Grid>
            <Grid item md={6} sm={12} order={{ sm: 4, md: 4 }}>
              <Typography
                variant="body18_dark"
                sx={{ display: "block" }}
                mb={3}
              >
                Alternatively, you may order The Kiss NFT Pendant together with
                a golden necklace:
              </Typography>
              <Grid container gap={3} mb={5}>
                <Grid item xs="auto">
                  {secondJewelleryDetails.map(({ property }) => (
                    <Typography
                      key={property}
                      variant="body18_dark"
                      className={`${classes.bold} ${classes.list}`}
                    >
                      {property}
                    </Typography>
                  ))}
                </Grid>
                <Grid item xs>
                  {secondJewelleryDetails.map(({ value }) => (
                    <Typography
                      key={value}
                      variant="body18_dark"
                      className={classes.list}
                    >
                      {value}
                    </Typography>
                  ))}
                </Grid>
              </Grid>
              <Box
                sx={{
                  display: {
                    sm: "block",
                    md: "inline-block",
                  },
                  maxWidth: 300,
                  margin: "0 auto",
                }}
              >
                <Typography variant="body1" className={classes.price}>
                  &euro; 2.890,-
                </Typography>
                <Typography variant="body1" className={classes.priceDetails}>
                  incl. VAT
                </Typography>
                <br />
                <br />
                <Button
                  variant="primary-dark"
                  component="a"
                  href={`mailto:${jewelleryOrder.emailTo}?subject=${jewelleryOrder.emailSubject}`}
                >
                  Order Now
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Grid container mt={20} alignItems="center">
            <Grid item lg={6} md="auto">
              <img
                src="/assets/NFT Screen neu.png"
                srcSet="/assets/NFT Screen neu@2x.png 2x"
                alt="Framed The Kiss NFT token"
              />
            </Grid>
            <Grid item lg md>
              <Typography
                component="h2"
                variant="body1_5"
                color="common.black"
                sx={{ fontSize: 30 }}
              >
                Display your The Kiss NFT on the QNTM NFT Frame
              </Typography>
              <Typography component="p" display="block" variant="body18_dark">
                German manufacturer Future Frames offers an innovative way to
                present your NFT in premium quality in your home. The acrylic
                shell and a 10.1 inch display will make your The Kiss NFT shine
                bright. The frames are the first in the world with their own
                “Twin NFT” (powered by twinu) system, that enables the NFT frame
                to use it as a certificate of authenticity and ownership. This
                way you always have all data about your NFT Frame with you. A
                3000mAh battery provides enough runtime to run the Quantum Frame
                without a cable. The battery is charged by a magnetic charging
                cable. QNTM offers integrated speakers and videos can also be
                played with sound.
              </Typography>
              <Typography
                component="p"
                display="block"
                mt={3}
                variant="body18_dark"
              >
                Get your exclusive acrylic NFT Frame with your piece of The Kiss
                NFT
              </Typography>

              <Box
                sx={{
                  display: {
                    sm: "block",
                    md: "inline-block",
                  },
                  maxWidth: 310,
                  margin: "0 auto",
                  mt: 3,
                }}
              >
                <Typography variant="body1" className={classes.price}>
                  &euro; 390.00
                </Typography>
                <Typography variant="body1" className={classes.priceDetails}>
                  incl. VAT
                </Typography>
                <Button
                  component="a"
                  target="_blank"
                  rel="noreferrer"
                  variant="primary-dark"
                  href="http://thekiss.nftframes.de/"
                  sx={{
                    display: "block",
                    mt: 5,
                    textAlign: "center",
                  }}
                >
                  Order Now
                </Button>
              </Box>
            </Grid>
          </Grid>

          <Grid
            container
            spacing={5}
            mt={15}
            justifyContent="center"
            alignItems="center"
          >
            <Grid item md sm={12} order={{ sm: 2, md: 1 }}>
              <Typography
                variant="body1_5"
                sx={{
                  fontSize: 30,
                  lineHeight: 1.3,
                  mb: 4,
                  display: "block",
                }}
                color="common.black"
              >
                Savor the timeless beauty of The Kiss with your personalized
                porcelain mug!
              </Typography>
              <Typography
                variant="body18_dark"
                sx={{ display: "block" }}
                mb={3}
              >
                {/* Turn your unique The Kiss NFT into a beautiful handcrafted
                porcelain mug from Vienna. Expertly crafted from premium Limoges
                porcelain, each piece is fired at 960°C for the bisque and
                1230°C for the glaze, ensuring both durability and a stunning
                finish. Your personalized NFT design is then fired at 180°C and
                imprinted onto the mug for a truly unique keepsake that&apos;s
                both dishwasher and food safe. */}
                Turn your unique The Kiss NFT into a beautiful handcrafted
                porcelain mug from Vienna. Expertly crafted from premium Audrey
                Blackman Porcelain, each piece is fired at 960°C for the bisque
                and 1240°C for the glaze, ensuring both durability and a
                stunning finish. your personalized NFT design is printed as a
                ceramic decal and fired at 800°C onto the mug for a truly unique
                keepsake that’s both dishwasher and food safe
              </Typography>
              <Typography
                variant="body18_dark"
                sx={{ display: "block" }}
                mb={3}
              >
                To get a Handmade The Kiss NFT Porcelain Mug:
              </Typography>
              <ul className={classes.ul}>
                <li>
                  E-mail{" "}
                  <Typography
                    component="a"
                    target="_blank"
                    rel="noreferrer"
                    variant="gold_bold_18"
                    href="mailto:shop@belvedere.at"
                  >
                    shop@belvedere.at
                  </Typography>{" "}
                  with your details
                </li>
                <li>Provide your NFT Token-ID, number of mugs desired</li>
                <li>Receive an order confirmation, pay via bank transfer</li>
                <li>Delivery in 4-5 weeks from completion of order</li>
              </ul>
            </Grid>
            <Grid item md sm={12} order={{ sm: 1, md: 2 }}>
              <img
                src="/assets/NFT Objekt 01 ENTWURF.png"
                srcSet="/assets/NFT Objekt 01 ENTWURF@2x.png 2x"
                alt="The Kiss NFT Mugs"
              />
              <Grid container spacing={3} mb={5}>
                <Grid item xs="auto">
                  {mugDetails.map(({ property }) => (
                    <Typography
                      key={property}
                      variant="body18_dark"
                      className={`${classes.bold} ${classes.list}`}
                    >
                      {property}
                    </Typography>
                  ))}
                </Grid>
                <Grid item xs>
                  {mugDetails.map(({ value }) => (
                    <Typography
                      key={value}
                      variant="body18_dark"
                      className={classes.list}
                    >
                      {value}
                    </Typography>
                  ))}
                </Grid>
              </Grid>
              <Box
                sx={{
                  display: {
                    sm: "block",
                    md: "inline-block",
                  },
                  maxWidth: 265,
                  margin: "0 auto",
                }}
              >
                <Typography variant="body1" className={classes.price}>
                  &euro;89.00
                </Typography>
                <Typography variant="body1" className={classes.priceDetails}>
                  incl. VAT
                </Typography>
                <br />
                <br />
                <Button
                  variant="primary-dark"
                  component="a"
                  href={`mailto:${order.emailTo}?subject=${order.emailSubject}`}
                >
                  Order Now
                </Button>
              </Box>
              <Typography
                variant="body18_dark"
                sx={{ display: "block", mt: 7.5 }}
              >
                To shop for other products from the Belvedere Museum, please
                visit:&nbsp;
                <Typography
                  component="a"
                  target="_blank"
                  rel="noreferrer"
                  variant="gold_bold_18"
                  href="https://www.belvedere.at/en/museum-shop"
                >
                  https://www.belvedere.at/en/museum-shop
                </Typography>
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </MainLayout>
  );
};
