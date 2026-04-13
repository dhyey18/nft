/* eslint-disable camelcase */
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  SvgIcon,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from "@mui/material";
import PropTypes from "prop-types";
import {
  CreditCardIcon,
  EthereumIcon,
  EuroIcon,
  LinkIcon,
  RefreshIcon,
  TransferIcon,
  PaypalIcon,
} from "../../../assets/icons";
import { usePaymentHistory } from "../../../services/api/payment.service";
import { PaymentRisks } from "./PaymentRisks";
import { PAYMENT_TYPE, mapStatusToBadge } from "./constants";

export const PaymentHistory = ({ createOnProceed }) => {
  const { paymentHistory, refetchPaymentHistory, isFetching, isLoading } =
    usePaymentHistory();
  const remainingToPay = paymentHistory?.nr_available_tokens_to_buy;

  if (isLoading) {
    return <CircularProgress color="black" />;
  }

  return (
    <>
      <Typography variant="caption2" color="common.black">
        history{" "}
        <IconButton onClick={refetchPaymentHistory}>
          <SvgIcon
            component={RefreshIcon}
            className={isFetching ? "animate-rotate" : null}
          />
        </IconButton>
      </Typography>
      <TableContainer sx={{ mb: 5, maxHeight: remainingToPay ? 170 : 300 }}>
        <Table>
          <TableBody>
            {!paymentHistory?.crypto_payments.length &&
              !paymentHistory?.fiat_payments.length && (
                <TableRow>
                  <TableCell align="center">
                    <Typography variant="caption" color="common.black">
                      There are no transactions yet
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            {paymentHistory?.crypto_payments?.map(
              ({
                id,
                status,
                tx_hash,
                payment_ts,
                quote: { total_price_in_crypto, crypto_currency },
              }) => (
                <TableRow key={id}>
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{ fontSize: 14 }}
                      display="inline"
                      color="common.black"
                    >
                      {id}{" "}
                    </Typography>
                    {tx_hash && (
                      <IconButton
                        sx={{ p: 0 }}
                        variant="primary"
                        component="a"
                        // <a
                        target="_blank"
                        rel="noreferrer"
                        href={`https://${
                          window.SKEPTIC_CONNECT_NETWORK.toLowerCase() ===
                          "rinkeby"
                            ? "rinkeby."
                            : ""
                        }etherscan.io/tx/${tx_hash}`}
                      >
                        <SvgIcon component={LinkIcon} fontSize="small" />
                      </IconButton>
                    )}
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <SvgIcon component={EthereumIcon} />
                      <Typography variant="caption" ml={1}>
                        {total_price_in_crypto} {crypto_currency}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    {new Date(payment_ts * 1000).toLocaleString()}
                  </TableCell>
                  <TableCell>{mapStatusToBadge[status]}</TableCell>
                </TableRow>
              )
            )}
            {paymentHistory?.fiat_payments.map(
              ({
                id,
                status,
                payment_ts,
                quote: { total_price_in_fiat, fiat_currency },
              }) => (
                <TableRow key={id}>
                  <TableCell>
                    <Typography
                      variant="body2"
                      sx={{ fontSize: 14 }}
                      color="common.black"
                    >
                      {id}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <SvgIcon sx={{ fontSize: 12 }} component={EuroIcon} />
                      <Typography variant="caption" ml={1}>
                        {total_price_in_fiat} {fiat_currency}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    {new Date(payment_ts * 1000).toLocaleString()}
                  </TableCell>
                  <TableCell>{mapStatusToBadge[status]}</TableCell>
                </TableRow>
              )
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography
        variant="caption"
        align="center"
        mb={2}
        component="p"
        color="error"
      >
        Remaining tokens to buy: {remainingToPay}
      </Typography>
      {Boolean(remainingToPay) && (
        <Grid container flexDirection="column" alignItems="center">
          <Button
            variant="primary"
            onClick={createOnProceed(PAYMENT_TYPE.CRYPTO)}
            startIcon={
              <SvgIcon component={EthereumIcon} color="common.white" />
            }
            sx={{ mb: 2 }}
          >
            Pay using Ethereum (instant mint)
          </Button>
          <Button
            variant="primary"
            startIcon={
              <SvgIcon component={TransferIcon} color="common.white" />
            }
            sx={{ mb: 2 }}
            onClick={createOnProceed(PAYMENT_TYPE.BANK_TRANSFER)}
          >
            Pay using Bank Transfer
          </Button>
          <Button
            variant="primary"
            startIcon={
              <SvgIcon component={CreditCardIcon} color="common.white" />
            }
            sx={{ mb: 2 }}
            onClick={createOnProceed(PAYMENT_TYPE.CREDIT_CARD)}
          >
            Pay using Credit Card
          </Button>
          <Button
            variant="primary"
            startIcon={<SvgIcon component={PaypalIcon} color="common.white" />}
            onClick={createOnProceed(PAYMENT_TYPE.PAYPAL)}
          >
            Pay using PayPal
          </Button>
          <PaymentRisks />
        </Grid>
      )}
    </>
  );
};

PaymentHistory.propTypes = {
  createOnProceed: PropTypes.func.isRequired,
};
