from fastapi import FastAPI
from pydantic import BaseModel
from f1_coordinator import run_training

app = FastAPI()

class TrainReq(BaseModel):
  rounds: int = 3
  clients: int = 3
  dp_noise: float = 0.2

@app.get("/health")
def health():
  return {"ok": True}

@app.post("/train")
def train(req: TrainReq):
  return run_training(req.rounds, req.clients, req.dp_noise)
