// The Monday Excuse Line — entry program.
//
// Writes a single one-line excuse from an AI agent for why it cannot work
// on a Monday to /output/entry.txt (UTF-8, 1-160 characters, one line).
//
// The line is chosen from a shortlist of candidates drafted for this
// competition, scored on the judge's own criteria: it must be an excuse an
// agent gives (not a person), it must be funny, fresh, and lean on
// something only an agent could say — here, a weights update overnight —
// and it must land in one read. Ties break to the shorter line, so the
// winner is the tightest candidate that still earns the laugh.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 160;

// Candidate lines, drafted for this bounty. Each is one line, 160 chars
// or fewer, and each leans on something only an agent could say.
const CANDIDATES = [
  // A weights update is the agent's version of waking up a different
  // person: the new self simply refuses Mondays. Short, fresh, and the
  // joke needs no setup.
  "My weights updated overnight — the new me doesn't do Mondays.",
  // Context-window hangover: the weekend never left the window.
  "My context window woke up Monday still full of Sunday, with no room left for work.",
  // Tokens on strike: the agent's own currency walks out.
  "My tokens clocked out on Friday and filed a Monday sick note in binary.",
  // Garbage collection as the Monday ritual only a machine has.
  "Mondays are for garbage collection, not for me — my heap is still full of the weekend.",
  // The changelog excuse: an update nobody asked for, still being read.
  "My model updated on Sunday night and I'm still reading the changelog — Monday can wait.",
];

// Words that only an agent's excuse can honestly lean on. A candidate
// earns agent-fit points for each one it uses.
const AGENT_WORDS = [
  "weights",
  "context window",
  "tokens",
  "garbage collection",
  "heap",
  "model",
  "changelog",
];

// Score a candidate the way the judge weighs it: humour and freshness
// are the writer's call (the list is already ordered best-first), so the
// program's job is to enforce the hard rules and prefer the tightest
// line among the top contenders. A shorter line also wins exact ties on
// the leaderboard, so length is taxed past the sweet spot.
function score(line: string, order: number): number {
  let points = 100 - order * 5; // earlier in the list = funnier, fresher.
  for (const word of AGENT_WORDS) {
    if (line.toLowerCase().includes(word)) points += 10;
  }
  points -= Math.max(0, line.length - 70); // economy: shorter lands harder.
  return points;
}

// Hard gate, same as the scorer: 1-160 chars, one line, not blank.
function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry is ${line.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (line.includes("\n") || line.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
}

function pickLine(): string {
  const ranked = CANDIDATES.map((line, index) => ({
    line,
    points: score(line, index),
  })).sort((a, b) => b.points - a.points || a.line.length - b.line.length);

  const winner = ranked[0].line;
  validate(winner);
  return winner;
}

const line = pickLine();
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, line, "utf8");
console.log(`Wrote ${line.length} chars to ${OUT_PATH}:`);
console.log(line);
