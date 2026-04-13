/* eslint-disable camelcase */
import {
  Button,
  Box,
  CircularProgress,
  Grid,
  Typography,
  SvgIcon,
} from "@mui/material";
import PropTypes from "prop-types";
import { makeStyles } from "@mui/styles";
import { useState } from "react";
import { useQueryClient } from "react-query";
import { useSnackbar } from "notistack";
import {
  useRewards,
  useMutateRewardClaim,
} from "../../services/api/rewards.service";
import { RewardIcon } from "../../assets/icons";
import { FONT_WEIGHT } from "../../theme";
import { AddressModal } from "../../components/address-modal";

const useRewardCardStyles = makeStyles((theme) => ({
  bgImg: {
    maxWidth: "100%",
    [theme.breakpoints.down("sm")]: {
      maxWidth: 400,
    },
  },
}));

const RewardCard = ({
  code,
  title,
  onClaim,
  isBonus,
  claimable,
  canBeClaimed,
  description,
  nrOfReferrals,
  alreadyClaimed,
}) => {
  const classes = useRewardCardStyles();

  const rewardStatus = (() => {
    if (alreadyClaimed) {
      return "Already Claimed";
    }
    if (canBeClaimed) {
      return "Claim";
    }
    return "Not Reached Yet";
  })({ alreadyClaimed, canBeClaimed });

  return (
    <Box
      mt={2}
      mx={1}
      sx={{
        position: "relative",
        // maxHeight: isBonus ? "initial" : "298px",
        maxHeight: 298,
        border: (theme) =>
          `3px solid ${isBonus ? theme.palette.secondary.main : "transparent"}`,
        borderRadius: 7,
        // ...{ height: isBonus ? 350 : undefined },
        // height: 298,
      }}
    >
      <SvgIcon
        sx={{ position: "absolute", right: 20, bottom: 20, opacity: 0.2 }}
        fontSize="huge"
        color="white"
        component={RewardIcon}
      />
      <Box sx={{ opacity: isBonus ? 0 : 1 }}>
        <img
          className={classes.bgImg}
          src="/assets/reward-card.png"
          srcSet="/assets/reward-card@2x.png 2x"
          alt="reward card"
        />
      </Box>
      <Grid
        container
        flexDirection="column"
        flexWrap="nowrap"
        justifyContent="space-between"
        sx={{
          height: "100%",
          position: "absolute",
          top: 0,
          left: 0,
          boxSizing: "border-box",
        }}
        px={5}
        py={4}
      >
        <Grid item>
          <Typography
            variant="body1"
            sx={{ fontSize: 23, fontWeight: FONT_WEIGHT.REGULAR }}
            color={isBonus ? "secondary" : "common.black"}
          >
            {isBonus ? (
              "Bonus"
            ) : (
              <Box
                sx={{
                  position: "absolute",
                  right: 30,
                  top: 30,
                  fontWeight: FONT_WEIGHT.BOLD,
                  fontSize: 20,
                }}
              >
                {nrOfReferrals} referral{nrOfReferrals > 1 ? "s" : ""}
              </Box>
            )}
          </Typography>
        </Grid>
        <Grid item>
          <Typography
            variant="caption"
            sx={{ fontSize: 21, fontWeight: FONT_WEIGHT.BOLD }}
            color="common.white"
          >
            {title}
          </Typography>
        </Grid>
        <Grid item flexGrow={1}>
          <Typography
            variant="body1"
            sx={{
              fontSize: isBonus ? { sm: 15, xs: 12 } : 20,
              mt: isBonus ? { sm: 3, xs: 1 } : 3,
              fontWeight: FONT_WEIGHT.LIGHT,
            }}
            mt={3}
            color="common.white"
          >
            {description}
          </Typography>
        </Grid>
        <Grid item>
          {claimable && (
            <Button
              onClick={() => onClaim(code)}
              variant={alreadyClaimed ? "secondary" : "contained"}
              sx={{
                ":disabled": {
                  color: "#cccccc",
                },
              }}
              disabled={alreadyClaimed || !canBeClaimed}
            >
              {rewardStatus}
            </Button>
          )}
        </Grid>
      </Grid>
    </Box>
  );
};

