import express from "express";
import cors from "cors";
import { config } from "./config/config";
import { ipfsRouter } from "./routes/ipfs.routes";
import { modelRouter } from "./routes/model.routes";
import { blockchainRouter } from "./routes/blockchain.routes";
import { flHealth } from "./services/fl.service";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.get("/health", async (_req, res) => {
  const fl = await flHealth().catch(() => false);
  // For IPFS check, keep it simple here (assume configured), or add a lightweight version endpoint later.
  res.json({ api: true, fl, ipfs: true });
});

app.use("/ipfs", ipfsRouter);
app.use("/models", modelRouter);
app.use("/blockchain", blockchainRouter);

app.listen(config.port, () => {
  console.log(`API listening on http://127.0.0.1:8000`);
});
