import { ethers } from "hardhat";

async function main() {
  const ModelRegistry = await ethers.getContractFactory("HardhatOnlyModelRegistry");
  const modelRegistry = await ModelRegistry.deploy();
  await modelRegistry.waitForDeployment();

  const FederatedLearning = await ethers.getContractFactory("HardhatOnlyFederatedLearning");
  const fl = await FederatedLearning.deploy();
  await fl.waitForDeployment();

  console.log("MODEL_REGISTRY_ADDRESS=0x5FbDB2315678afecb367f032d93F642f64180aa3", await modelRegistry.getAddress());
  console.log("FEDERATED_LEARNING_ADDRESS=0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512", await fl.getAddress());
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
