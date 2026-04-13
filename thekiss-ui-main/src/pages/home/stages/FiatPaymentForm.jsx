/* eslint-disable no-console */
/* eslint-disable  no-unsafe-optional-chaining */
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
  TextField,
  Grid,
} from "@mui/material";
import PropTypes from "prop-types";
import { useSnackbar } from "notistack";
import { BackIcon } from "../../../assets/icons";
import { useQuote } from "../../../services/api/quote.service";
import { PAYMENT_TYPE } from "./constants";
import { IfCountdown } from "../../../components/if-countdown";
import { useServerNow } from "../../../services/api/time.service";
import { useMutateFiatPaymentId } from "../../../services/api/payment.service";
import { GTM_EVENT } from "../../../config/gtm-events";

export const FiatPaymentForm = ({ onBack, paymentType }) => {
  const unzerRef = useRef(null);
  const [nrDrops, setNrDrops] = useState(1);
  const queryParams = window.location.search
    .slice(1)
    .split("&")
    .map((v) => v.split("="))
    .reduce((acc, curr) => {
      [, acc[curr[0]]] = curr;
      return acc;
    }, {});
  const [referralCode, setReferalCode] = useState(queryParams?.ref);
  const { enqueueSnackbar } = useSnackbar();
  const [isPaying, setIsPaying] = useState(false);
  const [clickedOnPay, setClickedOnPay] = useState(false);
  const {
    quote,
    isFetching,
    refetch: refetchQuote,
  } = useQuote(nrDrops, {
    enabled: !clickedOnPay,
    refetchOnWindowFocus: false,
  });
  const { mutateFiatPaymentId } = useMutateFiatPaymentId({
    onSuccess: (resp) => {
      if (resp.results.redirect_url) {
        window.location.href = resp.results.redirect_url;
      } else {
        enqueueSnackbar("Something went wrong.", { variant: "error" });
        setIsPaying(false);
      }
    },
    onError: (error) => {
      enqueueSnackbar(error.message, { variant: "error" });
      setIsPaying(false);
    },
  });
  const { serverNow } = useServerNow();

  const [kycErrors, setKycErrors] = useState(null);
  const [kycFields, setKycFields] = useState({
    name: "",
    family: "",
  });
  const kycHandler = ({ currentTarget: { name, value } }) =>
    setKycFields((was) => ({ ...was, [name]: value }));
  const quoteHasExpired =
    quote?.generated_at &&
    quote?.valid_until_secs &&
    serverNow > quote?.generated_at + quote?.valid_until_secs;

  const kycHasErrors = () => {
    setKycErrors(null);
    const faultyFields = Object.entries(kycFields)
      .filter(([, value]) => !value)
      .map(([name]) => name);

    faultyFields.forEach((name) =>
      setKycErrors((was) => ({ ...was, [name]: "This field is required" }))
    );

    return faultyFields.length > 1;
  };

  const handleReferralCodeChange = (e) => {
    setReferalCode(e.currentTarget.value);
  };
  const pay = async () => {
    if (kycHasErrors()) {
      return;
    }

    try {
      window?.dataLayer?.push({ event: GTM_EVENT.pay_button_clicked });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
    }

    setClickedOnPay(true);
    setIsPaying(true);
    unzerRef.current
      .createResource()
      .then((result) => {
        mutateFiatPaymentId({
          payment_method_id: result.id,
          method: result.method,
          first_name: kycFields.name,
          last_name: kycFields.family,
          referral_code: referralCode,
          details: {
            card: result.number,
            brand: result.brand,
          },
        });
      })
      .catch((error) => {
        enqueueSnackbar(error.message, { variant: "error" });
        console.log(error);
        setIsPaying(false);
      });
  };

  useEffect(() => {
    if (!unzerRef.current) {
      switch (paymentType) {
        case PAYMENT_TYPE.CREDIT_CARD:
          unzerRef.current = window.unzerInstance.Card();
          unzerRef.current.create("holder", {
            containerId: "card-element-id-holder",
            onlyIframe: false,
          });
          unzerRef.current.create("number", {
            containerId: "card-element-id-number",
            onlyIframe: false,
          });
          unzerRef.current.create("expiry", {
            containerId: "card-element-id-expiry",
            onlyIframe: false,
          });
          unzerRef.current.create("cvc", {
            containerId: "card-element-id-cvc",
            onlyIframe: false,
          });
          break;
        case PAYMENT_TYPE.PAYPAL:
          unzerRef.current = window.unzerInstance.Paypal();
          break;
        case PAYMENT_TYPE.BANK_TRANSFER:
          unzerRef.current = window.unzerInstance.EPS();
          unzerRef.current.create("eps", {
            containerId: "eps-element",
            onlyIframe: false,
          });
          break;
        default:
          break;
      }
    }
    try {
      window?.dataLayer?.push({ event: GTM_EVENT.payment_form_opened });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
    }
  }, [paymentType]);
  const handleNrDropsChange = (e) => {
    setNrDrops(e.target.value);
  };

  return (
    <>
      <Box sx={{ display: "flex" }}>
        <IconButton onClick={onBack} color="black" title="Go back">
          <BackIcon />
        </IconButton>
        <Typography variant="caption2" color="common.black">
          Pay with{" "}
          {paymentType === PAYMENT_TYPE.CREDIT_CARD ? "Credit Card" : ""}
          {paymentType === PAYMENT_TYPE.PAYPAL ? "PayPal" : ""}
          {paymentType === PAYMENT_TYPE.BANK_TRANSFER ? "Bank Transfer" : ""}
        </Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item sm>
          <TextField
            sx={{ mt: 4, mb: 2, width: "100%" }}
            label="Number of tokens to buy"
            type="number"
            value={quote?.nr_drops_to_pay_for || ""}
            onChange={handleNrDropsChange}
            disabled={isFetching || clickedOnPay}
            inputProps={{
              min: 1,
              max: quote?.whitelisted_nr_tokens,
            }}
          />
        </Grid>
        <Grid item sm>
          <TextField
            label="Referral code"
            value={referralCode}
            onChange={handleReferralCodeChange}
            sx={{ mt: 4, mb: 2, width: "100%" }}
            inputProps={{
              min: 1,
              max: quote?.whitelisted_nr_tokens,
            }}
          />
        </Grid>
      </Grid>
      <TableContainer sx={{ mb: 4 }}>
        <Table sx={{ minHeight: 180, position: "relative" }}>
          <TableBody>
            {isFetching ? (
              <TableRow>
                <TableCell>
                  <Box
                    sx={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      position: "absolute",
                      left: 0,
                      top: 0,
                      right: 0,
                      bottom: 0,
                    }}
                  >
                    <CircularProgress color="black" />
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              <>
                <TableRow>
                  <TableCell>
                    <Typography variant="caption">
                      Number of tokens to buy
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption">
                      {quote.nr_drops_to_pay_for} of{" "}
                      {quote.whitelisted_nr_tokens}
                    </Typography>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Typography variant="caption">Price per token</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption">
                      {quote.fiat_price_per_drop} {quote.fiat_currency}
                    </Typography>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <Typography variant="caption" sx={{ fontSize: 20 }}>
                      Total Price
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="caption" sx={{ fontSize: 20 }}>
                      {quote.total_price_in_fiat} {quote.fiat_currency}
                    </Typography>
                  </TableCell>
                </TableRow>
              </>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Grid container spacing={2}>
        <Grid item sm={6} xs={12}>
          <TextField
            name="name"
            fullWidth
            size="small"
            label="First Name"
            error={kycErrors?.name}
            helperText={kycErrors?.name}
            InputProps={{
              onChange: kycHandler,
              value: kycFields.name,
            }}
          />
        </Grid>
        <Grid item sm={6} xs={12}>
          <TextField
            fullWidth
            name="family"
            size="small"
            label="Last Name"
            error={kycErrors?.family}
            helperText={kycErrors?.family}
            InputProps={{
              onChange: kycHandler,
              value: kycFields.family,
            }}
          />
        </Grid>
      </Grid>
      <form id="payment-form" className="unzerUI form" noValidate="">
        <div className="field">
          <div id="card-element-id-holder" className="unzerInput">
            <div className="field required">
              <div className="unzerUI compact error message" />
            </div>
          </div>
        </div>
        <div className="field">
          <div id="card-element-id-number" className="unzerInput">
            <div className="field required">
              <div className="unzerUI compact error message" />
            </div>
          </div>
        </div>
        <div className="two fields">
          <div className="field ten wide">
            <div id="card-element-id-expiry" className="unzerInput">
              <div className="field required">
                <div className="unzerUI compact error message">Required</div>
              </div>
            </div>
          </div>
          <div className="field six wide">
            <div id="card-element-id-cvc" className="unzerInput">
              <div className="field required">
                <div className="unzerUI compact error message">Required</div>
              </div>
            </div>
          </div>
          <div className="field">
            <div id="paypal-element-email" className="unzerInput">
              <div className="field required">
                <div className="unzerUI compact error message" />
              </div>
            </div>
          </div>
        </div>
        <div id="eps-element" className="unzerInput">
          <div className="field required">
            <div className="unzerUI compact error message" />
          </div>
        </div>
        <p id="error-holder" style={{ color: "#d0021b" }} />
      </form>
      <Typography variant="body2" display="inline" color="common.black">
        Remaining time to fulfill the transaction:{" "}
      </Typography>
      <Typography variant="caption" color="common.black">
        <IfCountdown due={quote?.generated_at + quote?.valid_until_secs}>
          <Alert severity="error" sx={{ my: 2 }}>
            Price qoute expired!
          </Alert>
          <Button variant="primary" onClick={refetchQuote}>
            Refresh
          </Button>
        </IfCountdown>
      </Typography>
      <br />
      <Button
        size="large"
        onClick={pay}
        variant="primary"
        sx={{ mt: 3, py: 1 }}
        disabled={isFetching || quoteHasExpired}
      >
        {isPaying && <CircularProgress color="black" />}
        {!isPaying && <>Pay</>}
      </Button>
      <Typography
        mt={2}
        display="blocK"
        variant="footerlink"
        color="common.black"
      >
        With your payment you agree to our terms of services and privacy policy.
        They can be found at{" "}
        <a href="https://thekiss.art/s/TOS.html">Terms of Service</a>
        and <a href="https://thekiss.art/s/privacy.html">Privacy Policy</a>
      </Typography>
    </>
  );
};

FiatPaymentForm.propTypes = {
  paymentType: PropTypes.oneOf([
    PAYMENT_TYPE.CREDIT_CARD,
    PAYMENT_TYPE.PAYPAL,
    PAYMENT_TYPE.BANK_TRANSFER,
  ]).isRequired,
  onBack: PropTypes.func.isRequired,
};
