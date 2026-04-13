import { Grid, IconButton, SvgIcon, Typography } from "@mui/material";
import { useSnackbar } from "notistack";
import {
  CheckIcon,
  FacebookIcon,
  ShareIcon,
  TwitterIcon,
} from "../../../assets/icons";

const POST_TEXT = "Hey look at this ArtDrop I just signed up for: ";
const SHARED_URL = "https://belvedere-the-kiss-art-drop-dev.arteq.auction/";

const socialMedias = [
  {
    title: "twitter",
    url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      POST_TEXT + SHARED_URL
    )}`,
    icon: TwitterIcon,
  },
  {
    title: "facebook",
    url: `https://www.facebook.com/sharer/sharer.php?u=${SHARED_URL}&quote=${POST_TEXT}`,
    icon: FacebookIcon,
  },
];

export const SuccessAndShare = () => {
  const { enqueueSnackbar } = useSnackbar();
  const handleNativeShare = async () => {
    if ("share" in window.navigator) {
      window.navigator.share({
        url: SHARED_URL,
        text: POST_TEXT,
        title: "The Kiss ArtDrop",
      });
    } else if ("clipboard" in window.navigator) {
      try {
        await window.navigator.clipboard.writeText(`${POST_TEXT}${SHARED_URL}`);
        enqueueSnackbar("Copied to your clipboard!");
      } catch (err) {
        // eslint-disable-next-line no-console
        console.log(err);
      }
    }
  };
  return (
    <>
      <SvgIcon
        fontSize="huge"
        sx={{ display: "block", margin: "0 auto", mb: 4 }}
        component={CheckIcon}
        color="success"
      />
      <Typography variant="body1" color="common.black">
        Your request has been submitted, you will receive an email regarding the
        next steps.
      </Typography>
      <Typography variant="body1" mt={2} mb={1.5} color="common.black">
        Meanwhile, you can share your experience:
      </Typography>
      <Grid container justifyContent="left" spacing={3}>
        {socialMedias.map(({ url, title, icon }) => (
          <Grid item key={url}>
            <IconButton component="a" href={url} title={title}>
              <SvgIcon fontSize="large" color="black" component={icon} />
            </IconButton>
          </Grid>
        ))}
        <Grid item>
          <IconButton onClick={handleNativeShare}>
            <SvgIcon fontSize="large" color="black" component={ShareIcon} />
          </IconButton>
        </Grid>
      </Grid>
    </>
  );
};
