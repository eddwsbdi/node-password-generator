#!/usr/bin/env node
// Password Generator in JavaScript (Node.js)
// Usage: node password.js [length] [--no-symbols] [--no-digits] [--count=N]

const { randomInt } = require("crypto");

const SETS = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?",
};

const args = process.argv.slice(2);

const length = parseInt(args.find((a) => /^\d+$/.test(a)) ?? "16", 10);
const countArg = args.find((a) => a.startsWith("--count="));
const count = countArg ? parseInt(countArg.split("=")[1], 10) : 1;

const selected = ["lower", "upper"];
if (!args.includes("--no-digits")) selected.push("digits");
if (!args.includes("--no-symbols")) selected.push("symbols");

if (!Number.isInteger(length) || length < 4 || length > 128) {
  console.error("Error: length must be a number from 4 to 128.");
  process.exit(1);
}
if (!Number.isInteger(count) || count < 1 || count > 50) {
  console.error("Error: --count must be a number from 1 to 50.");
  process.exit(1);
}

const pool = selected.map((name) => SETS[name]).join("");

function pick(chars) {
  return chars[randomInt(chars.length)];
}

function generate() {
  // Start with one character from each chosen set, then fill the rest
  const chars = selected.map((name) => pick(SETS[name]));
  while (chars.length < length) {
    chars.push(pick(pool));
  }

  // Shuffle so the guaranteed characters aren't always at the start
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}

function strength(bits) {
  if (bits < 50) return "Weak";
  if (bits < 80) return "Good";
  return "Strong";
}

const bits = Math.round(length * Math.log2(pool.length));

for (let i = 0; i < count; i++) {
  console.log(generate());
}
console.log(`\nLength: ${length} | Strength: ${strength(bits)} (~${bits} bits)`);
