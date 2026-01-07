from hospital_simulator import TinyNet, train_one_client
from model_aggregation import fedavg
from differential_privacy import add_dp_noise

def run_training(rounds: int, clients: int, dp_noise: float):
  global_model = TinyNet()
  global_sd = global_model.state_dict()

  metrics = []
  for r in range(1, rounds + 1):
    client_sds = []
    losses, accs = [], []
    for c in range(clients):
      sd, loss, acc = train_one_client(global_sd, seed=1000 + r*10 + c, epochs=1)
      client_sds.append(sd)
      losses.append(loss)
      accs.append(acc)

    agg = fedavg(client_sds)
    agg = add_dp_noise(agg, sigma=dp_noise)
    global_sd = agg

    metrics.append({
      "round": r,
      "loss": sum(losses)/len(losses),
      "acc": sum(accs)/len(accs)
    })

  return {"metrics": metrics}
