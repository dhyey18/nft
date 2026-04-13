import { CircularProgress, Grid, Typography } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useNavigate, useParams } from "react-router-dom";
import { MainLayout } from "../components/main-layout";
import { useDedicationReference } from "../services/api/token.service";

const useStyles = makeStyles({
  dropImage: {
    position: "relative",
    zIndex: 10,
    marginBottom: 350,
  },
  goldenEnvelop: {
    position: "absolute",
    top: 410,
    right: -12,
  },
});

export const DedicationsPage = () => {
  const { reference } = useParams();
  const classes = useStyles();
  const { dedication, isLoading } = useDedicationReference(reference);
  const navigate = useNavigate();

  if (!isLoading && !dedication) {
    navigate("/");
  }

  if (isLoading) {
    return <CircularProgress color="secondary" />;
  }

  return (
    <MainLayout>
      <Grid container sx={{ p: 5 }} spacing={5}>
        <Grid item sm align="right" sx={{ position: "relative" }}>
          <img
            width="584"
            alt="A drop of The kiss"
            className={classes.dropImage}
            src={dedication?.tokenInfo?.tokenURIData?.image}
          />
          <img
            className={classes.goldenEnvelop}
            src="/assets/envelop.png"
            srcSet="/assets/envelop@2x.png 2x"
            alt="Golden Envelop"
          />
          <br />
        </Grid>
        <Grid item sm>
          <Typography variant="body2" sx={{ mt: 5 }} color="secondary">
            from:{" "}
          </Typography>
          <Typography variant="caption" color="secondary">
            {dedication.from}
          </Typography>
          <br />
          <Typography variant="body2" color="secondary">
            to:{" "}
          </Typography>
          <Typography variant="caption" color="secondary">
            {dedication.to}
          </Typography>
          <br />
          <br />
          <Typography variant="body1_5" color="secondary">
            {dedication.message}
          </Typography>
        </Grid>
      </Grid>
    </MainLayout>
  );
};
