#!/usr/bin/env node
import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT ?? 8099);
const launchPassword = process.env.LOCAL_LAUNCH_PASSWORD ?? "4488raja";

// Keep this allow-list explicit. The browser can request a project by name, but
// it can never send an arbitrary shell command to the laptop.
const launchers = {
  "Portfolio Raja": { script: "dev:portal", port: 8085 },
  JagsRajKitchen: { script: "dev:jagsrajkitchen", port: 8086 },
  "AI Learn Raja": { script: "dev:ailearnraja", port: 8087 },
  "Forma Fitness": { script: "dev:forma-fitness", port: 8088 },
  "GenZ Style Learn": { script: "dev:genzstylelearn", port: 8089 },
  "Reset Mind": { script: "dev:resetmindproj", port: 8091 },
  "ABC Notes": { script: "dev:abc-notes", port: 8092 },
  "AI Ascend Academy": { script: "dev:ai-ascend-academy", port: 8093 },
  "Capture Thoughts": { script: "dev:capture-thoughts", port: 8094 },
  "Guide Learn AI": { script: "dev:guide-learn-ai", port: 8095 },
  "Speak Practice Tamil": { script: "dev:speakpracticetamil", port: 8096 },
  "Desi Events": { script: "dev:desievents", port: 8097 },
  "Tech Blog Raja": { script: "dev:techblograja", port: 8098 },
  Lumen: { script: "dev:seminarteach", port: 8124 },
  JobOps: { script: "dev:jobsopswithraja", port: 8121 },
  "AIML Q&A": { script: "dev:aiqa", port: 8150 },
  "MathDreams": { script: "dev:mathraja", port: 8118 },
  "StudyDeck": { script: "dev:intervqans", port: 8122 },
  "Campus AI": { script: "dev:schoolosagent", port: 8119 },
  Stage: { script: "dev:serverdashboard", port: 8120 },
  "AI Engg Jobs": { cwd: "/Users/rajav/Documents/Coding/Claude-help/aienggjobs", script: "dev", port: 8151, portArgs: ["--port"] },
  "Grocery Semantic Search": { cwd: "/Users/rajav/Documents/Coding/Claude-help/grocery-semantic-search", port: 8160 },
  PKOS: { cwd: "/Users/rajav/Documents/Coding/Claude-help/pkos", port: 3011 },
  "Acme Ask": { cwd: "/Users/rajav/Documents/Coding/Claude-help/rag-access-demo", port: 3014 },
  "Lumen Vault": { cwd: "/Users/rajav/Documents/Coding/CGPT-help/gallerywithphotovideoraja", script: "dev", port: 8170, portArgs: ["--port"] },
  Lumenary: { cwd: "/Users/rajav/Documents/Coding/CGPT-help/textbookchunksraja", script: "dev", port: 8171, portArgs: ["--port"] },
  ReactDocs: { cwd: "/Users/rajav/Documents/Coding/Claude-help/react-tutorial-platform", script: "dev", port: 8172, portArgs: ["--port"] },
  "Sheel Tech Learn": { script: "dev:sheeltechlearn", port: 8123 },
  "Telugu Trace Kids": { script: "dev:telugu-trace-kids", port: 8108 },
  Kudos: { script: "dev:kudosclone", port: 8112 },
  DragonDex: { script: "dev:learncomics", port: 8113 },
  Tappy: { script: "dev:kidstyping", port: 8114 },
  "Ocean Symphony": { script: "dev:pianowithraja", port: 8115 },
  "PokéChess": { script: "dev:pokechessgame", port: 8116 },
  VroomVerse: { script: "dev:wheelsandmachines", port: 8117 },
  Spellwing: { script: "dev:spellbeequiz", port: 8125 },
  Jotify: { cwd: "/Users/rajav/Documents/Coding/CGPT-help/jotandgleam", script: "dev", port: 8080, portArgs: ["--port"] },
  "GPT Omni Agents": { cwd: "/Users/rajav/Documents/Coding/CGPT-help/gptomniagents", script: "dev", port: 8140, portArgs: ["--port"] },
  "GPT Telugu": { cwd: "/Users/rajav/Documents/Coding/CGPT-help/gpttelugu", script: "dev", port: 8141, portArgs: ["--port"] },
  QuestKid: { cwd: "/Users/rajav/Documents/Coding/Claude-help/dad-quiz-kids", script: "dev", port: 8101, portArgs: ["--port"] },
  "Wonder Workshop": { cwd: "/Users/rajav/Documents/Coding/Claude-help/draw-arrt", script: "dev", port: 8102, portArgs: ["--port"] },
  "Chess for Fun": { cwd: "/Users/rajav/Documents/Coding/Claude-help/chess-for-fun", script: "dev", port: 8103, portArgs: ["--port"] },
  "Meenu's Bow World": { cwd: "/Users/rajav/Documents/Coding/CGPT-help/kidshlo", script: "dev", port: 8104, portArgs: ["--port"] },
  Shruti: { cwd: "/Users/rajav/Documents/Coding/Claude-help/learnpooja", script: "dev", port: 8105, portArgs: ["--port"] },
  "Story Buddy AI": { cwd: "/Users/rajav/Documents/Coding/Claude-help/story-buddy-ai", script: "dev", port: 8106, portArgs: ["-p"] },
  "Telugu Tales": { cwd: "/Users/rajav/Documents/Coding/Claude-help/telugu-tales", script: "dev", port: 8107, portArgs: ["-p"] },
  "Tic Tac Toe": { cwd: "/Users/rajav/Documents/Coding/Claude-help/tic-tac-toe", script: "dev", port: 8109, portArgs: ["--port"] },
  KeyQuest: { cwd: "/Users/rajav/Documents/Coding/Claude-help/typing-kids-app", script: "dev", port: 8110, portArgs: ["--port"] },
  DragonHub: { cwd: "/Users/rajav/Documents/Coding/CGPT-help/wingsdemo-main", script: "dev", port: 8111, portArgs: ["--port"] },
};

