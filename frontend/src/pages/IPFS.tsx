import { useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export default function IPFS() {
  const [file, setFile] = useState<File | null>(null);
  const [cid, setCid] = useState<string>("");

  const upload = async () => {
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    const r = await fetch(`${API_BASE}/ipfs/upload`, { method: "POST", body: form });
    const j = await r.json();
    setCid(j.cid);
  };

  return (
    <div className="glass card">
      <div className="h1">IPFS Manager</div>
      <div className="row">
        <div className="col glass card">
          <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          <div style={{ height: 12 }} />
          <button className="btn primary" onClick={upload}>Upload to IPFS</button>
          <div style={{ height: 12 }} />
          <div className="h2">CID: {cid || "-"}</div>
        </div>

        <div className="col glass card">
          <div className="h1">Open</div>
          <div className="h2">
            If using local gateway: http://127.0.0.1:8080/ipfs/&lt;CID&gt;
          </div>
        </div>
      </div>
    </div>
  );
}
