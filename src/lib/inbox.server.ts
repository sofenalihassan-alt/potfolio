import { appendFile, mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import { isAbsolute, join } from "node:path";
import type { ContactInput } from "./contact-schema";

export async function saveMessage({ name, email, subject, message }: ContactInput) {
  const dir = process.env["CONTACT_DIR"] || join(homedir(), ".alivirk");
  if (!isAbsolute(dir)) throw new Error("CONTACT_DIR must be absolute");
  await mkdir(dir, { recursive: true, mode: 0o700 });
  await appendFile(
    join(dir, "messages.jsonl"),
    JSON.stringify({ created_at: new Date().toISOString(), name, email, subject, message }) + "\n",
    { mode: 0o600 },
  );
}
