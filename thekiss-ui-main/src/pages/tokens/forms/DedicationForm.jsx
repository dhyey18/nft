/* eslint-disable camelcase */
import { useState } from "react";
import PropTypes from "prop-types";
import {
  Box,
  Button,
  Collapse,
  FormControlLabel,
  Grid,
  IconButton,
  SvgIcon,
  TextField,
  Typography,
} from "@mui/material";
import { makeStyles } from "@mui/styles";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSnackbar } from "notistack";
import { useSkeptic } from "@arteq-tech/skeptic-connect";
import { LoginLogoutButton } from "../../../components/main-layout/LoginLogoutButton";
import { dedicationSchema } from "./dedication-form.schema";
import {
  useDedication,
  // useDeleteDedication,
  useMutateDedication,
  useMutateMyTokenSettings,
  useMyTokenSettings,
} from "../../../services/api/token.service";
import { BackIcon } from "../../../assets/icons";
import { TOKEN_FORM } from "../constants";
import { SuccessAndShare } from "./SuccessAndShare";

const useStyles = makeStyles((theme) => ({
  customInputs: {
    marginBottom: theme.spacing(3),
    marginTop: theme.spacing(2),

    "& .MuiInput-input": {
      color: theme.palette.common.white,
    },
    "& .MuiInputLabel-root": {
      color: theme.palette.common.white,
    },
    "& .MuiInput-root:after": {
      borderBottomColor: theme.palette.secondary.main,
    },
    "& .MuiInput-root:before": {
      borderBottomColor: theme.palette.secondary.dark,
    },
    "& .MuiInput-root:hover:before": {
      borderBottomColor: theme.palette.secondary.dark,
    },
    "& .MuiFormHelperText-root": {
      color: theme.palette.secondary.main,
    },
  },
}));

