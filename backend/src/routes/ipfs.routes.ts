import { Router } from "express";
import multer from "multer";
import { addToIpfs } from "../services/ipfs.service";

const upload = multer();
export const ipfsRouter = Router();

ipfsRouter.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "file missing" });
  const out = await addToIpfs(req.file.buffer, req.file.originalname);
  res.json(out);
});
