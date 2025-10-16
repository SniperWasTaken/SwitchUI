import { promises as fs } from "fs";
import path from "path";
import { env } from "../env";

export async function ensureStorageDir(): Promise<string> {
  const dir = path.resolve(process.cwd(), env.STORAGE_DIR);
  await fs.mkdir(dir, { recursive: true });
  return dir;
}

export async function saveBufferToStorage(buffer: Buffer, filename: string): Promise<string> {
  const dir = await ensureStorageDir();
  const full = path.join(dir, filename);
  await fs.writeFile(full, buffer);
  return full;
}
