// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "forge-std/Test.sol";
import "../src/FrictionCounter.sol";

contract FrictionCounterTest is Test {
    FrictionCounter counter;
    address alice = address(0xA11CE);

    function setUp() public {
        counter = new FrictionCounter(0);
    }

    function testIncrementEmitsEventAndIncrements() public {
        vm.expectEmit(true, true, false, true);
        emit FrictionCounter.Incremented(1, address(this));
        counter.increment();
        assertEq(counter.number(), 1);
    }

    function testIncrementIfUnderRevertsWithCustomError() public {
        counter.increment(); // number = 1
        bytes memory data = abi.encodeWithSelector(FrictionCounter.OverMax.selector, 1, 0);
        vm.expectRevert(data);
        counter.incrementIfUnder(0);
    }

    function testOnlyOwnerReverts() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(FrictionCounter.NotOwner.selector, alice));
        counter.setOwner(alice);
    }

    function testFuzz_incrementIfUnder(uint256 max) public {
        max = bound(max, 0, 1_000_000);

        if (max == 0) {
            counter.increment(); // number = 1
            vm.expectRevert(abi.encodeWithSelector(FrictionCounter.OverMax.selector, 1, 0));
            counter.incrementIfUnder(0);
        } else {
            counter.incrementIfUnder(max);
            assertEq(counter.number(), 1);
        }
    }
}
