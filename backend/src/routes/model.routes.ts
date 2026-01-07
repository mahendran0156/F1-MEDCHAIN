import { Router } from "express";
import { startFederatedTraining } from "../services/fl.service";

export const modelRouter = Router();

modelRouter.post("/train", async (req, res) => {
  const { rounds = 3, clients = 3, dp_noise = 0.2 } = req.body || {};
  const out = await startFederatedTraining({ rounds, clients, dp_noise });
  res.json(out);
});
