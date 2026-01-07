import { create } from "ipfs-http-client";
import { config } from "../config/config";

const client = create({ url: config.ipfsApi });

export async function addToIpfs(buf: Buffer, filename?: string) {
  const added = await client.add({ content: buf, path: filename || "file.bin" });
  return { cid: added.cid.toString() };
}
