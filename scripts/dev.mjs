import "dotenv/config";
import { spawn } from "node:child_process";
import { access, cp, mkdir, rm } from "node:fs/promises";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import EmbeddedPostgres from "embedded-postgres";

const connection = new URL(process.env.DATABASE_URL);
const host = connection.hostname;
const port = Number(connection.port || 5432);
const database = connection.pathname.slice(1);
const user = decodeURIComponent(connection.username);
const password = decodeURIComponent(connection.password);
const localDataRoot = process.env.LOCALAPPDATA || process.env.XDG_DATA_HOME || path.join(os.homedir(), ".local", "share");
const databaseDir = path.join(localDataRoot, "bharti-bansal-clinic", "postgres");
const legacyDatabaseDir = path.resolve(".local-postgres");
let postgres;

function isReachable() {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port });
    const done = (value) => { socket.destroy(); resolve(value); };
    socket.setTimeout(750);
    socket.once("connect", () => done(true));
    socket.once("timeout", () => done(false));
    socket.once("error", () => done(false));
  });
}

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "inherit", shell: false });
    child.once("error", reject);
    child.once("exit", (code) => code === 0 ? resolve() : reject(new Error(`${command} exited with code ${code}`)));
  });
}

async function startDatabase() {
  if (await isReachable()) return;
  if (host !== "localhost" && host !== "127.0.0.1") {
    throw new Error(`PostgreSQL is not reachable at ${host}:${port}`);
  }

  try {
    await access(path.join(databaseDir, "PG_VERSION"));
  } catch {
    try {
      await access(path.join(legacyDatabaseDir, "PG_VERSION"));
      console.log("Moving local PostgreSQL data outside the source watch tree...");
      await mkdir(path.dirname(databaseDir), { recursive: true });
      await cp(legacyDatabaseDir, databaseDir, { recursive: true, force: false, errorOnExist: true });
      await rm(legacyDatabaseDir, { recursive: true, force: true });
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }
  }

  postgres = new EmbeddedPostgres({
    databaseDir,
    port,
    user,
    password,
    persistent: true,
    initdbFlags: ["--encoding=UTF8", "--locale=C"],
    onLog: () => {},
    onError: console.error,
  });
  try {
    await access(path.join(databaseDir, "PG_VERSION"));
  } catch {
    console.log("Initializing local PostgreSQL...");
    await postgres.initialise();
  }
  await postgres.start();

  const client = postgres.getPgClient();
  await client.connect();
  const result = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [database]);
  await client.end();
  if (result.rowCount === 0) await postgres.createDatabase(database);
}

async function shutdown() {
  if (postgres) await postgres.stop().catch(() => {});
}

async function main() {
  await startDatabase();
  const prismaCli = "node_modules/prisma/build/index.js";
  await run(process.execPath, [prismaCli, "migrate", "deploy"]);
  await run(process.execPath, [prismaCli, "db", "seed"]);

  const next = spawn(process.execPath, ["node_modules/next/dist/bin/next", "dev", ...process.argv.slice(2)], { stdio: "inherit" });
  const stop = async () => { next.kill("SIGTERM"); await shutdown(); process.exit(0); };
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
  next.once("error", async (error) => { console.error(error); await shutdown(); process.exit(1); });
  next.once("exit", async (code) => { await shutdown(); process.exit(code ?? 0); });
}

main().catch(async (error) => {
  console.error("Unable to start development environment:", error);
  await shutdown();
  process.exit(1);
});
