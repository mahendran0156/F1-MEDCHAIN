// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract HardhatOnlyFederatedLearning {
    uint256 private constant HARDHAT_CHAIN_ID = 31337;

    error HardhatOnly(uint256 gotChainId);

    uint256 public round;
    mapping(uint256 => string) public roundModelCid;

    event RoundClosed(uint256 indexed round, string aggregatedModelCid);

    modifier onlyHardhat() {
        if (block.chainid != HARDHAT_CHAIN_ID) revert HardhatOnly(block.chainid);
        _;
    }

    function closeRound(string memory aggregatedModelCid) external onlyHardhat {
        round += 1;
        roundModelCid[round] = aggregatedModelCid;
        emit RoundClosed(round, aggregatedModelCid);
    }
}
