import "dotenv/config";

export const config = {
  port: Number(process.env.PORT || 4000),
  flServerBase: process.env.FL_SERVER_BASE || "http://127.0.0.1:8000",
  ipfsApi: process.env.IPFS_API || "http://127.0.0.1:5001",
  sepoliaRpc: process.env.SEPOLIA_RPC_URL || "",
  deployerPk: process.env.DEPLOYER_PRIVATE_KEY || "",
  modelRegistryAddress: process.env.MODEL_REGISTRY_ADDRESS || ""
};
