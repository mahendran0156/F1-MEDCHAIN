import { useEffect, useState } from "react";
import { apiGet } from "../services/api";

export default function Dashboard() {
  const [health, setHealth] = useState<any>(null);

  useEffect(() => {
    apiGet("/health").then(setHealth).catch(() => setHealth(null));
  }, []);

  return (
    <div className="glass card">
      <div className="h1">Dashboard</div>
      <div className="h2">System overview (Node API + FL server + IPFS + Sepolia)</div>

      <div className="row">
        <div className="col glass card">
          <div className="h1">Services</div>
          <div className="kv"><span>Node API</span><span>{health?.api ? "UP" : "?"}</span></div>
          <div className="kv"><span>FL server</span><span>{health?.fl ? "UP" : "?"}</span></div>
          <div className="kv"><span>IPFS</span><span>{health?.ipfs ? "UP" : "?"}</span></div>
        </div>

        <div className="col glass card">
          <div className="h1">Notes</div>
          <div className="h2">
            Run both Node backend and Python FL server for full functionality.
          </div>
        </div>
      </div>
    </div>
  );
}
