/* eslint-disable camelcase */
/* eslint-disable no-nested-ternary */
/* eslint-disable no-unsafe-optional-chaining */
import {
  Box,
  Button,
  CircularProgress,
  FormControlLabel,
  Grid,
  TextField,
  Typography,
  SvgIcon,
  IconButton,
  Collapse,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useCallback, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useSnackbar } from "notistack";
import { useSkeptic } from "@arteq-tech/skeptic-connect";
import { QRCodeSVG } from "qrcode.react";
import {
  DownloadIcon,
  ShareIcon,
  FacebookIcon,
  RedditIcon,
  TwitterIcon,
} from "../../assets/icons";
import { LoginLogoutButton } from "../../components/main-layout/LoginLogoutButton";
import { MainLayout } from "../../components/main-layout/main-layout";
import {
  useMutateMyTokenSettings,
  useMyTokens,
  useMyTokenSettings,
  useTokenOrdinals,
} from "../../services/api/token.service";
import { COCOLIGHT, FONT_WEIGHT } from "../../theme";
import { myTokensSchema } from "./my-token-forms.schema";
import { useStyles } from "./my-tokens.styles";
import UsersSvg from "../../assets/images/users.svg";
import { ReactComponent as CopySvg } from "../../assets/images/copy.svg";
import { TicketVoucher } from "./TicketVoucher";

