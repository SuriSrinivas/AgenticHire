import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const specsRoot = path.resolve(__dirname, "../../../specs");

export function loadSpec(relativePath) {
  const specPath = path.resolve(specsRoot, relativePath);
  if (!specPath.startsWith(specsRoot)) {
    throw new Error("Invalid spec path");
  }
  return JSON.parse(fs.readFileSync(specPath, "utf8"));
}

export function loadHiringSpec(specId = "frontend-developer") {
  return loadSpec(`hiring/${specId}.json`);
}

export function loadWorkflowSpec(specId = "default-hiring-workflow") {
  return loadSpec(`workflow/${specId}.json`);
}

export function loadRetryPolicy() {
  return loadSpec("system/retry-policy.json");
}

export function loadScoringSpec() {
  return loadSpec("evaluation/scoring.json");
}