const active = new Map();

function json(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Private-Network": "true",
    "Cache-Control": "no-store",
    "Content-Type": "application/json",
  });
  res.end(JSON.stringify(payload));
}

async function waitForServer(appPort, timeoutMs = 20000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    try {
      const response = await fetch(`http://127.0.0.1:${appPort}`);
      if (response.status < 500) return true;
    } catch {
      // The app is still booting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return false;
}

async function start(projectName) {
  const config = launchers[projectName];
  if (!config) return { ok: false, error: "This app has no local launch configuration yet." };

  const cwd = config.cwd ?? repoRoot;
  if (!existsSync(path.join(cwd, "package.json"))) {
    return { ok: false, error: "The app repository is not present on this laptop." };
  }

  const existing = active.get(projectName);
  if (existing && existing.exitCode === null) {
    const ready = await waitForServer(config.port);
    return ready
      ? { ok: true, alreadyRunning: true, url: `http://localhost:${config.port}` }
      : { ok: false, error: "The app did not respond on its local port." };
  }

  // Already started some other way: just open it, don't launch a second copy.
  if (await waitForServer(config.port, 600)) {
    return { ok: true, alreadyRunning: true, url: `http://localhost:${config.port}` };
  }

  const command = ["run", config.script ?? "dev"];
  if (config.portArgs) {
    command.push("--", ...config.portArgs, String(config.port));
  }
  const child = spawn("npm", command, { cwd, detached: false, stdio: "inherit" });
  active.set(projectName, child);
  child.on("exit", () => active.delete(projectName));
  const ready = await waitForServer(config.port);
  if (!ready) {
    return { ok: false, error: "The app did not finish starting on its local port." };
  }
  return { ok: true, started: true, url: `http://localhost:${config.port}` };
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") return json(res, 204, {});
  const url = new URL(req.url ?? "/", `http://localhost:${port}`);
  if (url.pathname === "/health") return json(res, 200, { ok: true });
  if (url.pathname === "/start") {
    const origin = req.headers.origin ?? "";
    const isLocalDashboard = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    if (!isLocalDashboard && url.searchParams.get("password") !== launchPassword) {
      return json(res, 401, { ok: false, error: "Wrong password" });
    }
    const result = await start(url.searchParams.get("project") ?? "");
    return json(res, result.ok ? 200 : 404, result);
  }
  return json(res, 404, { ok: false, error: "Not found" });
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") process.exit(0); // another copy is already serving
  throw error;
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Portfolio local launcher ready at http://localhost:${port}`);
});
