import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("page makes North Star the apparent chatbot home", async () => {
  const html = await read("index.html");
  for (const phrase of [
    "North Star Support Bot",
    "Home of the North Star chatbot",
    "Track an order",
    "Returns &amp; exchanges",
    "Product guidance",
    "Live Agent",
    "Order 111",
    "Order 222",
    "Order 333",
    "demo111@northstar.example",
    "Email lookup",
    "30-day returns",
    "3–5 business days",
    "1–2 business days"
  ]) assert.match(html, new RegExp(phrase, "i"));
});

test("page is accessible and loads local assets", async () => {
  const html = await read("index.html");
  for (const pattern of [
    /<html lang="en">/,
    /<meta name="viewport"/,
    /<main id="main-content">/,
    /aria-live="polite"/,
    /src="config\.js"/,
    /src="script\.js"/
  ]) assert.match(html, pattern);
});

test("widget loader uses a valid BubblaV website identifier", async () => {
  const config = await read("config.js");
  const script = await read("script.js");
  assert.match(config, /bubblavSiteId:\s*"[A-Za-z0-9_-]{6,}"/);
  assert.match(script, /https:\/\/www\.bubblav\.com\/widget\.js/);
  assert.match(script, /dataset\.siteId/);
  assert.match(script, /if \(!siteId\)/);
});

test("prompt feedback appears before clipboard permission resolves", async () => {
  const script = await read("script.js");
  const fallbackIndex = script.indexOf("setStatus(`Try this prompt");
  const clipboardIndex = script.indexOf("await navigator.clipboard.writeText");
  assert.ok(fallbackIndex >= 0, "missing immediate prompt feedback");
  assert.ok(clipboardIndex >= 0, "missing clipboard write");
  assert.ok(fallbackIndex < clipboardIndex, "prompt feedback must not wait for clipboard permission");
});

test("styles include mobile, focus, and reduced-motion rules", async () => {
  const css = await read("styles.css");
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
