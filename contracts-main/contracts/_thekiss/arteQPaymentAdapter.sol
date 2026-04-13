// SPDX-License-Identifier: GNU General Public License v3.0

pragma solidity 0.8.20;

import "./IarteQArtDrop.sol";
import "./IarteQTaskFinalizer.sol";
import "../facets/_elysium/IElysiumV1.sol";

/// @notice Use at your own risk
// solhint-disable-next-line
contract arteQPaymentAdapter {

    bool private _reentrancyLock;

    address private _adminContract;

    address private _target;

    address private _egw;
    uint256 private _egwPlanId;

    uint256 private _pricePerToken;
    string private _paymentCurrency;

    address private _payout;

    modifier reentrancyProtected {
        require(!_reentrancyLock, "AQPA:LOCKED");
        _reentrancyLock = true;
        _;
        _reentrancyLock = false;
    }

    modifier adminApprovalRequired(uint256 adminTaskId) {
        _;
        // This must succeed otherwise the tx gets reverted
        IarteQTaskFinalizer(_adminContract).finalizeTask(msg.sender, adminTaskId);
    }

    constructor(
        address adminContract,
        address target,
        address egw,
        uint256 egwPlanId,
        uint256 pricePerToken,
        string memory paymentCurrency,
        address payout
    ) {
        require(adminContract != address(0), "AQPA:ZACA");
        require(target != address(0), "AQPA:ZTA");
        require(egw != address(0), "AQPA:ZEGWA");
        require(egwPlanId > 0, "AQPA:ZEGWPID");
        require(bytes(paymentCurrency).length > 0, "AQPA:EPC");
        require(payout != address(0), "AQPA:ZPA");
        _adminContract = adminContract;
        _target = target;
        _egw = egw;
        _egwPlanId = egwPlanId;
        _pricePerToken = pricePerToken;
        _paymentCurrency = paymentCurrency;
        _payout = payout;
    }

    function getAdapterSettings() external view returns (
        address adminContract,
        address target,
        address egw,
        uint256 egwPlanId,
        uint256 pricePerToken,
        string memory paymentCurrency,
        address payout
    ) {
        adminContract = _adminContract;
        target = _target;
        egw = _egw;
        egwPlanId = _egwPlanId;
        pricePerToken = _pricePerToken;
        paymentCurrency = _paymentCurrency;
        payout = _payout;

    }

    function setAdapterSettings(
        uint256 adminTaskId,
        address egw,
        uint256 egwPlanId,
        uint256 pricePerToken,
        string memory paymentCurrency,
        address payout
    ) external adminApprovalRequired(adminTaskId) {
        require(egw != address(0), "AQPA:ZEGWA");
        require(egwPlanId > 0, "AQPA:ZEGWPID");
        require(bytes(paymentCurrency).length > 0, "AQPA:EPC");
        require(payout != address(0), "AQPA:ZPA");
        _egw = egw;
        _egwPlanId = egwPlanId;
        _pricePerToken = pricePerToken;
        _paymentCurrency = paymentCurrency;
        _payout = payout;
    }

    function generateTokenReservationQuote(
        address payErc20,
        uint256 nrOfTokens
    ) external view returns (IElysiumV1.PaymentQuote memory) {
        require(nrOfTokens > 0, "AQPA:ZNT");

        IElysiumV1.PaymentRequest[] memory paymentRequestArr = new IElysiumV1.PaymentRequest[](1);
        paymentRequestArr[0].amount = nrOfTokens * _pricePerToken;
        paymentRequestArr[0].currency = _paymentCurrency;

        IElysiumV1.PaymentSource memory paymentSource;
        paymentSource.payer = msg.sender;
        paymentSource.erc20 = payErc20;

        return IElysiumV1(_egw).generatePaymentQuote(
            _egwPlanId,
            paymentRequestArr,
            paymentSource
        );
    }

    function reserveTokens(
        address payErc20,
        uint256 nrOfTokens,
        bytes memory /* data */
    ) external payable reentrancyProtected {
        require(nrOfTokens > 0, "AQPA:ZNT");

        IElysiumV1.PaymentRequest[] memory paymentRequestArr = new IElysiumV1.PaymentRequest[](1);
        paymentRequestArr[0].amount = nrOfTokens * _pricePerToken;
        paymentRequestArr[0].currency = _paymentCurrency;
        paymentRequestArr[0].payout = _payout;

        IElysiumV1.PaymentSource memory paymentSource;
        paymentSource.payer = msg.sender;
        paymentSource.erc20 = payErc20;
        paymentSource.availableWei = msg.value;

        IElysiumV1(_egw).processPayment{ value: msg.value }(
            _egwPlanId,
            paymentRequestArr,
            paymentSource,
            ""
        );

        address[] memory toArr = new address[](1);
        toArr[0] = msg.sender;
        uint256[] memory nrOfTokensArr = new uint256[](1);
        nrOfTokensArr[0] = nrOfTokens;
        IarteQArtDrop(_target).reserveTokensForAccounts(toArr, nrOfTokensArr);
    }

    receive() external payable {
        revert("AQPA:RECV");
    }

    fallback() external payable {
        revert("AQPA:FALLB");
    }
}
