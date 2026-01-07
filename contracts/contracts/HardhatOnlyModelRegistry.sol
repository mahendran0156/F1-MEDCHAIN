// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract HardhatOnlyModelRegistry {
    uint256 private constant HARDHAT_CHAIN_ID = 31337;

    error HardhatOnly(uint256 gotChainId);

    struct Model {
        uint256 id;
        string name;
        string cid;
        address publisher;
        uint256 timestamp;
    }

    uint256 public latestId;
    mapping(uint256 => Model) public models;

    event ModelRegistered(uint256 indexed id, string name, string cid, address indexed publisher);

    modifier onlyHardhat() {
        if (block.chainid != HARDHAT_CHAIN_ID) revert HardhatOnly(block.chainid);
        _;
    }

    function registerModel(string memory name, string memory cid)
        external
        onlyHardhat
        returns (uint256)
    {
        latestId += 1;
        models[latestId] = Model(latestId, name, cid, msg.sender, block.timestamp);
        emit ModelRegistered(latestId, name, cid, msg.sender);
        return latestId;
    }
}
