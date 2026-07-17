import "server-only";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

const UPLOAD_DIR = path.resolve(process.env.UPLOAD_DIR || "./uploads");

async function ensureDir() {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

export async function saveFile(
  buffer: Buffer,
  originalName: string,
): Promise<{ storageKey: string }> {
  await ensureDir();
  const ext = path.extname(originalName);
  const storageKey = `${crypto.randomUUID()}${ext}`;
  await fs.writeFile(path.join(UPLOAD_DIR, storageKey), buffer);
  return { storageKey };
}

export async function readFile(storageKey: string): Promise<Buffer> {
  const safe = path.basename(storageKey);
  return fs.readFile(path.join(UPLOAD_DIR, safe));
}

export async function deleteFile(storageKey: string): Promise<void> {
  const safe = path.basename(storageKey);
  try {
    await fs.unlink(path.join(UPLOAD_DIR, safe));
  } catch {
    // ignore missing files
  }
}
