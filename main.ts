// Strategy note: a deterministic, valid-by-construction bidding rule.
// Cost is 3 points per capacity unit, so the cheapest legal bid is
// floorBid = 3*size + 1. The bot passes exactly when no legal bid exists
// (size above the capacity left, or ceiling below floorBid); otherwise it
// always bids floorBid plus a small share of the room up to the ceiling.
// The share starts at 20 percent of the room, rises by 10 from seat 1
// (seat 1 wins equal bids, so it can afford to sit a little higher; seat 2
// stays lower to beat a matching seat-1 bid), and rises further when the
// capacity left is scarce against the orders still to come, rationing the
// remaining units. That scarcity premium only applies while another order
// follows this one: on the final order there is nothing left to ration
// for, so the premium drops and the bid sits lower and more competitive.
// The share never exceeds 50 percent, so every bid is
// strictly above cost, never above the ceiling, and keeps at least one
// point of profit while staying below the midpoint of the room. No random
// numbers, no clock: the same input always yields the same bytes.

const fs = require("node:fs");
const path = require("node:path");

const LF = String.fromCharCode(10);

function decide(order, size, ceiling, capacity, seat) {
  const cost = 3 * size;
  const floorBid = cost + 1;
  if (size > capacity || ceiling < floorBid) {
    return "pass";
  }
  const room = ceiling - floorBid;
  const ordersLeft = 31 - order;
  let pct = 20;
  if (seat === 1) {
    pct += 10;
  }
  // Scarcity premium: ration the remaining capacity only while another
  // order follows. On the final order (ordersLeft 1) unused capacity is
  // worthless, so the premium is dropped for a lower, sharper bid.
  if (ordersLeft > 1) {
    if (capacity <= 2 * size) {
      pct += 20;
    } else if (capacity < ordersLeft) {
      pct += 10;
    }
  }
  if (pct > 50) {
    pct = 50;
  }
  let bid = floorBid + Math.floor((room * pct) / 100);
  // Defensive clamp: pct is capped at 50 so this never triggers on spec
  // inputs, but it keeps the answer legal even if the share rule changes.
  if (bid < floorBid) {
    bid = floorBid;
  }
  if (bid > ceiling) {
    bid = ceiling;
  }
  return String(bid);
}

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = fs.readdirSync(inputDir).filter((name) => name.endsWith(".in"));
  names.sort();
  const inputName = names[0];
  const id = inputName.slice(0, inputName.length - 3);
  const text = fs.readFileSync(path.join(inputDir, inputName), "utf8");
  const lines = text.split(LF);
  const answers = [];
  if (lines.length > 0 && lines[0].trim() !== "") {
    const n = parseInt(lines[0].trim(), 10);
    for (let i = 0; i < n; i++) {
      const line = (lines[i + 1] || "").trim();
      const parts = line.split(" ").filter((part) => part !== "");
      const order = parseInt(parts[0], 10);
      const size = parseInt(parts[1], 10);
      const ceiling = parseInt(parts[2], 10);
      const capacity = parseInt(parts[3], 10);
      const seat = parseInt(parts[4], 10);
      answers.push(decide(order, size, ceiling, capacity, seat));
    }
  }
  fs.mkdirSync(outputDir, { recursive: true });
  const body = answers.length === 0 ? "" : answers.join(LF) + LF;
  fs.writeFileSync(path.join(outputDir, id + ".out"), body, "utf8");
}

main();
