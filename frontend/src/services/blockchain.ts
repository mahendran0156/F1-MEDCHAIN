import { ethers } from "ethers";

declare global {
  interface Window { ethereum?: any; }
}

export function getProvider() {
  if (!window.ethereum) throw new Error("MetaMask not found");
  return new ethers.BrowserProvider(window.ethereum);
}

export async function connectWallet(): Promise<string> {
  const provider = getProvider();
  await provider.send("eth_requestAccounts", []);
  const signer = await provider.getSigner();
  return signer.address;
}

export async function getWalletAddress(): Promise<string> {
  if (!window.ethereum) return "";
  const provider = new ethers.BrowserProvider(window.ethereum);
  const accounts = await provider.send("eth_accounts", []);
  return accounts?.[0] || "";
}
