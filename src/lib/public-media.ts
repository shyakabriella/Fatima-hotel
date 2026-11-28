import { statSync } from "node:fs";
import { join } from "node:path";

export function hasPublicMedia(path: string) {
  if (!path.startsWith("/") || path.split("/").includes("..")) return false;

  const file = statSync(join(process.cwd(), "public", path.slice(1)), {
    throwIfNoEntry: false,
  });
  return Boolean(file?.isFile() && file.size > 0);
}
