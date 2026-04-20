import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, "..");
const sourcePath = path.join(projectRoot, "public", ".htaccess");
const distDir = path.join(projectRoot, "dist");
const targetPath = path.join(distDir, ".htaccess");

if (!existsSync(sourcePath)) {
  process.exit(0);
}

mkdirSync(distDir, { recursive: true });
copyFileSync(sourcePath, targetPath);
