import { spawnSync } from "node:child_process";
import { normalizeDatabaseUrl } from "../lib/database-url";

process.env.DATABASE_URL = normalizeDatabaseUrl(process.env.DATABASE_URL);
const commands = [
  ["node_modules/prisma/build/index.js", "db", "push"],
  ["node_modules/tsx/dist/cli.mjs", "prisma/seed-directory.ts"],
  ["node_modules/next/dist/bin/next", "build"],
];
for (const args of commands) {
  const result = spawnSync(process.execPath, args, { stdio: "inherit", env: process.env });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