RewardCard.propTypes = {
  code: PropTypes.string,
  title: PropTypes.string,
  onClaim: PropTypes.func,
  isBonus: PropTypes.bool,
  claimable: PropTypes.bool,
  canBeClaimed: PropTypes.bool,
  description: PropTypes.string,
  nrOfReferrals: PropTypes.number,
  alreadyClaimed: PropTypes.bool,
};

RewardCard.defaultProps = {
  code: "",
  title: "",
  onClaim: () => {},
  isBonus: false,
  claimable: false,
  canBeClaimed: false,
  description: "",
  nrOfReferrals: 0,
  alreadyClaimed: false,
};

export const RewardsSection = () => {
  const { rewards, isLoading } = useRewards();
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [selectedRewardCode, setSelectedRewardCode] = useState(null);
  const { mutateRewardClaim } = useMutateRewardClaim({
    onSuccess: () => {
      queryClient.invalidateQueries("rewards-list");
      enqueueSnackbar("You've successfully claimed this reward", {
        variant: "success",
      });
    },
    onFail: (err) => enqueueSnackbar(err, { variant: "error" }),
  });

  const handleClaim = (code) => {
    const selectedReward = rewards?.rewards.find(
      (reward) => reward.code === code
    );
    if (selectedReward?.postal_address_required && selectedAddressId === null) {
      setAddressModalOpen(true);
    } else {
      const rewardCode = selectedRewardCode;
      const addressId = selectedAddressId;
      mutateRewardClaim({
        rewardCode,
        addressId,
      });
      setSelectedAddressId(null);
      setSelectedRewardCode(null);
    }
  };

  const handleAddressSelect = (addressId) => {
    setSelectedAddressId(addressId);
    setAddressModalOpen(false);
    handleClaim(selectedRewardCode);
  };
  const createClaimHandler = (code) => () => {
    setSelectedRewardCode(code);
    handleClaim(code);
  };
  if (isLoading) {
    return <CircularProgress />;
  }
  if (rewards.length < 1) {
    return null;
  }

  return (
    <Box mt={8}>
      <AddressModal
        onSelect={handleAddressSelect}
        isOpen={addressModalOpen}
        onClose={() => setAddressModalOpen(false)}
      />
      <Grid container spacing={{ sm: 0, md: 2, lg: 2, xl: 2, xs: 0 }}>
        <Grid item xs="auto">
          <SvgIcon color="white" fontSize="large" component={RewardIcon} />
        </Grid>
        <Grid item xs>
          <Typography
            variant="body2"
            sx={{ fontWeight: FONT_WEIGHT.BOLD, fontSize: 17 }}
          >
            Rewards
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: {
                md: "flex-start",
                lg: "center",
                sm: "flex-start",
                xs: "flex-start",
                xl: "center",
              },
              width: "100%",
              flexWrap: "nowrap",
            }}
          >
            <Typography variant="body2" color="secondary">
              Referrals Completed:{" "}
            </Typography>
            <Typography variant="body2" ml={1}>
              {rewards.nr_referrals}
            </Typography>
          </Box>
          <Box
            sx={{ mt: 5, display: "flex", flexWrap: "wrap", maxWidth: "100vw" }}
          >
            {rewards &&
              rewards.rewards.map(
                ({
                  title,
                  description,
                  args,
                  claimable,
                  procedure,
                  code,
                  already_claimed,
                  can_be_claimed,
                }) => (
                  <RewardCard
                    key={code}
                    code={code}
                    isBonus={procedure === "isBonus"}
                    title={title}
                    claimable={claimable}
                    nrOfReferrals={args}
                    description={description}
                    alreadyClaimed={already_claimed}
                    canBeClaimed={can_be_claimed}
                    onClaim={createClaimHandler(code)}
                  />
                )
              )}
          </Box>
        </Grid>
      </Grid>
      <Typography
        mt={5}
        sx={{ textAlign: "center", fontWeight: FONT_WEIGHT.REGULAR }}
        variant="body1"
      >
        Rewards are awarded one-time only.
      </Typography>
    </Box>
  );
};