export const DedicationForm = ({ tokenID, goToForm }) => {
  const { enqueueSnackbar } = useSnackbar();
  const { isWalletConnected } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success" }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: "error" }),
  });

  const [dedicationReference, setDedicationReference] = useState(null);
  const classes = useStyles();
  const {
    control,
    setValue,
    watch,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      from: "",
      to: "",
      is_public: false,
      message: "",
      title: "",
      first_name: "",
      last_name: "",
      middle_name: "",
      include_in_searches: false,
    },
    resolver: yupResolver(dedicationSchema),
  });
  const isPublic = watch("is_public");
  // const { deleteDedication } = useDeleteDedication();
  const { myTokenSettings } = useMyTokenSettings({
    enabled: isWalletConnected,
    retry: false,
    refetchOnWindowFocus: false,
    select: (res) => res.results.profileInfo,
    onSuccess: ({
      title,
      first_name,
      middle_name,
      last_name,
      include_in_searches,
    }) => {
      Object.entries({
        title,
        first_name,
        middle_name,
        last_name,
        include_in_searches,
      })
        .filter(([, value]) => Boolean(value))
        .forEach(([key, value]) => setValue(key, value));
    },
  });
  useDedication(tokenID, {
    retry: 0,
    enabled: isWalletConnected,
    refetchOnWindowFocus: false,
    onSuccess: (dedication) => {
      setValue("to", dedication.to);
      setValue("from", dedication.from);
      setValue("email", dedication.email);
      setValue("message", dedication.message);
      setValue("is_public", dedication.is_public);
    },
  });
  const { mutateDedication } = useMutateDedication(tokenID, {
    onSuccess: ({ results }) => {
      setDedicationReference(results.reference);
    },
    onError: () => {
      enqueueSnackbar("Something went wrong, please try again", {
        variant: "error",
      });
    },
  });
  const { mutateMyTokenSettings } = useMutateMyTokenSettings({
    onSuccess: () => {
      mutateDedication(getValues());
    },
    onError: () => {
      enqueueSnackbar("Something went wrong, please try again", {
        variant: "error",
      });
    },
  });

  if (!isWalletConnected) {
    return (
      <Box px={5}>
        <Typography variant="h4">
          <IconButton onClick={() => goToForm(TOKEN_FORM.DETAILS)}>
            <SvgIcon component={BackIcon} color="white" />
          </IconButton>{" "}
          Please connect your wallet to continue
        </Typography>
        <Typography variant="body1" mb={5}>
          If you want to dedicate this piece, you must log in with the same
          wallet that you own this piece in.
        </Typography>
        <LoginLogoutButton />
      </Box>
    );
  }

  if (dedicationReference) {
    return (
      <SuccessAndShare goToForm={goToForm} reference={dedicationReference} />
    );
  }

  return (
    <Box px={5}>
      <Typography variant="h4" sx={{ fontSize: 45 }}>
        <IconButton onClick={() => goToForm(TOKEN_FORM.DETAILS)}>
          <SvgIcon component={BackIcon} color="white" />
        </IconButton>{" "}
        You have the option to dedicate your “THE KISS” NFT by Gustav Klimt to a
        beloved one.
      </Typography>
      <Typography mt={3} variant="body1">
        Fill in your dedication here and send it virtually to your beloved one
      </Typography>
      <form>
        <fieldset readOnly={!myTokenSettings}>
          <Controller
            as={TextField}
            control={control}
            name="from"
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                variant="standard"
                label="Enter your name here"
                className={classes.customInputs}
                helperText={errors?.from?.message}
              />
            )}
          />
          <Controller
            as={TextField}
            control={control}
            name="to"
            render={({ field }) => (
              <TextField
                {...field}
                className={classes.customInputs}
                variant="standard"
                helperText={errors?.to?.message}
                label="Enter name of the recipient"
              />
            )}
          />
          <Controller
            as={TextField}
            control={control}
            name="email"
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                className={classes.customInputs}
                variant="standard"
                helperText={errors?.email?.message}
                label="Enter the e-mail address of the recipient"
              />
            )}
          />
          <Controller
            as={TextField}
            control={control}
            name="message"
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                helperText={
                  errors?.message?.message ?? "Maximum of 600 characters"
                }
                className={classes.customInputs}
                variant="standard"
                error={errors?.message}
                label="Write your personal note"
              />
            )}
          />
          <FormControlLabel
            control={
              <Controller
                name="is_public"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="checkbox"
                    style={{ marginRight: "15px" }}
                    checked={field.value}
                    onChange={(e) => field.onChange(e.target.checked)}
                  />
                )}
              />
            }
            label="Show my dedication on Belvedere Public Screen and on thekiss.art/search"
          />
          <br />
        </fieldset>
      </form>
      {isPublic && !myTokenSettings?.include_in_searches && (
        <form>
          <fieldset readOnly={!myTokenSettings}>
            <FormControlLabel
              control={
                <Controller
                  name="include_in_searches"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="checkbox"
                      checked={field.value}
                      style={{ marginRight: "15px" }}
                      onChange={(e) => field.onChange(e.currentTarget.checked)}
                    />
                  )}
                />
              }
              label="Show my name &amp; token info on Belvedere Museum Public Screen"
            />
            <Collapse in={watch("include_in_searches")}>
              <Grid container spacing={3} mt={1} mb={2}>
                <Grid item sm={4}>
                  <Controller
                    as={TextField}
                    control={control}
                    name="title"
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        variant="standard"
                        label="Title"
                        className={classes.customInputs}
                        helperText={errors?.from?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item md={8} />
                <Grid item sm={4}>
                  <Controller
                    as={TextField}
                    control={control}
                    name="first_name"
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        variant="standard"
                        label="First Name"
                        className={classes.customInputs}
                        helperText={errors?.from?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item sm={4}>
                  <Controller
                    as={TextField}
                    control={control}
                    name="middle_name"
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        variant="standard"
                        label="Middle Name"
                        className={classes.customInputs}
                        helperText={errors?.from?.message}
                      />
                    )}
                  />
                </Grid>
                <Grid item sm={4}>
                  <Controller
                    as={TextField}
                    control={control}
                    name="last_name"
                    render={({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        variant="standard"
                        label="Last Name"
                        className={classes.customInputs}
                        helperText={errors?.from?.message}
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </Collapse>
          </fieldset>
        </form>
      )}
      <Button
        disabled={!myTokenSettings}
        onClick={
          isPublic && !myTokenSettings?.include_in_searches
            ? handleSubmit(mutateMyTokenSettings)
            : handleSubmit(mutateDedication)
        }
        sx={{ mt: 5 }}
        variant="primary"
      >
        Confirm
      </Button>
      {/* <Button
        onClick={() => deleteDedication(tokenID)}
        variant="secondary"
        sx={{ mt: 3 }}
      >
        Delete
      </Button> */}
    </Box>
  );
};

DedicationForm.propTypes = {
  tokenID: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  goToForm: PropTypes.func,
};

DedicationForm.defaultProps = {
  goToForm: () => {},
};
