import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { homedir } from "node:os";

export async function ensureSaveDirectory(rawPath?: string) {
  const base = rawPath?.trim() || join(process.cwd(), "public", "generated");
  const target = resolve(base.startsWith("~") ? base.replace("~", homedir()) : base);
  await mkdir(target, { recursive: true });
  return target;
}

export async function saveBase64Asset(
  directory: string,
  filename: string,
  base64Data: string
) {
  const target = join(directory, filename);
  await writeFile(target, Buffer.from(base64Data, "base64"));
  return target;
}

export async function saveTextAsset(directory: string, filename: string, content: string) {
  const target = join(directory, filename);
  await writeFile(target, content, "utf8");
  return target;
}
