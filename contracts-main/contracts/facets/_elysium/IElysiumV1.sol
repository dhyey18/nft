// SPDX-License-Identifier: GNU General Public License v3.0

pragma solidity 0.8.20;

interface IElysiumV1 {

    struct PaymentRequestQuote {
        uint256 amountMicroUSD;
        uint256 discountMicroUSD;
        uint256 amountCrypto;
        uint256 discountCrypto;
        address aggregator;
        uint256 aggregatorRoundId;
    }

    struct PaymentQuote {
        uint256 generatedAt;
        PaymentRequestQuote[] quotes;
        uint256 feeMicroUSD;
        uint256 feeCrypto;
        uint256 totalCrypto;
    }

    struct PaymentRequest {
        uint256 amount;
        string currency;
        address payout;
    }

    struct PaymentSource {
        address payer;
        address erc20;
        uint256 availableWei;
    }

    function generatePaymentQuote(
        uint256 planId,
        PaymentRequest[] memory requests,
        PaymentSource memory source
    ) external view returns (PaymentQuote memory);

    function processPayment(
        uint256 planId,
        PaymentRequest[] memory requests,
        PaymentSource memory source,
        bytes memory data
    ) external payable;
}
