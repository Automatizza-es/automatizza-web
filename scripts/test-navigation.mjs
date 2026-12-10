// Isolated optimized build; never reads repository .env files, changes a running
// developer server, sends a contact form or weakens preview access control.
import { cpSync, existsSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const next = require.resolve("next/dist/bin/next");
const playwright = require.resolve("@playwright/test/cli");
const fixture = mkdtempSync(join(tmpdir(), "automatizza-navigation-"));
const source = resolve(process.env.NAVIGATION_SOURCE_DIR ?? ".");
const environment = process.env.NAVIGATION_ENVIRONMENT ?? "preview";
if (!["production", "preview"].includes(environment)) throw new Error("Use production or preview");
const env = { ...process.env, NODE_ENV: "production", VERCEL_ENV: environment, ANALYTICS_ENABLED: "false", ANALYTICS_PREVIEW: "false", ANALYTICS_TAG_ASSISTANT: "false" };
let server;
async function run(binary, args, cwd, childEnv = env) {
  const child = spawn(process.execPath, [binary, ...args], { cwd, env: childEnv, stdio: "inherit" });
  const [code] = await once(child, "exit");
  if (code !== 0) throw new Error(`${args.join(" ")} exited ${code}`);
}
try {
  for (const name of ["src", "content", "package.json", "package-lock.json", "next.config.ts", "next-env.d.ts", "tsconfig.json", "postcss.config.mjs"]) {
    if (existsSync(join(source, name))) cpSync(join(source, name), join(fixture, name), { recursive: true });
  }
  symlinkSync(resolve("node_modules"), join(fixture, "node_modules"), "dir");
  symlinkSync(join(source, "public"), join(fixture, "public"), "dir");
  await run(next, ["build", "--webpack"], fixture);
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const port = socket.address().port;
  await new Promise(done => socket.close(done));
  const baseURL = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, [next, "start", "--hostname", "127.0.0.1", "--port", String(port)], { cwd: fixture, env, stdio: "inherit" });
  let ready = false;
  for (let attempt = 0; attempt < 100; attempt++) {
    try { if ((await fetch(baseURL)).ok) { ready = true; break; } } catch { /* server starting */ }
    await new Promise(done => setTimeout(done, 200));
  }
  if (!ready) throw new Error("Isolated browser test server did not start");
  await run(playwright, ["test"], process.cwd(), { ...env, NAVIGATION_BASE_URL: baseURL, NAVIGATION_OUTPUT_DIR: join(resolve("test-results"), basename(fixture)) });
  console.log(`Navigation ${environment}: OK; source ${source}`);
} finally {
  if (server && server.exitCode === null) {
    const exited = once(server, "exit");
    server.kill("SIGTERM");
    await exited;
  }
  rmSync(fixture, { recursive: true, force: true });
}
