/* eslint-disable no-unsafe-optional-chaining */
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import Web3 from "web3";

import { useSnackbar } from "notistack";
import { useSkeptic } from "@arteq-tech/skeptic-connect";
import { IfCountdown } from "../../../components/if-countdown";
import { BackIcon } from "../../../assets/icons";
import { useQuote } from "../../../services/api/quote.service";
import { reserveDropABI } from "./constants";
import { useMutateTxHash } from "../../../services/api/payment.service";
import { useServerNow } from "../../../services/api/time.service";
import { GTM_EVENT } from "../../../config/gtm-events";

export const CryptoPaymentForm = ({ onBack }) => {
  const [txHash, setTxHash] = useState("");
  const [nrDrops, setNrDrops] = useState(1);
  const { enqueueSnackbar } = useSnackbar();
  const queryParams = window.location.search
    .slice(1)
    .split("&")
    .map((v) => v.split("="))
    .reduce((acc, curr) => {
      [, acc[curr[0]]] = curr;
      return acc;
    }, {});
  const [referralCode, setReferalCode] = useState(queryParams?.ref);
  const { mutateTxHash } = useMutateTxHash();
  const [txError, setTxError] = useState(false);
  const { provider, account } = useSkeptic({
    onSuccess: (msg) => enqueueSnackbar(msg, { variant: "success" }),
    onFail: (msg) => enqueueSnackbar(msg, { variant: "error" }),
  });

  const [clickedOnPay, setClickedOnPay] = useState(false);
  const [txIsInProgress, setTxIsInProgress] = useState(false);
  const {
    quote,
    isFetching,
    refetch: refetchQuote,
  } = useQuote(nrDrops, {
    enabled: !clickedOnPay,
    refetchOnWindowFocus: false,
  });
  const { serverNow } = useServerNow();
  const quoteHasExpired =
    quote?.generated_at &&
    quote?.valid_until_secs &&
    serverNow > quote?.generated_at + quote?.valid_until_secs;

  const onPaymentSuccess = (receivedTxHash) => {
    setTxHash(receivedTxHash);
    mutateTxHash({ txHash: receivedTxHash, referralCode });
  };

  useEffect(() => {
    try {
      window?.dataLayer?.push({ event: GTM_EVENT.payment_form_opened });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
    }
  }, []);

  const handlePay = () => {
    setTxIsInProgress(true);
    setClickedOnPay(true);
    setTxError(false);
    setTxHash("");
    try {
      window?.dataLayer?.push({ event: GTM_EVENT.pay_button_clicked });
    } catch (err) {
      // eslint-disable-next-line no-console
      console.log(err);
    }
    const web3 = new Web3(provider);
    // web3.eth.handleRevert = true;
    const contractObj = new web3.eth.Contract(
      JSON.parse(reserveDropABI),
      window.artDropContract
    );
    const promise = contractObj.methods
      .reserveTokens(Number(quote.nr_drops_to_pay_for))
      .send({
        from: account,
        gasLimit: 1000 * 1000,
        value: web3.utils.toWei(`${quote.total_price_in_crypto}`, "ETHER"),
      });

    promise
      .on("transactionHash", (transactionHash) => {
        onPaymentSuccess(transactionHash);
        setTxIsInProgress(false);
      })
      .on("error", (error) => {
        // eslint-disable-next-line no-console
        console.log(error);
        setTxError(true);
        enqueueSnackbar("Transaction wasn't successful.", { variant: "error" });
        setTxIsInProgress(false);
      })
      .then((receipt) => {
        // eslint-disable-next-line no-console
        console.log({ receipt });
        // onPaymentSuccess(receipt);
        refetchQuote();
        setTxIsInProgress(false);
      })
      .catch((err) => {
        // eslint-disable-next-line no-console
        console.log(err);
        setTxError(true);
        enqueueSnackbar("Transaction wasn't successful.", { variant: "error" });
        setTxIsInProgress(false);
      });
  };

  const handleNrDropsChange = (e) => {
    setNrDrops(e.target.value);
  };

  const handleReferralCodeChange = (e) => {
    setReferalCode(e.currentTarget.value);
  };
  return (
    <>
      <Box sx={{ display: "flex", mb: 3 }}>
        <IconButton onClick={onBack} color="black" title="Go back">
          <BackIcon />
        </IconButton>
        <Typography variant="caption2" color="common.black">
          Pay with Ethereum
        </Typography>
      </Box>
      <Grid container spacing={2}>
        <Grid item sm>
          <TextField
            sx={{ mt: 4, mb: 2, width: "100%" }}
            label="Number of tokens to pay"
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
      {Boolean(txHash) && !txError && (
        <>
          <Alert sx={{ mb: 2 }} severity="info">
            Transaction has been successfully submitted.
          </Alert>
          <Typography variant="caption" color="common.black">
            Transaction hash:
          </Typography>
          <pre style={{ margin: 0 }}>{txHash}</pre>

          <Typography
            variant="caption"
            sx={{ mb: 5, display: "block" }}
            color="common.black"
          >
            Please go back and wait for transaction results to appear in payment
            history.
          </Typography>
        </>
      )}
      {Boolean(txError) && (
        <Box sx={{ mb: 5 }}>
          <Alert sx={{ mb: 2 }} severity="error">
            Transaction was not successful.
          </Alert>
          <Typography variant="caption" color="common.black">
            Transaction hash:
          </Typography>
          <pre style={{ margin: 0 }}>{txHash}</pre>
        </Box>
      )}
      <br />
      <TableContainer sx={{ mb: 3 }}>
        <Table sx={{ minHeight: 178, position: "relative" }}>
          {isFetching || !quote ? (
            <Box
              sx={{
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                width: "100%",
                display: "flex",
                position: "absolute",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CircularProgress color="black" />
            </Box>
          ) : (
            <TableBody>
              <TableRow>
                <TableCell>
                  <Typography variant="caption">
                    Total number of tokens
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="caption">
                    {quote.nr_drops_to_pay_for} of {quote.whitelisted_nr_tokens}
                  </Typography>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>
                  <Typography variant="caption">Price per token</Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="caption">
                    {quote.crypto_price_per_drop} {quote.crypto_currency}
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
                    {quote.total_price_in_crypto} {quote.crypto_currency}
                  </Typography>
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>
      </TableContainer>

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
      <Grid container mt={2} alignItems="center" spacing={2}>
        <Grid item>
          <Button
            variant="primary"
            onClick={handlePay}
            disabled={txIsInProgress || quoteHasExpired}
            startIcon={txIsInProgress && <CircularProgress sx={{ py: 1 }} />}
          >
            Pay
          </Button>
          <Typography
            variant="footerlink"
            display="blocK"
            mt={2}
            color="common.black"
          >
            With your payment you agree to our terms of services and privacy
            policy. They can be found at{" "}
            <a href="https://thekiss.art/s/TOS.html">Terms of Service</a>
            and <a href="https://thekiss.art/s/privacy.html">Privacy Policy</a>
          </Typography>
        </Grid>
        {txIsInProgress && (
          <Grid item>
            <Typography variant="body2" color="common.black">
              Please approve the transaction in your wallet...
            </Typography>
          </Grid>
        )}
      </Grid>
    </>
  );
};

CryptoPaymentForm.propTypes = {
  onBack: PropTypes.func.isRequired,
};
