import { spawn } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const vite = path.join(root, "node_modules", "vite", "bin", "vite.js");

const apps = [
  {
    name: "storefront",
    directory: path.join(root, "services", "fresh-meat-commerce-storefront"),
  },
  {
    name: "admin",
    directory: path.join(root, "services", "fresh-meat-commerce-admin"),
  },
];

const children = apps.map((app) => {
  const child = spawn(process.execPath, [vite], {
    cwd: app.directory,
    env: { ...process.env },
    stdio: "inherit",
    shell: false,
  });

  child.on("exit", (code, signal) => {
    if (signal !== "SIGINT") {
      console.error(`${app.name} exited (${code ?? signal ?? "unknown"})`);
    }
  });

  return child;
});

function stop() {
  for (const child of children) {
    if (!child.killed) child.kill("SIGINT");
  }
}

process.on("SIGINT", () => {
  stop();
  process.exit(0);
});

process.on("SIGTERM", () => {
  stop();
  process.exit(0);
});
