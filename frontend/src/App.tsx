import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Training from "./pages/Training";
import Blockchain from "./pages/Blockchain";
import IPFS from "./pages/IPFS";

export default function App() {
  return (
    <div className="container">
      {/* TOP TITLE BAR */}
      <header className="glass topHeader">
        <div className="brandTitle">FL MedChain</div>
      </header>

      {/* NAVIGATION BAR (links + wallet) */}
      <div className="glass nav">
        <Navbar />
      </div>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/training" element={<Training />} />
        <Route path="/blockchain" element={<Blockchain />} />
        <Route path="/ipfs" element={<IPFS />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
