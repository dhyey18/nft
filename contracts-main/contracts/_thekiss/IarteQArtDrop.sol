// SPDX-License-Identifier: GNU General Public License v3.0

pragma solidity 0.8.20;

/// @notice Use at your own risk
interface IarteQArtDrop {

    function reserveTokensForAccounts(
      address[] memory accounts,
      uint256[] memory listOfNrOfTokensToReserve
    ) external;
}
