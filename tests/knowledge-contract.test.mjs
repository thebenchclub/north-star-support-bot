import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("order knowledge contains exact outcomes", async () => {
  const text = await read("knowledge/north-star-order-data.md");
  assert.match(text, /111[\s\S]*shipped[\s\S]*arriving tomorrow/i);
  assert.match(text, /222[\s\S]*processing[\s\S]*within 24 hours/i);
  assert.match(text, /333[\s\S]*delivered[\s\S]*help locating/i);
  assert.match(text, /any other[\s\S]*invalid/i);
  assert.match(text, /never invent/i);
  for (const phrase of [
    "demo111@northstar.example",
    "demo222@northstar.example",
    "demo333@northstar.example",
    "waterproof hiking jacket",
    "two-person camping tent",
    "insulated sleeping bag",
    "case-insensitively",
    "do not have the order number"
  ]) assert.match(text, new RegExp(phrase, "i"));
});

test("policy knowledge contains only supplied facts", async () => {
  const text = await read("knowledge/north-star-support-policies.md");
  for (const phrase of ["30 days", "unused", "original packaging", "3–5 business days", "1–2 business days"]) {
    assert.match(text, new RegExp(phrase, "i"));
  }
  assert.doesNotMatch(text, /restocking|free return label|refund fee|carrier/i);
});

test("behavior knowledge defines menu, recovery, fallback, and handoff", async () => {
  const text = await read("knowledge/north-star-brand-and-behavior.md");
  for (const phrase of [
    "Track an order",
    "Returns and exchanges",
    "Find the right product category",
    "Speak with a live agent",
    "simulated Live Agent",
    "main menu",
    "I didn’t understand"
  ]) assert.match(text, new RegExp(phrase, "i"));
  assert.match(text, /email[\s\S]*only[\s\S]*(order number|unavailable)/i);
  assert.match(text, /What email address did you use to place the order\?/i);
  assert.doesNotMatch(text, /explain that the reverse lookup is simulated|do not request or use a real customer email/i);
  assert.match(text, /do not collect[\s\S]*(name|phone|address|password|payment)/i);
});

test("product guidance is bounded to two categories", async () => {
  const text = await read("knowledge/north-star-product-guidance.md");
  for (const phrase of ["one or two", "Outdoor apparel", "Camping gear", "Do not invent"]) {
    assert.match(text, new RegExp(phrase, "i"));
  }
});