export const MyTokensPage = () => {
  const classes = useStyles();
  const { enqueueSnackbar } = useSnackbar();
  const ownerInfoContainerRef = useRef();
  const { isWalletConnected, account } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success" }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: "error" }),
  });

  const { mutateMyTokenSettings } = useMutateMyTokenSettings({
    onError: () => {
      enqueueSnackbar("Changes not saved!", { variant: "error" });
    },
    onSuccess: () =>
      enqueueSnackbar("Your changes are saved.", { variant: "success" }),
  });
  const {
    control,
    setValue,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: "",
      first_name: "",
      middle_name: "",
      last_name: "",
      include_in_searches: false,
    },
    resolver: yupResolver(myTokensSchema),
  });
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
        ?.filter(([, value]) => Boolean(value))
        ?.forEach(([key, value]) => setValue(key, value));
    },
  });
  const { myTokens, isLoading } = useMyTokens(account, {
    enabled: isWalletConnected && Boolean(account),
  });
  const { tokenOrdinals } = useTokenOrdinals(
    myTokens?.map((t) => t.token_id),
    {
      enabled: Boolean(myTokens?.length),
    }
  );

  const copyToClipboard = (text) => () => {
    navigator.clipboard.writeText(text).then(
      () => {
        enqueueSnackbar("Copied to clipboard!", { variant: "success" });
      },
      () => {
        enqueueSnackbar("Couldn't copy to clipboard.", { variant: "error" });
      }
    );
  };
  const svgRef = useRef();

  function downloadBlob(blob, filename) {
    const objectUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => URL.revokeObjectURL(objectUrl), 5000);
  }

  const downloadSVG = useCallback(() => {
    const content = svgRef?.current.children[0].innerHTML;
    const contentWithSvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" height="128" width="128" viewBox="0 0 29 29">
	${content}
	</svg>`;
    const blob = new Blob([contentWithSvg], { type: "image/svg+xml" });
    downloadBlob(blob, `qrcode-${Math.random()}.svg`);
  }, []);

  return (
    <MainLayout>
      <img
        className={classes.topImage}
        src="/assets/small-derkuss.png"
        srcSet="/assets/small-derkuss@2x.png 2x"
        alt="small derkuss"
      />
      {!isWalletConnected ? (
        <Box sx={{ p: 5 }}>
          <Typography
            variant="caption"
            sx={{ mb: 5, display: "block" }}
            color="common.white"
          >
            Please login to see your tokens
          </Typography>
          <LoginLogoutButton />
        </Box>
      ) : (
        <Box
          sx={{
            px: {
              md: 3,
              xl: 1,
              lg: 1,
              sm: 3,
              xs: 0.5,
            },
            maxWidth: 1200,
            width: "100%",
            margin: "0 auto 250px",
          }}
          display="flex"
          flexDirection="column"
          alignItems="stretch"
        >
          <Typography variant="h4" mt={10} mb={4}>
            My Tokens
          </Typography>
          {isLoading ? (
            <CircularProgress color="secondary" />
          ) : (
            <>
              {myTokens?.length > 0 && (
                <form onSubmit={handleSubmit(mutateMyTokenSettings)}>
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
                            onChange={(e) =>
                              field.onChange(e.currentTarget.checked)
                            }
                          />
                        )}
                      />
                    }
                    label="Show my name & token info on Belvedere Museum Public Screen and on thekiss.art/search"
                  />
                  <Collapse
                    container={ownerInfoContainerRef.current}
                    in={watch("include_in_searches")}
                  >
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
                  <Box mt={5}>
                    <Button type="submit" variant="secondary">
                      Save
                    </Button>
                  </Box>
                </form>
              )}
              <Grid container sx={{ py: 2, px: 5, mt: 1 }} spacing={8}>
                <Grid item>
                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: COCOLIGHT,
                      fontWeight: FONT_WEIGHT.BOLD,
                      fontSize: 17,
                    }}
                  >
                    #
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: COCOLIGHT,
                      fontWeight: FONT_WEIGHT.BOLD,
                      fontSize: 17,
                    }}
                  >
                    Token Number
                  </Typography>
                </Grid>
              </Grid>
              {myTokens?.map((token, i) => (
                <Box key={token.token_id} className={classes.tokenRow}>
                  <Grid
                    container
                    key={token.token_uri}
                    spacing={8}
                    alignItems="center"
                  >
                    <Grid item>
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: COCOLIGHT,
                          fontWeight: FONT_WEIGHT.BOLD,
                          fontSize: 17,
                        }}
                        color="common.black"
                      >
                        {i + 1}.
                      </Typography>
                    </Grid>
                    <Grid item>
                      <Typography
                        variant="body1"
                        sx={{
                          fontFamily: COCOLIGHT,
                          fontWeight: FONT_WEIGHT.BOLD,
                          fontSize: 17,
                        }}
                        color="common.black"
                      >
                        {tokenOrdinals?.[i]
                          ? `#${tokenOrdinals?.[i]}`
                          : token.metadata.attributes[0].value}
                      </Typography>
                    </Grid>
                    <Grid item sx={{ marginLeft: "auto" }}>
                      <Button
                        component={Link}
                        variant="contained"
                        disabled={tokenOrdinals?.[i] === 0}
                        to={`/tokens/${tokenOrdinals?.[i]}`}
                      >
                        view
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              ))}
              <Box className={classes.tokenRowEmpty}>
                <Grid container spacing={8} alignItems="center">
                  <Grid item>
                    <Typography
                      variant="body1"
                      sx={{
                        fontFamily: COCOLIGHT,
                        fontWeight: FONT_WEIGHT.BOLD,
                        fontSize: 17,
                      }}
                    >
                      {(myTokens?.length || 0) + 1}.
                    </Typography>
                  </Grid>
                  <Grid item sx={{ marginLeft: "auto" }}>
                    <Button
                      variant="link2"
                      component={Link}
                      sx={{ px: 3 }}
                      to="/"
                    >
                      Buy {myTokens?.length > 0 ? "more" : ""}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </>
          )}
          <TicketVoucher />
          <Grid container spacing={2} mt={5}>
            <Grid item xs="auto">
              <img src={UsersSvg} alt="User Icon" />
            </Grid>
            <Grid item xs>
              <Typography
                variant="body2"
                sx={{ fontWeight: FONT_WEIGHT.BOLD, fontSize: 17, mb: 5 }}
              >
                Referral
              </Typography>
            </Grid>
            <Grid container pl={2}>
              <Grid
                container
                spacing={3}
                sx={{ justifyContent: { xs: "center", sm: "flex-start" } }}
              >
                <Grid item md="auto">
                  <div ref={svgRef}>
                    <QRCodeSVG
                      className={classes.qrcode}
                      value={`https://thekiss.art/?ref=${myTokenSettings?.referral_code}`}
                      size={720}
                    />
                    <br />
                    <br />
                    <Button
                      variant="secondary"
                      onClick={downloadSVG}
                      target="_blank"
                      fullWidth
                      mt={1}
                      startIcon={
                        <SvgIcon
                          mr={2}
                          color="white"
                          component={DownloadIcon}
                        />
                      }
                    >
                      Download QRCode
                    </Button>
                  </div>
                </Grid>
                <Grid item sm>
                  <Grid container mt={1} alignItems="flex-end">
                    <Typography variant="h6" color="common.white">
                      Share your referral code
                    </Typography>
                    <Grid container spacing={1} mt={1} mb={2}>
                      <Grid item>
                        <IconButton
                          component="a"
                          target="_blank"
                          href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                            `https://thekiss.art/?ref=${myTokenSettings?.referral_code}`
                          )}&t=Thekiss`}
                        >
                          <SvgIcon color="white" component={FacebookIcon} />
                        </IconButton>
                      </Grid>
                      <Grid item>
                        <IconButton
                          component="a"
                          target="_blank"
                          href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                            `https://thekiss.art/?ref=${myTokenSettings?.referral_code}`
                          )}&t=Thekiss`}
                        >
                          <SvgIcon color="white" component={TwitterIcon} />
                        </IconButton>
                      </Grid>
                      <Grid item>
                        <IconButton
                          target="_blank"
                          component="a"
                          href={`https://www.reddit.com/submit?url=${encodeURIComponent(
                            `https://thekiss.art/?ref=${myTokenSettings?.referral_code}`
                          )}&t=Thekiss`}
                        >
                          <SvgIcon color="white" component={RedditIcon} />
                        </IconButton>
                      </Grid>
                      {"share" in navigator && (
                        <Grid item>
                          <IconButton
                            target="_blank"
                            onClick={() =>
                              navigator?.share?.({
                                url: `https://thekiss.art/?ref=${myTokenSettings?.referral_code}`,
                              })
                            }
                          >
                            <SvgIcon color="white" component={ShareIcon} />
                          </IconButton>
                        </Grid>
                      )}
                    </Grid>
                  </Grid>
                  <Grid item>
                    <TextField
                      fullWidth
                      variant="standard"
                      onChange={() => {}}
                      sx={{ maxWidth: "100%", width: 380 }}
                      label="Referral URL"
                      className={classes.customInputs}
                      helperText={errors?.from?.message}
                      InputProps={{
                        endAdornment: myTokenSettings?.referral_code ? (
                          <IconButton
                            variat="text"
                            onClick={copyToClipboard(
                              `https://thekiss.art/?ref=${myTokenSettings?.referral_code}`
                            )}
                            sx={{
                              color: (theme) => theme.palette.secondary.main,
                            }}
                          >
                            <CopySvg />
                          </IconButton>
                        ) : null,
                      }}
                      value={
                        myTokenSettings?.referral_code
                          ? `https://thekiss.art/?ref=${myTokenSettings?.referral_code}`
                          : ""
                      }
                    />
                  </Grid>
                  <Grid
                    item
                    sx={{ ml2: { lg: 5, md: 2, sm: 2, xs: 0 }, mt: 3 }}
                  >
                    <TextField
                      fullWidth
                      sx={{ maxWidth: "100%", width: 160 }}
                      variant="standard"
                      label="Referral Code"
                      className={classes.customInputs}
                      helperText={errors?.from?.message}
                      InputProps={{
                        endAdornment: myTokenSettings?.referral_code ? (
                          <IconButton
                            variat="text"
                            onClick={copyToClipboard(
                              myTokenSettings?.referral_code
                            )}
                            sx={{
                              color: (theme) => theme.palette.secondary.main,
                            }}
                          >
                            <CopySvg />
                          </IconButton>
                        ) : null,
                      }}
                      value={myTokenSettings?.referral_code ?? ""}
                    />
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
      )}
    </MainLayout>
  );
};
