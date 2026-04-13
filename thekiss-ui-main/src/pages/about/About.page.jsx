import { Box, Grid, Typography } from "@mui/material";
import { MainLayout } from "../../components/main-layout/main-layout";
import { ReactComponent as GustavKlimtSign } from "../../assets/images/about/gustav-klimt.svg";
import { useStyles } from "./styles";
import { FONT_WEIGHT } from "../../theme";

export const AboutPage = () => {
  const classes = useStyles();

  return (
    <MainLayout>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <div className={classes.root}>
          <GustavKlimtSign className={classes.klimtSign} />
          <Typography variant="h3" pl={7.5} mb={10}>
            THE PROJECT
          </Typography>
          <Box pl={7.5} pr={3} sx={{ borderLeft: "1px solid white" }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: FONT_WEIGHT.BOLD }}
              mb={3}
            >
              A DIGITAL DECLARATION OF LOVE
            </Typography>
            <Typography variant="body1" mb={3} sx={{ lineHeight: "2.5rem" }}>
              Gustav Klimt’s iconic masterpiece, The Kiss, is now available for
              purchase as a limited edition NFT. The Belvedere Museum in Vienna
              has transformed this world-famous work of art into a digital form,
              offering 10,000 unique NFTs for sale. The high-resolution image
              was divided into a 100 x 100 grid, with each NFT representing a
              unique fraction of the digital image. The process of buying the
              NFT of The Kiss is simple. The NFTs can be purchased at a unit
              price of 1,850 € using either the Ethereum cryptocurrency, a
              credit card, Paypal, or wire transfer (SEPA). The certificate
              issued for each fraction of the image shows precisely which part
              of the high-resolution digital image was purchased.
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: "2.5rem" }}>
              In addition to purchasing the NFT, buyers have the opportunity to
              personalize their connection to this timeless work of art. On the
              My Tokens page, buyers can view their entire NFT and send a
              dedication to their loved ones, which is displayed on the platform
              and can be viewed by everyone. These dedications are a testament
              to the emotional impact that this work of art has had on the buyer
              and their loved ones. The NFTs can be resold on any commercially
              available NFT sales platform. From a collector’s perspective,
              owning the rarest piece of The Kiss NFT holds immense value as its
              scarcity is determined by its location within the high-resolution
              digital copy of the painting, making it a highly sought-after
              item.
            </Typography>
          </Box>
          <Box mt={25} pl={7.5} pr={3}>
            <Typography
              variant="h6"
              sx={{ fontWeight: FONT_WEIGHT.BOLD }}
              mb={3}
            >
              About Belvedere
            </Typography>
            <Typography variant="body1" mb={3} sx={{ lineHeight: "2.5rem" }}>
              The Austrian Gallery Belvedere is a beacon of cultural richness
              and inspiration, showcasing the beauty and heritage of Austrian
              art on the global stage. Nestled within the historic and
              picturesque Baroque complex of the Upper and Lower Belvedere and
              its magnificent garden, this UNESCO World Heritage Site is a true
              gem of cultural heritage. With an exceptional collection that
              spans the Middle Ages to the present day, the Belvedere is home to
              the world’s largest collection of paintings by the legendary
              Gustav Klimt, as well as stunning works from the Viennese
              Biedermeier period, the Austrian Baroque, Vienna around 1900, and
              French Impressionism.
            </Typography>
          </Box>
          <img
            className={classes.imageCenter}
            src="/assets/belvedere-sketch.png"
            srcSet="/assets/belvedere-sketch@2x.png 2x"
            alt="belvedere building sketch"
          />

          <Box mt={5} pl={7.5} pr={3}>
            <Typography variant="body1" mb={3} sx={{ lineHeight: "2.5rem" }}>
              As the world moves forward, the Belvedere remains steadfast in its
              commitment to preserving and showcasing its exceptional art
              collection. With continuous development and digitization
              initiatives, the Belvedere is poised to remain a leading museum,
              providing visitors from around the world with a glimpse into the
              rich heritage of Austrian art and inspiring new generations of art
              lovers for years to come.
            </Typography>
          </Box>
          <Grid
            container
            my={25}
            pl={7.5}
            columnSpacing={11}
            sx={{ alignItems: "center" }}
          >
            <Grid item md="auto" sm={12} xs={12} textAlign="center">
              <img
                src="/assets/thekiss-sketch.png"
                srcSet="/assets/thekiss-sketch@2x.png 2x"
                alt="thekiss by gustav klimt sketched"
              />
            </Grid>
            <Grid item md xs={12} sx={{ mt: { sm: 8 } }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: FONT_WEIGHT.BOLD,
                  lineHeight: 0.2,
                  textAlign: { sm: "center", md: "left" },
                }}
                mb={3}
              >
                Gustav Klimt, The Kiss
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: FONT_WEIGHT.LIGHT,
                  fontSize: 28,
                  textAlign: { sm: "center", md: "left" },
                }}
                mb={3}
              >
                (Lovers), 1908/09
              </Typography>
              <Typography
                variant="body1"
                mb={3}
                sx={{ lineHeight: "2.5rem" }}
                pr={3}
              >
                As the world moves forward, the Belvedere remains steadfast in
                its commitment to preserving and showcasing its exceptional art
                collection. With continuous development and digitization
                initiatives, the Belvedere is poised to remain a leading museum,
                providing visitors from around the world with a glimpse into the
                rich heritage of Austrian art and inspiring new generations of
                art lovers for years to come.
              </Typography>
            </Grid>
          </Grid>
          <Grid
            container
            my={25}
            pl={7.5}
            columnSpacing={11}
            sx={{ alignItems: "center" }}
          >
            <Grid item md="auto" order={1} sm={12} xs={12} textAlign="center">
              <img
                src="/assets/framed-nft.png"
                srcSet="/assets/framed-nft@2x.png 2x"
                alt="framed nft logo"
              />
            </Grid>
            <Grid item md order={0} sm={12} xs={12}>
              <Typography
                variant="h6"
                sx={{ fontWeight: FONT_WEIGHT.BOLD }}
                mb={3}
              >
                About artèQ
              </Typography>
              <Typography
                variant="body1"
                mb={3}
                sx={{ lineHeight: "2.5rem" }}
                pr={3}
              >
                At artèQ, the Donau-Finanz Group has crafted a venture that
                seamlessly blends innovation, technology, and art. This NFT
                investment fund and auction house is on a mission to connect
                artists, art collectors, and investors with the exciting world
                of digital art. With its state-of-the-art online platform, the
                artèQ Auction House, works of art can be traded globally –
                through auction houses or directly with museums and galleries.
                Backed by an international team of experts in technology,
                finance, and the arts, artèQ offers unparalleled professional
                support, as well as a commitment to staying ahead of the curve
                in the ever-evolving blockchain market.
              </Typography>
            </Grid>
          </Grid>
          <Grid
            container
            mt={25}
            columnSpacing={5}
            sx={{ alignItems: "center" }}
          >
            <Grid item sm="auto" order={{ sm: 2, md: 1 }}>
              <img
                src="/assets/digital-padlock.png"
                srcSet="/assets/digital-padlock@2x.png 2x"
                alt="Digital Padlock sketch"
              />
            </Grid>
            <Grid item sm order={{ sm: 1, md: 2 }}>
              <Box pl={{ xs: 3, sm: 3, md: 0 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: FONT_WEIGHT.BOLD }}
                  mb={3}
                >
                  Vault
                </Typography>
                <Typography
                  variant="body1"
                  mb={5}
                  sx={{ fontSize: 18, lineHeight: "2em" }}
                >
                  To avoid minting fees and lower gas emission, this collection
                  is constituted of a Vault.
                </Typography>
                <Typography
                  variant="body1"
                  mb={3}
                  sx={{ fontSize: 18, lineHeight: "2rem" }}
                >
                  This means when buying the NFT, the token is actually
                  transferred from the Vault to you.
                </Typography>
                <Grid container columnGap={4}>
                  <Grid item xs="auto">
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: FONT_WEIGHT.BOLD,
                        fontSize: 18,
                        lineHeight: 3.5,
                      }}
                    >
                      Contract ID:
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: FONT_WEIGHT.BOLD, fontSize: 18 }}
                    >
                      Collection wallet:
                    </Typography>
                  </Grid>
                  <Grid item xs="auto">
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: FONT_WEIGHT.REGULAR,
                        fontSize: 18,
                        lineHeight: 3.5,
                      }}
                    >
                      0x54442d0a5849AC1CFedd78F892154328f2c5b238
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontWeight: FONT_WEIGHT.REGULAR, fontSize: 18 }}
                    >
                      0xd824B100F68Ec5Fa2A97530b2b4FB1f6A680f74c
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
          <Box textAlign="center" mb={10} mt={15}>
            <Typography variant="caption2" sx={{ fontSize: 20 }}>
              This project is legally advised by
            </Typography>
            <br />
            <br />
            <img
              src="/assets/cms.png"
              srcSet="/assets/cms@2x.png 2x"
              alt="CMS Logo"
            />
          </Box>
        </div>
      </Box>
    </MainLayout>
  );
};
