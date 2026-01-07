import { config } from "../config/config";

export async function startFederatedTraining(payload: {
  rounds: number; clients: number; dp_noise: number;
}) {
  const r = await fetch(`${config.flServerBase}/train`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function flHealth() {
  const r = await fetch(`${config.flServerBase}/health`);
  return r.ok;
}
