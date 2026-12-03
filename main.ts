// Entry for make.fun "One-Line Office Joke Laugh-Off": writes one office joke to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Return-to-office means I commute 90 minutes to join the same Zoom call as the guy next to me, and hear everything he says twice, two seconds apart.";

// The gate takes 1 to 200 characters of UTF-8 text on one line.
if (JOKE.trim().length === 0 || [...JOKE].length > 200 || JOKE.includes("\n")) {
  throw new Error("joke breaks the gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
