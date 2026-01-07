import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { connectWallet, getWalletAddress } from "../services/blockchain";

export default function Navbar() {
  const { pathname } = useLocation();
  const [addr, setAddr] = useState<string>("");

  useEffect(() => {
    getWalletAddress().then(setAddr).catch(() => setAddr(""));
  }, []);

  const onConnect = async () => {
    const a = await connectWallet();
    setAddr(a);
  };
return (
  <>
    <div className="navlinks">
      <Link className="badge" style={{ opacity: pathname === "/" ? 1 : 0.7 }} to="/">Dashboard</Link>
      <Link className="badge" style={{ opacity: pathname === "/training" ? 1 : 0.7 }} to="/training">Training</Link>
      <Link className="badge" style={{ opacity: pathname === "/blockchain" ? 1 : 0.7 }} to="/blockchain">Blockchain</Link>
      <Link className="badge" style={{ opacity: pathname === "/ipfs" ? 1 : 0.7 }} to="/ipfs">IPFS</Link>
    </div>

    <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
      <div className="badge">{addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : "Wallet: not connected"}</div>
      <button className="btn primary" onClick={onConnect}>Connect</button>
    </div>
  </>
);
}
