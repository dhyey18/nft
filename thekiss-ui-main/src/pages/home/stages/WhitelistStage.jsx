import {
  Button,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Grid,
  SvgIcon,
  TextField,
  Typography,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import PropTypes from "prop-types";
import { yupResolver } from "@hookform/resolvers/yup";
import { useEffect, useState } from "react";
import { useSnackbar } from "notistack";
import { useQueryClient } from "react-query";
import { useSkeptic } from "@arteq-tech/skeptic-connect";
import { registerSchema } from "./whitelist-form.schema";
import { CheckIcon } from "../../../assets/icons";
import { IfCountdown } from "../../../components/if-countdown/IfCountdown";
import { useEmailMutation } from "../../../services/api/email.service";
import {
  useCandidateInfo,
  useWhitelistMutation,
} from "../../../services/api/whitelist.service";
import { GTM_EVENT } from "../../../config/gtm-events";

export const WhitelistStage = ({ onSuccess }) => {
  const [verificationCode, setVerificationCode] = useState(null);
  const { enqueueSnackbar } = useSnackbar();
  const [isAcceptedMarketingEmails, setIsAcceptedMarketingEmails] =
    useState(false);
  const {
    emailVerificationRetryDue,
    sendEmailVerificationCode,
    verifyEmailVerificationCode,
  } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "succes" }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: "error" }),
  });

  const { mutate: setEmail } = useEmailMutation({
    onSuccess: sendEmailVerificationCode,
    onError: () => enqueueSnackbar("Cannot set email", { variant: "error" }),
  });
  const {
    watch,
    control,
    register,
    setValue,
    setError,
    getValues,
    clearErrors,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      desired_nr_drops: 0,
      accept_marketing_emails: false,
    },
    resolver: yupResolver(registerSchema),
  });
  const queryClient = useQueryClient();
  const { candidateInfo: presetValues, isLoading: presetValuesLoading } =
    useCandidateInfo({
      cacheTime: Infinity,
      refetchOnWindowFocus: false,
    });
  const { sendWhitelist, isLoading: whitelistMutationLoading } =
    useWhitelistMutation({
      onError: (err) => {
        const status = err?.response?.status;
        const message = err?.response?.data?.message;
        if (Boolean(status) && Boolean(message)) {
          enqueueSnackbar(message);
        }
      },
      onSuccess: () => {
        queryClient.invalidateQueries("candidate-info");
        enqueueSnackbar("Your request has been successfully received!", {
          variant: "success",
        });
        onSuccess?.();
      },
    });

  const handleSendEmailVerificationCode = async () => {
    const email = getValues("email");
    if (!email) {
      setError("email", {
        type: "manual",
        message: "Please enter your email first.",
      });
      return;
    }
    clearErrors("email");
    setEmail({ email });
  };

  const handleVerificationCode = () => {
    if (verificationCode && verificationCode.length > 0) {
      verifyEmailVerificationCode(
        {
          code: verificationCode,
          isEmailMarketingAllowed: isAcceptedMarketingEmails,
        },
        () => {
          queryClient.invalidateQueries("candidate-info");
        }
      );
    }
  };

  useEffect(() => {
    if (presetValues?.email) {
      setValue("email", presetValues.email);
    }
    if (
      presetValues?.desired_nr_drops &&
      presetValues?.desired_nr_drops !== -1
    ) {
      setValue("desired_nr_drops", presetValues.desired_nr_drops);
    }
  }, [presetValues?.email, presetValues?.desired_nr_drops]);

  const handleSubmitIfEmailVerified = (...args) => {
    if (!presetValues.email_verified) {
      enqueueSnackbar("Please verify the email first", { variant: "warning" });
    } else {
      sendWhitelist(...args);
    }
  };

  const isLoading = whitelistMutationLoading || presetValuesLoading;
  const emailInputAdornment = presetValues?.email_verified ? (
    <SvgIcon color="success" component={CheckIcon} title="Email is verified" />
  ) : (
    <IfCountdown due={emailVerificationRetryDue}>
      <Button
        variant="primary"
        onClick={handleSendEmailVerificationCode}
        sx={{ whiteSpace: "nowrap", ml: 1 }}
      >
        Send Code
      </Button>
    </IfCountdown>
  );

  const emitGTMEvent = () => {
    try {
      window?.dataLayer?.push({ event: GTM_EVENT.whitelist_submit_clicked });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(handleSubmitIfEmailVerified)}>
      {isLoading ? (
        <CircularProgress />
      ) : (
        <>
          <Controller
            as={TextField}
            control={control}
            name="email"
            render={({ field }) => (
              <TextField
                {...field}
                required
                fullWidth
                label="Email Address"
                error={Boolean(errors.email)}
                disabled={Boolean(presetValues?.email_verified)}
                InputProps={{ endAdornment: emailInputAdornment }}
                helperText={
                  errors?.email?.message ?? "Please verify your email first"
                }
              />
            )}
          />

          {!presetValues?.email_verified && (
            <Grid container spacing={2} mt={1} alignItems="center">
              <Grid item xs={12}>
                {presetValues?.accept_marketing_emails || (
                  <FormControlLabel
                    label={
                      <Typography variant="tiny" color="common.black">
                        I hereby agree to receiving information about products
                        and services from the Belvedere. You may withdraw your
                        consent at any time by sending an e-mail to
                        “support@thekiss.art”. Such withdrawal has no effect on
                        the processing of personal data based on consent prior
                        to you withdrawal. For more information, please see our{" "}
                        <a
                          href="/s/privacy.html"
                          target="_blank"
                          rel="noreferrer"
                        >
                          privacy policy
                        </a>
                      </Typography>
                    }
                    sx={{
                      ".MuiFormControlLabel-label": {
                        color: (theme) => theme.palette.common.black,
                      },
                    }}
                    control={
                      <Checkbox
                        checked={isAcceptedMarketingEmails}
                        onChange={() =>
                          setIsAcceptedMarketingEmails((was) => !was)
                        }
                      />
                    }
                  />
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  sx={{ my: 2 }}
                  label="Verification code"
                  onChange={(e) => {
                    setVerificationCode(e.currentTarget.value);
                  }}
                />
              </Grid>
              <Grid item>
                <Button
                  sx={{ my: 2 }}
                  onClick={handleVerificationCode}
                  variant="primary"
                >
                  Verify
                </Button>
              </Grid>
            </Grid>
          )}

          {presetValues?.email_verified && (
            <>
              <TextField
                required
                fullWidth
                type="number"
                sx={{ mt: 3 }}
                label="Number of art pieces"
                {...register("desired_nr_drops")}
                error={Boolean(errors.desired_nr_drops)}
                helperText={errors?.desired_nr_drops?.message}
              />
              <Button
                size="large"
                type="submit"
                variant="primary"
                sx={{ mt: 3, py: 1 }}
                onClick={emitGTMEvent}
                disabled={
                  isLoading ||
                  presetValues?.desired_nr_drops === watch("desired_nr_drops")
                }
              >
                {isLoading ? <CircularProgress /> : "Submit"}
              </Button>
            </>
          )}
        </>
      )}
    </form>
  );
};

WhitelistStage.propTypes = {
  onSuccess: PropTypes.func,
};

WhitelistStage.defaultProps = {
  onSuccess: () => {},
};
