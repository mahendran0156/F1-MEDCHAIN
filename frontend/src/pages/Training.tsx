import { useState } from "react";
import { apiPost } from "../services/api";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function Training() {
  const [rounds, setRounds] = useState<number>(3);
  const [clients, setClients] = useState<number>(3);
  const [noise, setNoise] = useState<number>(0.2);
  const [result, setResult] = useState<any>(null);
  const [busy, setBusy] = useState(false);

  const start = async () => {
    setBusy(true);
    try {
      const r = await apiPost("/models/train", { rounds, clients, dp_noise: noise });
      setResult(r);
    } finally {
      setBusy(false);
    }
  };

  const metrics = result?.metrics || [];
  const chartData = {
    labels: metrics.map((m: any) => `R${m.round}`),
    datasets: [
      { label: "Loss", data: metrics.map((m: any) => m.loss), borderColor: "#fb7185" },
      { label: "Accuracy", data: metrics.map((m: any) => m.acc), borderColor: "#2dd4bf" }
    ]
  };

  return (
    <div className="glass card">
      <div className="h1">Federated Training</div>
      <div className="row">
        <div className="col glass card">
          <div className="h1">Controls</div>
          <label className="h2">Rounds</label>
          <input className="input" type="number" value={rounds} onChange={e => setRounds(+e.target.value)} />
          <div style={{ height: 10 }} />
          <label className="h2">Clients (simulated hospitals)</label>
          <input className="input" type="number" value={clients} onChange={e => setClients(+e.target.value)} />
          <div style={{ height: 10 }} />
          <label className="h2">DP noise (demo)</label>
          <input className="input" type="number" step="0.05" value={noise} onChange={e => setNoise(+e.target.value)} />
          <div style={{ height: 12 }} />
          <button className="btn good" disabled={busy} onClick={start}>
            {busy ? "Training..." : "Start training"}
          </button>
        </div>

        <div className="col glass card">
          <div className="h1">Metrics</div>
          {metrics.length > 0 ? <Line data={chartData} /> : <div className="h2">Run a training job to see metrics.</div>}
        </div>
      </div>
    </div>
  );
}
