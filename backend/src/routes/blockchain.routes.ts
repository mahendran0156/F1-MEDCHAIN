import { Router } from "express";
import { registerModelOnChain } from "../services/blockchain.service";

export const blockchainRouter = Router();

blockchainRouter.post("/registerModel", async (req, res) => {
  const { name, cid } = req.body || {};
  if (!name || !cid) return res.status(400).json({ error: "name,cid required" });
  const out = await registerModelOnChain(name, cid);
  res.json(out);
});
