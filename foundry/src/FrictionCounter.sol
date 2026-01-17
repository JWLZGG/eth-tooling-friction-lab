// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title FrictionCounter
/// @notice Deliberately simple contract with custom errors + events for tooling DX probing.
contract FrictionCounter {
    uint256 public number;
    address public owner;

    error NotOwner(address caller);
    error OverMax(uint256 current, uint256 max);

    event Incremented(uint256 newNumber, address caller);
    event OwnerChanged(address newOwner);

    constructor(uint256 initialNumber) {
        owner = msg.sender;
        number = initialNumber;
    }

    modifier onlyOwner() {
        if (msg.sender != owner) revert NotOwner(msg.sender);
        _;
    }

    function increment() external {
        number += 1;
        emit Incremented(number, msg.sender);
    }

    function incrementIfUnder(uint256 max) external {
        // Designed to produce a clean custom error for decoding across tools.
        if (number > max) revert OverMax(number, max);
        number += 1;
        emit Incremented(number, msg.sender);
    }

    function setOwner(address newOwner) external onlyOwner {
        owner = newOwner;
        emit OwnerChanged(newOwner);
    }
}
