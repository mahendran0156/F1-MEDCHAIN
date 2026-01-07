import torch

def fedavg(state_dicts):
  avg = {}
  for k in state_dicts[0].keys():
    tensors = [sd[k].float() for sd in state_dicts]
    avg[k] = torch.stack(tensors, dim=0).mean(dim=0)
  return avg
