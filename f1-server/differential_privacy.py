import torch

def add_dp_noise(state_dict, sigma: float):
  if sigma <= 0:
    return state_dict
  noisy = {}
  for k, v in state_dict.items():
    if torch.is_floating_point(v):
      noisy[k] = v + torch.randn_like(v) * sigma
    else:
      noisy[k] = v
  return noisy
