import torch
from torch import nn

class TinyNet(nn.Module):
  def __init__(self):
    super().__init__()
    self.net = nn.Sequential(
      nn.Linear(10, 32),
      nn.ReLU(),
      nn.Linear(32, 2)
    )

  def forward(self, x):
    return self.net(x)

def make_synth_data(n=256, seed=0):
  g = torch.Generator().manual_seed(seed)
  x = torch.randn(n, 10, generator=g)
  y = (x.sum(dim=1) > 0).long()
  return x, y

def train_one_client(global_sd, seed, epochs=1, lr=0.05):
  model = TinyNet()
  model.load_state_dict(global_sd)
  x, y = make_synth_data(256, seed)
  opt = torch.optim.SGD(model.parameters(), lr=lr)
  loss_fn = nn.CrossEntropyLoss()

  model.train()
  for _ in range(epochs):
    opt.zero_grad()
    out = model(x)
    loss = loss_fn(out, y)
    loss.backward()
    opt.step()

  with torch.no_grad():
    pred = model(x).argmax(dim=1)
    acc = (pred == y).float().mean().item()
    loss_val = loss_fn(model(x), y).item()

  return model.state_dict(), float(loss_val), float(acc)
