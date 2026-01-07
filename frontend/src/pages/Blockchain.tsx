import { useState } from "react";
import { apiPost } from "../services/api";

export default function Blockchain() {
  const [cid, setCid] = useState("");
  const [name, setName] = useState("demo-model");
  const [out, setOut] = useState<any>(null);

  const register = async () => {
    const r = await apiPost("/blockchain/registerModel", { name, cid });
    setOut(r);
  };

  return (
    <div className="glass card">
      <div className="h1">Blockchain</div>
      <div className="row">
        <div className="col glass card">
          <label className="h2">Model name</label>
          <input className="input" aria-label="Model name" value={name} onChange={(e) => setName(e.target.value)} />
          <div style={{ height: 10 }} />
          <label className="h2">IPFS CID</label>
          <input className="input" aria-label="IPFS CID" value={cid} onChange={(e) => setCid(e.target.value)} />
          <div style={{ height: 12 }} />
          <button className="btn primary" onClick={register}>Register on Sepolia</button>
        </div>

        <div className="col glass card">
          <div className="h1">Result</div>
          <pre style={{ whiteSpace: "pre-wrap", margin: 0 }}>{out ? JSON.stringify(out, null, 2) : "—"}</pre>
        </div>
      </div>
    </div>
  );
}
