import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Paper,
  SvgIcon,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useSnackbar } from "notistack";
import { useSkeptic } from "@arteq-tech/skeptic-connect";
import { useLocation, useNavigate } from "react-router-dom";
import { WhitelistStage } from "./stages/WhitelistStage";
import { MainLayout } from "../../components/main-layout/main-layout";
import { Modal } from "../../components/modal/Modal";
import { IfWalletConnected } from "../../components/if-wallet-connected";
import GustavKlimatLogo from "../../assets/images/gustav-klimat.svg";
import { useStyles } from "./home.styles";
import { SuccessAndShare } from "./stages/SuccessAndShare";
import { WhitelistingFinished } from "./stages/WhitelistingFinished";
import { useStageNumber } from "../../services/api/stage.service";
import { PaymentStage } from "./stages/PaymentStage";
import { CheckIcon, CrossCircleIcon } from "../../assets/icons";
import { useCandidateInfo } from "../../services/api/whitelist.service";
import { GTM_EVENT } from "../../config/gtm-events";
import { RandomDedication } from "./random-dedication";
import { paths } from "../../routes/paths";
import { BlogPostSection } from "./bog-post-section/BlogPostSection";

// const DUE_DATE = Checkpoints[2].date.getTime() / 1e3;

export const HomePage = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const location = useLocation();
  const { enqueueSnackbar } = useSnackbar();
  const { isWalletConnected } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success" }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: "error" }),
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSharePage, setShowSharePage] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(null);
  const { stageNumber, isLoading: stageIsLoading } = useStageNumber();
  const { candidateInfo } = useCandidateInfo({
    enabled: isWalletConnected,
  });

  const openModal = () => {
    setIsModalOpen(true);
    if (stageNumber === 3) {
      try {
        window?.dataLayer?.push({
          event: GTM_EVENT.mint_your_spot_clicked,
        });
      } catch (err) {
        // eslint-disable-next-line no-console
        console.log(err);
      }
    }
  };

  const modalTitle = isWalletConnected
    ? {
        0: "",
        1: "Register for ArtDrop",
        2: "Whitelisting ended",
        3: candidateInfo?.email_verified ? "Payment" : "Register",
        4: "Drops are coming",
      }[stageIsLoading ? 0 : stageNumber]
    : "Connect Wallet";

  useEffect(() => {
    const queryMatch = window.location.href.match(
      /\?fiat_payment_success=(true|false)/
    );
    if (queryMatch === null) {
      setPaymentSuccess(null);
    } else {
      setPaymentSuccess(JSON.parse(queryMatch[1]));
    }
  }, []);

  const closePaymentStatusModal = () => {
    setPaymentSuccess(null);
    window.history.pushState({}, document.title, "/");
  };

  useEffect(() => {
    if (location.hash === "#buy_modal") {
      openModal();
    }
  }, [location]);

  return (
    <MainLayout onWhitelist={() => setIsModalOpen(true)}>
      <Paper
        sx={{
          p: 5,
          overflow: "hidden",
          position: "relative",
          height: "calc(100vh - 93px)",
        }}
      >
        <video
          loop
          muted
          autoPlay
          playsInline
          src="assets/the-kiss.mp4"
          className={classes.video}
        />
        <div className={classes.shade} />
        <Box
          sx={{
            zIndex: 1,
            display: "flex",
            position: "relative",
            justifyContent: "center",
          }}
        >
          <img
            src={GustavKlimatLogo}
            alt="Gustav Klimt Logo"
            style={{ opacity: 0.3, width: 195 }}
          />
        </Box>

        <div className={classes.firstFoldContents}>
          <Typography
            variant="h1"
            sx={{
              textAlign: "center",
              maxWidth: 970,
              letterSpacing: {
                xl: 25,
                lg: 15,
                md: 15,
                sm: 10,
                xs: 0,
              },
              px: 1,
            }}
          >
            THE KISS NFT
          </Typography>
          <Typography variant="body1" mt={2}>
            Official Digital Collectible from the Belvedere Museum
          </Typography>
          <Button
            variant="primary"
            onClick={openModal}
            sx={{ whiteSpace: "pre", mt: 2 }}
          >
            {
              {
                0: <CircularProgress size={20} sx={{ py: 1 }} />,
                1: "Join whitelist",
                2: "Waiting for whitelisted list...",
                3: "Buy now",
                4: "Drops are coming...",
                5: "Art drop finished.",
              }[stageNumber ?? 0]
            }
          </Button>
          {/* <Typography
            mt={10}
            variant="body1"
            sx={{
              borderBottom: "1px solid white",
              display: "inline-block",
              px: 3,
            }}
          >
            Countdown Till Drop - Feb 14
            <OrdinalTH /> 2022
          </Typography>
          <CountDown due={DUE_DATE} /> */}
        </div>
      </Paper>

      <Typography variant="h6" align="center" mt={25}>
        300 Years of Belvedere
      </Typography>
      <Typography
        variant="body3"
        align="center"
        sx={{ display: "block" }}
        mt={2}
        mb={4}
      >
        The Belvedere has been a central stage for art for three centuries. One
        of the first public museums in the world.
      </Typography>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <img
          src="/assets/Belvedere300.jpg"
          alt="300 years aniversary belveder museum"
        />
      </Box>
      <Typography
        variant="body3"
        align="center"
        sx={{ display: "block" }}
        mt={2}
        mb={4}
      >
        Unlock the power of art and history through innovation at the Belvedere
        Museum.
      </Typography>

      <Grid
        container
        columnSpacing={5}
        sx={{ maxWidth: 1100, margin: "0 auto", mt: 20, alignItems: "center" }}
      >
        <Grid item md="auto" sm="auto">
          <img
            src="/assets/thekiss.jpg"
            srcSet="/assets/thekiss@2x.jpg 2x"
            alt="TheKiss painting"
          />
        </Grid>
        <Grid item md alignItems="center">
          <Typography
            variant="gold_caption"
            color="common.white"
            mb={4}
            display="block"
          >
            Gustav Klimt - The Kiss
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 2 }}>
            Step into a world of passion and emotion with Gustav Klimt&apos;s
            iconic masterpiece, The Kiss. This renowned work captures the
            essence of love and the human experience, making it a timeless
            symbol of beauty and artistic expression.
          </Typography>
        </Grid>
      </Grid>

      <Box sx={{ bg: "#0d0d0d" }}>
        <Grid
          container
          columnSpacing={5}
          sx={{
            maxWidth: 1100,
            margin: "0 auto",
            mt: 30,
            alignItems: "center",
          }}
        >
          <Grid item md="auto" sm="auto" order={2}>
            <img
              src="/assets/token0.jpg"
              srcSet="/assets/token0@2x.jpg 2x"
              alt="TheKiss painting"
            />
          </Grid>
          <Grid item md alignItems="center" order={1}>
            <Typography
              variant="gold_caption"
              color="common.white"
              mb={4}
              display="block"
            >
              Exclusive Collectible
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 2 }}>
              Embark on a journey into the heart of art with Gustav Klimt’s
              digital collectible. Own a piece of its legacy with limited
              edition NFTs, each with a unique fraction of the high resolution
              image, for a price of 1,850 €. Don’t miss this once-in-a-lifetime
              chance to make history and be a part of The Kiss’ timeless legacy
              and collect the rarest piece of them all.
              <br />
              <br />
              <Button
                variant="primary"
                sx={{ lineHeight: 2.2, px: 7 }}
                onClick={openModal}
              >
                Buy now
              </Button>
            </Typography>
          </Grid>
        </Grid>
      </Box>

      {/* <ShoppingSection /> */}

      <Box
        sx={{
          maxWidth: 1000,
          px: 2,
          margin: "0 auto",
          textAlign: "center",
          mt: 25,
        }}
      >
        <RandomDedication />
      </Box>
      <BlogPostSection />
      <Typography variant="h5" mb={0} align="center" mt={20}>
        Watch our video to learn more
      </Typography>

      <Box display="flex" mb={10} justifyContent="center">
        <div
          style={{
            padding: "50% 0 0 0",
            position: "relative",
            width: "100%",
            maxWidth: 1200,
          }}
        >
          <iframe
            src="https://player.vimeo.com/video/771168991/?h=4d23c2a97c&badge=0&autopause=0&player_id=0&app_id=58479"
            frameBorder="0"
            // allowFullScreen
            allow="autoplay; fullscreen; picture-in-picture"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
            title="DerKuss-V03.mp4"
          />
        </div>
      </Box>

      {/* <Typography
        mt={{ xl: -10, lg: 15 }}
        variant="h4"
        sx={{ fontSize: 46 }}
        align="center"
      >
        Show your love and dedicate your Kiss
      </Typography>

      <Box
        sx={{ maxWidth: 1000, margin: "0 auto", textAlign: "center", mb: 20 }}
      >
        <Typography mt={3} mb={2} variant="body1">
          Once passed the sign-up for The Kiss NFT and given the chance to
          purchase it, there will be an option to dedicate the piece to your
          loved one, including the possibility to leave a special message. After
          the drop, there will be dedication page which will show all the gifted
          NFTs from all around the world.
        </Typography>
        <Typography mt={3} mb={5} variant="body1">
          After purchaising a The Kiss NFT you can dedicate the piece to a
          special someone and opt to add a digital declaration of love.
        </Typography>
        <Button
          target="_blank"
          component={Link}
          variant="primary"
          to={paths.museumScreen}
          sx={{ whiteSpace: "pre" }}
        >
          View Dedications
        </Button>
      </Box> */}

      {/* <Box
        justifyContent="center"
        sx={{
          maxWidth: 1200,
          margin: (theme) => `${theme.spacing(15)} auto`,
          textAlign: "center",
          mt: 20,
        }}
        id="roadmap"
      >
        <Roadmap />
      </Box> */}

      <Modal
        isOpen={paymentSuccess !== null}
        onClose={closePaymentStatusModal}
        title={
          paymentSuccess === true ? "Payment Successful" : "Payment Failed"
        }
      >
        {paymentSuccess === true ? (
          <Box display="flex" flexDirection="column" alignItems="center">
            <SvgIcon component={CheckIcon} color="success" fontSize="huge" />
            <Typography variant="caption2" mt={2} color="common.black">
              Payment was successful.
            </Typography>
          </Box>
        ) : (
          <Box display="flex" flexDirection="column" alignItems="center">
            <SvgIcon
              component={CrossCircleIcon}
              color="error"
              fontSize="huge"
            />
            <Typography variant="caption2" mt={2} color="common.black">
              Payment failed.
            </Typography>
          </Box>
        )}
      </Modal>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setShowSharePage(false);
          navigate(paths.home);
        }}
        title={showSharePage ? "Success!" : modalTitle}
      >
        {showSharePage ? (
          <SuccessAndShare />
        ) : (
          <IfWalletConnected>
            {
              {
                0: <CircularProgress color="black" />,
                1: <WhitelistStage onSuccess={() => setShowSharePage(true)} />,
                2: <WhitelistingFinished />,
                3: candidateInfo?.email_verified ? (
                  <PaymentStage />
                ) : (
                  <WhitelistStage />
                ),
                4: (
                  <Typography variant="body1" color="common.black">
                    🎉 Happy Valentines Day! Drops are coming ...
                  </Typography>
                ),
              }[stageIsLoading ? 0 : stageNumber ?? 0]
            }
          </IfWalletConnected>
        )}
      </Modal>
    </MainLayout>
  );
};
