import { ethers } from "ethers";
import { config } from "../config/config";

const ABI = [
  "function registerModel(string name, string cid) public returns (uint256)",
  "function latestId() public view returns (uint256)",
];

async function getSigner(): Promise<ethers.ContractRunner> {
  // Hardhat local node RPC
  const rpcUrl = (config as any).localRpcUrl || "http://127.0.0.1:8545"; // Hardhat default
  const provider = new ethers.JsonRpcProvider(rpcUrl); // Local JSON-RPC provider [web:3]

  // Option A (recommended): use private key from .env (same pattern you already use)
  if (config.deployerPk) {
    return new ethers.Wallet(config.deployerPk, provider);
  }

  // Option B: no private key; use Hardhat node’s unlocked accounts via JSON-RPC signer
  // Uses account index 0 (first hardhat account)
  return await provider.getSigner(0); // getSigner for local dev node [web:6]
}

export async function registerModelOnChain(name: string, cid: string) {
  if (!config.modelRegistryAddress)
    throw new Error("Missing MODEL_REGISTRY_ADDRESS");
  const signer = await getSigner();
  const c = new ethers.Contract(config.modelRegistryAddress, ABI, signer);
  const tx = await c.registerModel(name, cid);
  const receipt = await tx.wait();
  const latest = await c.latestId();
  return { txHash: receipt?.hash, latestId: latest.toString() };
}
