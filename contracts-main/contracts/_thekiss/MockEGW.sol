// SPDX-License-Identifier: GNU General Public License v3.0

pragma solidity 0.8.20;

import "../facets/_elysium/IElysiumV1.sol";

/// @title Mock EGW (Exchange Gateway) for Sepolia testing
/// @notice Simulates the Elysium V1 exchange gateway without real price oracles.
///         1 MicroEUR = 1 Wei (purely for testing — price controlled by backend mock).
contract MockEGW is IElysiumV1 {

    // 1 MicroEUR in Wei (used for quote calculation)
    // Set so that 1850 EUR (1850 * 10^6 MicroEUR) = 0.00001 ETH
    // 0.00001 ETH = 10^13 Wei
    // 1 MicroEUR = 10^13 / (1850 * 10^6) ≈ 5405 Wei
    uint256 private constant MICRO_EUR_TO_WEI = 5405;

    // Fee in MicroEUR (0 for testing)
    uint256 private constant FEE_MICRO_USD = 0;

    function generatePaymentQuote(
        uint256 /* planId */,
        PaymentRequest[] memory requests,
        PaymentSource memory /* source */
    ) external view override returns (PaymentQuote memory) {
        require(requests.length > 0, "MockEGW: no requests");

        PaymentRequestQuote[] memory quotes = new PaymentRequestQuote[](requests.length);
        uint256 totalCrypto = 0;

        for (uint256 i = 0; i < requests.length; i++) {
            uint256 amountCrypto = requests[i].amount * MICRO_EUR_TO_WEI;
            quotes[i] = PaymentRequestQuote({
                amountMicroUSD: requests[i].amount,
                discountMicroUSD: 0,
                amountCrypto: amountCrypto,
                discountCrypto: 0,
                aggregator: address(0),
                aggregatorRoundId: 0
            });
            totalCrypto += amountCrypto;
        }

        return PaymentQuote({
            generatedAt: block.timestamp,
            quotes: quotes,
            feeMicroUSD: FEE_MICRO_USD,
            feeCrypto: 0,
            totalCrypto: totalCrypto
        });
    }

    function processPayment(
        uint256 /* planId */,
        PaymentRequest[] memory requests,
        PaymentSource memory /* source */,
        bytes memory /* data */
    ) external payable override {
        require(requests.length > 0, "MockEGW: no requests");

        // Calculate expected crypto amount
        uint256 totalCrypto = 0;
        for (uint256 i = 0; i < requests.length; i++) {
            totalCrypto += requests[i].amount * MICRO_EUR_TO_WEI;
        }

        // Accept any ETH value >= expected (frontend sends +3%)
        require(msg.value >= totalCrypto, "MockEGW: insufficient ETH");

        // Forward ETH to payout address
        for (uint256 i = 0; i < requests.length; i++) {
            if (requests[i].payout != address(0) && requests[i].payout != address(this)) {
                uint256 payoutAmount = requests[i].amount * MICRO_EUR_TO_WEI;
                if (payoutAmount > address(this).balance) {
                    payoutAmount = address(this).balance;
                }
                (bool sent, ) = payable(requests[i].payout).call{value: payoutAmount}("");
                require(sent, "MockEGW: ETH transfer failed");
            }
        }
    }

    receive() external payable {}
}
