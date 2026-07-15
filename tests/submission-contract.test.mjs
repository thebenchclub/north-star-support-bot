import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Q&A guide covers every deterministic answer and the returns link", async () => {
  const text = await read("configuration/north-star-bubblav-qa-entry-guide.md");
  for (const phrase of [
    "Order 111",
    "Order 222",
    "Order 333",
    "Invalid order",
    "30 days",
    "3–5 business days",
    "1–2 business days",
    "simulated Live Agent",
    "main menu",
    "I didn’t understand",
    "#returns",
    "demo111@northstar.example",
    "demo222@northstar.example",
    "demo333@northstar.example",
    "waterproof hiking jacket",
    "two-person camping tent",
    "insulated sleeping bag",
    "do not have my order number"
  ]) assert.match(text, new RegExp(phrase, "i"));
});

test("test matrix covers all required scenarios", async () => {
  const csv = await read("testing/north-star-test-matrix.csv");
  assert.ok(csv.trim().split("\n").length >= 16);
  for (const id of ["ORD-111", "ORD-222", "ORD-333", "ORD-BAD", "ORD-CONT-111", "ORD-CONT-222", "ORD-CONT-333", "EMAIL-ASK", "EMAIL-111", "EMAIL-222", "EMAIL-333", "EMAIL-BAD", "RET-01", "SHIP-01", "REC-01", "HAND-01", "FALL-01", "MENU-01", "PUBLIC-01"]) {
    assert.match(csv, new RegExp(id));
  }
});

test("video runbook includes four use cases and fallback", async () => {
  const text = await read("testing/north-star-video-demo-script.md");
  for (const phrase of ["Order tracking", "demo111@northstar.example", "waterproof hiking jacket", "Returns", "Product recommendation", "Live Agent", "Fallback", "2:30"]) {
    assert.match(text, new RegExp(phrase, "i"));
  }
});

test("repository handoff explains local, GitHub Pages, and BubblaV setup", async () => {
  const text = await read("README.md");
  for (const phrase of ["npm test", "python3 -m http.server 4173", "GitHub Pages", "BubblaV", "Knowledge → Files", "Knowledge → Q&A"]) {
    assert.match(text, new RegExp(phrase, "i"));
  }
});

test("website identifier writer validates and updates config.js", async () => {
  const script = await read("scripts/set-bubblav-site-id.mjs");
  assert.match(script, /\^\[A-Za-z0-9_-\]/);
  assert.match(script, /writeFile/);
  assert.match(script, /bubblavSiteId/);
  assert.match(script, /config\.js/);
});
