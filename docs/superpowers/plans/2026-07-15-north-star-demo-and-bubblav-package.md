# North Star Demo and BubblaV Package Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish a static North Star Support Bot demonstration site, prepare the complete BubblaV knowledge/configuration package, connect the BubblaV widget, and verify every evaluator-required behavior.

**Architecture:** GitHub Pages serves a framework-free HTML/CSS/JavaScript test surface. BubblaV supplies the chatbot runtime and retrieves facts from four focused Markdown files plus curated Q&A entries; the three simulated orders remain knowledge records rather than API data. Node's built-in test runner verifies static content contracts before publication.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, Node.js built-in test runner, GitHub Pages, BubblaV knowledge files and Q&A.

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

## Global Constraints

- Product name: `North Star Support Bot`.
- Voice: friendly, helpful, outdoorsy, concise.
- Order `111`: shipped, arriving tomorrow.
- Order `222`: processing, ships within 24 hours.
- Order `333`: delivered, followed by an offer to help locate it.
- Every other order number is invalid.
- Returns: 30 days, unused items, original packaging required.
- Standard shipping: 3–5 business days; expedited shipping: 1–2 business days.
- Product guidance may recommend only `Outdoor apparel` or `Camping gear` after one or two questions.
- Human handoff is a simulated `Live Agent` state, collects no personal information, and permits main-menu recovery.
- No custom backend, commerce platform, evaluator API key, evaluator account, or paid evaluator action.
- No credentials, personal information, or secret values in Git.
- Evaluators test the final chatbot from one public URL.

## File Map

| File | Responsibility |
|---|---|
| `package.json` | Zero-dependency verification command. |
| `index.html` | Public product page and evaluator prompts. |
| `styles.css` | Responsive outdoor visual system. |
| `config.js` | Public BubblaV website identifier after connection. |
| `script.js` | Conditional widget loader and page interactions. |
| `scripts/set-bubblav-site-id.mjs` | Validates and writes the website identifier. |
| `knowledge/*.md` | Four focused BubblaV-uploadable sources. |
| `configuration/*.md` | Copy-ready Q&A and dashboard setup. |
| `testing/*` | Acceptance matrix and 2–3 minute video runbook. |
| `tests/*.test.mjs` | Static content, page, and submission contracts. |
| `README.md` | Local, publication, BubblaV, and handoff instructions. |

---

### Task 1: Static GitHub Pages Product Site

**Files:**
- Create: `package.json`
- Create: `tests/site-contract.test.mjs`
- Create: `index.html`
- Create: `styles.css`
- Create: `config.js`
- Create: `script.js`

**Interfaces:**
- Consumes: Exact facts in the accepted design specification.
- Produces: A crawlable public page and a widget loader that consumes `window.NORTH_STAR_CONFIG.bubblavSiteId`.

- [ ] **Step 1: Add the test command**

Create `package.json`:

```json
{
  "name": "north-star-support-bot",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": { "test": "node --test tests/*.test.mjs" }
}
```

- [ ] **Step 2: Write the failing site contract**

```javascript
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("page exposes the product and required flows", async () => {
  const html = await read("index.html");
  for (const phrase of ["North Star Support Bot", "Track an order", "Returns &amp; exchanges", "Product guidance", "Live Agent", "Order 111", "Order 222", "Order 333", "30-day returns", "3–5 business days", "1–2 business days"]) assert.match(html, new RegExp(phrase, "i"));
});

test("page is accessible and loads local assets", async () => {
  const html = await read("index.html");
  for (const pattern of [/<html lang="en">/, /<meta name="viewport"/, /<main id="main-content">/, /aria-live="polite"/, /src="config\.js"/, /src="script\.js"/]) assert.match(html, pattern);
});

test("widget loader waits for a website identifier", async () => {
  const config = await read("config.js");
  const script = await read("script.js");
  assert.match(config, /bubblavSiteId:\s*""/);
  assert.match(script, /https:\/\/www\.bubblav\.com\/widget\.js/);
  assert.match(script, /dataset\.siteId/);
  assert.match(script, /if \(!siteId\)/);
});

test("styles include mobile, focus, and reduced-motion rules", async () => {
  const css = await read("styles.css");
  assert.match(css, /@media \(max-width: 760px\)/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
```

Save this as `tests/site-contract.test.mjs`, run `npm test`, and expect `ENOENT` for `index.html`.

- [ ] **Step 3: Create the semantic page**

Create `index.html`:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Test North Star Support Bot for outdoor apparel and camping gear support.">
  <title>North Star Support Bot | Customer Support Demo</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <header class="site-header"><a class="brand" href="#top"><span aria-hidden="true">✦</span> North Star</a><a href="#test-guide">Evaluator guide</a></header>
  <main id="main-content">
    <section class="hero" id="top">
      <p class="eyebrow">Outdoor support, ready when you are</p>
      <h1>North Star Support Bot</h1>
      <p class="hero-copy">A friendly support demonstration for outdoor apparel and camping gear. Test orders, returns, shipping, product guidance, and handoff.</p>
      <div class="actions"><button type="button" data-chat-launch>Open the support bot</button><a href="#test-guide">See test prompts</a></div>
      <p class="chat-status" data-chat-status aria-live="polite">The chatbot connection will appear after BubblaV setup.</p>
    </section>
    <section class="support-grid" aria-labelledby="support-title">
      <div class="section-intro"><p class="eyebrow">What the bot handles</p><h2 id="support-title">Four clear support paths</h2></div>
      <article><span>01</span><h3>Track an order</h3><p>Check an approved demonstration order.</p></article>
      <article><span>02</span><h3>Returns &amp; exchanges</h3><p>Review 30-day returns for unused items in original packaging.</p></article>
      <article><span>03</span><h3>Product guidance</h3><p>Answer one or two questions and receive a product-category recommendation.</p></article>
      <article><span>04</span><h3>Live Agent</h3><p>Enter a simulated handoff, continue with the bot, or return to the main menu.</p></article>
    </section>
    <section class="policy-band" id="returns" aria-labelledby="policy-title">
      <div><p class="eyebrow">Known facts only</p><h2 id="policy-title">Simple policies, exact answers</h2></div>
      <div><h3>Returns</h3><p>30-day returns. Items must be unused and in original packaging.</p></div>
      <div><h3>Shipping</h3><p>Standard: 3–5 business days.<br>Expedited: 1–2 business days.</p></div>
    </section>
    <section class="test-guide" id="test-guide" aria-labelledby="guide-title">
      <p class="eyebrow">Evaluator guide</p><h2 id="guide-title">Try every required flow</h2>
      <div class="prompt-list">
        <button type="button" data-prompt="Where is Order 111?">“Where is Order 111?”</button>
        <button type="button" data-prompt="Track Order 222">“Track Order 222.”</button>
        <button type="button" data-prompt="Was Order 333 delivered?">“Was Order 333 delivered?”</button>
        <button type="button" data-prompt="Can I return an unused item?">“Can I return an unused item?”</button>
        <button type="button" data-prompt="How long is expedited shipping?">“How long is expedited shipping?”</button>
        <button type="button" data-prompt="Help me choose gear for an overnight trip">“Help me choose gear for an overnight trip.”</button>
        <button type="button" data-prompt="I want a real person">“I want a real person.”</button>
        <button type="button" data-prompt="Can you tune my bicycle?">“Can you tune my bicycle?”</button>
      </div>
      <p>This demonstration uses Orders 111, 222, and 333. Every other number must be rejected.</p>
    </section>
  </main>
  <footer><span>North Star Support Bot</span><span>Simulated customer-support experience</span></footer>
  <script src="config.js"></script><script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 4: Create the complete visual system**

Create `styles.css`:

```css
:root{--canvas:#f4f1e8;--paper:#fffdf7;--ink:#173a32;--muted:#587067;--accent:#d68a2d;--line:#c8d0c5;--max:1180px}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--canvas);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;line-height:1.5}a{color:inherit}button,a{-webkit-tap-highlight-color:transparent}:focus-visible{outline:3px solid var(--accent);outline-offset:4px}.skip-link{position:fixed;left:1rem;top:-5rem;z-index:20;background:var(--ink);color:#fff;padding:.75rem 1rem}.skip-link:focus{top:1rem}.site-header,main,footer{width:min(calc(100% - 2rem),var(--max));margin-inline:auto}.site-header{min-height:76px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line)}.site-header a{text-decoration:none;font-weight:800}.brand span{color:var(--accent)}.hero{min-height:570px;display:grid;align-content:center;max-width:850px;padding:5rem 0}.eyebrow{margin:0 0 1rem;color:var(--accent);font-size:.82rem;font-weight:900;letter-spacing:.13em;text-transform:uppercase}h1,h2,h3,p{text-wrap:pretty}h1{max-width:760px;margin:0;font-size:clamp(3.6rem,9vw,7.4rem);line-height:.92;letter-spacing:-.055em}h2{margin:0;font-size:clamp(2.1rem,5vw,4rem);line-height:1;letter-spacing:-.035em}h3{margin:.75rem 0 .4rem;font-size:1.25rem}.hero-copy{max-width:680px;margin:2rem 0;color:var(--muted);font-size:clamp(1.08rem,2vw,1.35rem)}.actions{display:flex;flex-wrap:wrap;gap:.8rem}.actions button,.actions a{border:1px solid var(--ink);padding:.9rem 1.15rem;font:inherit;font-weight:800;text-decoration:none;cursor:pointer}.actions button{background:var(--ink);color:#fff}.chat-status{min-height:1.5em;margin-top:1rem;color:var(--muted);font-size:.92rem}.support-grid{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--line);border-left:1px solid var(--line)}.section-intro{grid-column:1/-1;padding:3.5rem 0 2rem;border-right:1px solid var(--line);border-bottom:1px solid var(--line)}.support-grid article{min-height:250px;padding:1.5rem;background:var(--paper);border-right:1px solid var(--line);border-bottom:1px solid var(--line)}.support-grid article span{color:var(--accent);font-size:.78rem;font-weight:900}.support-grid article p,.policy-band p{color:var(--muted)}.policy-band{margin-top:7rem;padding:3rem 0;display:grid;grid-template-columns:2fr 1fr 1fr;gap:2rem;border-block:1px solid var(--line)}.test-guide{padding:7rem 0}.prompt-list{display:grid;grid-template-columns:repeat(2,1fr);gap:.75rem;margin-top:2.5rem}.prompt-list button{min-height:64px;border:1px solid var(--line);background:var(--paper);color:var(--ink);padding:1rem;text-align:left;font:inherit;font-weight:750;cursor:pointer}.prompt-list button:hover{border-color:var(--accent)}footer{min-height:110px;display:flex;align-items:center;justify-content:space-between;gap:1rem;border-top:1px solid var(--line);color:var(--muted)}@media (max-width:760px){.hero{min-height:auto;padding:4rem 0}h1{font-size:clamp(3rem,18vw,5.2rem)}.support-grid,.policy-band,.prompt-list{grid-template-columns:1fr}.support-grid{border-left:0}.policy-band{margin-top:4rem}footer{align-items:flex-start;flex-direction:column;justify-content:center}}@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
```

- [ ] **Step 5: Create the configuration and widget loader**

`config.js`:

```javascript
window.NORTH_STAR_CONFIG = Object.freeze({ bubblavSiteId: "" });
```

`script.js`:

```javascript
(() => {
  const status = document.querySelector("[data-chat-status]");
  const siteId = window.NORTH_STAR_CONFIG?.bubblavSiteId?.trim() ?? "";
  const setStatus = (message) => { if (status) status.textContent = message; };
  document.querySelectorAll("[data-chat-launch]").forEach((button) => button.addEventListener("click", () => setStatus(siteId ? "Chat is ready. Use the bubble in the lower-right corner." : "The public page is ready. Connect its BubblaV website record to activate chat.")));
  document.querySelectorAll("[data-prompt]").forEach((button) => button.addEventListener("click", async () => {
    const prompt = button.dataset.prompt ?? "";
    await navigator.clipboard?.writeText(prompt).catch(() => {});
    setStatus(`Prompt copied: ${prompt} Open the chat bubble and paste it.`);
  }));
  if (!siteId) return;
  const widget = document.createElement("script");
  widget.src = "https://www.bubblav.com/widget.js";
  widget.dataset.siteId = siteId;
  widget.async = true;
  widget.addEventListener("load", () => setStatus("Chat is connected. Use the bubble in the lower-right corner."));
  widget.addEventListener("error", () => setStatus("The chat service could not load. Refresh and try again."));
  document.body.append(widget);
})();
```

- [ ] **Step 6: Confirm green and commit**

Save this test file, then run: `npm test`

Expected: 4 tests pass, 0 fail.

```bash
git add package.json index.html styles.css config.js script.js tests/site-contract.test.mjs
git commit -m "feat: build North Star demo page"
```

---

### Task 2: BubblaV Knowledge Package

**Files:**
- Create: `tests/knowledge-contract.test.mjs`
- Create: `knowledge/north-star-brand-and-behavior.md`
- Create: `knowledge/north-star-support-policies.md`
- Create: `knowledge/north-star-order-data.md`
- Create: `knowledge/north-star-product-guidance.md`

**Interfaces:**
- Consumes: `docs/superpowers/specs/2026-07-14-north-star-support-bot-design.md`.
- Produces: Four direct-upload Markdown files used by BubblaV, Q&A, and testing.

- [ ] **Step 1: Confirm the test command**

Verify `package.json` still contains:

```json
{
  "name": "north-star-support-bot",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": { "test": "node --test tests/*.test.mjs" }
}
```

- [ ] **Step 2: Write the failing knowledge contract**

Create `tests/knowledge-contract.test.mjs`:

```javascript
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
});

test("policy knowledge contains supplied facts", async () => {
  const text = await read("knowledge/north-star-support-policies.md");
  for (const phrase of ["30 days", "unused", "original packaging", "3–5 business days", "1–2 business days"]) assert.match(text, new RegExp(phrase, "i"));
  assert.doesNotMatch(text, /restocking|free return label|refund fee|carrier/i);
});

test("behavior knowledge defines recovery", async () => {
  const text = await read("knowledge/north-star-brand-and-behavior.md");
  for (const phrase of ["Track an order", "Returns and exchanges", "Find the right product category", "Speak with a live agent", "simulated Live Agent", "main menu", "I didn’t understand"]) assert.match(text, new RegExp(phrase, "i"));
  assert.match(text, /do not collect[\s\S]*(name|email|phone)/i);
});

test("product guidance is bounded", async () => {
  const text = await read("knowledge/north-star-product-guidance.md");
  for (const phrase of ["one or two", "Outdoor apparel", "Camping gear", "Do not invent"]) assert.match(text, new RegExp(phrase, "i"));
});
```

- [ ] **Step 3: Confirm the red state**

Run: `npm test`

Expected: FAIL with `ENOENT` for missing `knowledge/` files.

- [ ] **Step 4: Create the exact knowledge content**

`knowledge/north-star-brand-and-behavior.md`:

```markdown
# North Star Support Bot — Brand and Behavior
You are North Star Support Bot, a customer-support demonstration for a North American business specializing in outdoor apparel and camping gear. Be friendly, helpful, outdoorsy, and concise.

## Main menu
1. Track an order
2. Returns and exchanges
3. Find the right product category
4. Speak with a live agent

After every resolution, offer more help or the main menu. Treat “main menu,” “start over,” and “something else” as menu requests.

## Simulated Live Agent
Say: “You’re now in the simulated Live Agent state. No real agent is being contacted in this demonstration. You can continue with me or return to the main menu.” Do not collect a name, email address, phone number, address, or other personal information.

## Fallback
Say: “I didn’t understand that request. I can help track an order, explain returns and shipping, recommend a product category, or move to the simulated Live Agent state.” Never answer from general internet knowledge or invent facts.
```

`knowledge/north-star-support-policies.md`:

```markdown
# North Star Support Bot — Support Policies
## Returns and exchanges
- Returns are accepted within 30 days.
- Items must be unused.
- Original packaging is required.
- Direct customers to the Returns section of the demonstration page.

Do not add refund timing, labels, fees, exclusions, exchange inventory, or payment details.

## Shipping
- Standard shipping takes 3–5 business days.
- Expedited shipping takes 1–2 business days.
Do not promise a delivery date or infer a shipping method.
```

`knowledge/north-star-order-data.md`:

```markdown
# North Star Support Bot — Simulated Order Data
Ask for the order number if none is supplied. Treat `111`, `Order 111`, and `#111` as the same value.

| Order number | Exact outcome |
|---|---|
| 111 | The order has shipped and is arriving tomorrow. |
| 222 | The order is processing and will ship within 24 hours. |
| 333 | The order was delivered. Ask whether the customer needs help locating it. |
| Any other order number | The order number is invalid. Ask the customer to check it and retry, or offer the simulated Live Agent state. |

Never invent an order, link, carrier, address, status, or date. Offer more help or the main menu after lookup.
```

`knowledge/north-star-product-guidance.md`:

```markdown
# North Star Support Bot — Product Category Guidance
Ask one or two concise questions: what activity or trip is planned, and what conditions or trip type are expected.

- Outdoor apparel — clothing, layering, or protection from conditions.
- Camping gear — campsite, shelter, sleeping, or overnight equipment.

Explain the category choice in one sentence. Do not invent a product, price, size, specification, inventory status, review, promotion, or guarantee.
```

- [ ] **Step 5: Confirm green and commit**

Run: `npm test`

Expected: 8 tests pass, 0 fail.

```bash
git add tests/knowledge-contract.test.mjs knowledge/
git commit -m "feat: add BubblaV knowledge package"
```

---

### Task 3: Setup Guide and Submission Evidence

**Files:**
- Create: `tests/submission-contract.test.mjs`
- Create: `configuration/north-star-bubblav-qa-entry-guide.md`
- Create: `configuration/north-star-bubblav-setup-checklist.md`
- Create: `testing/north-star-test-matrix.csv`
- Create: `testing/north-star-video-demo-script.md`
- Create: `scripts/set-bubblav-site-id.mjs`
- Create: `README.md`

**Interfaces:**
- Consumes: The static site, knowledge package, and a website identifier copied from BubblaV after publication.
- Produces: Copy-ready dashboard configuration, deterministic widget setup, acceptance evidence, and repository handoff.

- [ ] **Step 1: Write the failing submission contract**

Create `tests/submission-contract.test.mjs`:

```javascript
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("Q&A guide covers deterministic answers", async () => {
  const text = await read("configuration/north-star-bubblav-qa-entry-guide.md");
  for (const phrase of ["Order 111", "Order 222", "Order 333", "invalid order", "30 days", "3–5 business days", "1–2 business days", "simulated Live Agent", "main menu", "I didn’t understand"]) assert.match(text, new RegExp(phrase, "i"));
});

test("matrix covers all required scenarios", async () => {
  const csv = await read("testing/north-star-test-matrix.csv");
  assert.ok(csv.trim().split("\n").length >= 16);
  for (const id of ["ORD-111", "ORD-222", "ORD-333", "ORD-BAD", "RET-01", "SHIP-01", "REC-01", "HAND-01", "FALL-01", "MENU-01"]) assert.match(csv, new RegExp(id));
});

test("video runbook includes all demonstrations", async () => {
  const text = await read("testing/north-star-video-demo-script.md");
  for (const phrase of ["Order tracking", "Returns", "Product recommendation", "Live Agent", "Fallback", "2:30"]) assert.match(text, new RegExp(phrase, "i"));
});

test("handoff explains verification and publication", async () => {
  const text = await read("README.md");
  for (const phrase of ["npm test", "python3 -m http.server 4173", "GitHub Pages", "BubblaV", "Knowledge → Files", "Knowledge → Q&A"]) assert.match(text, new RegExp(phrase, "i"));
});
```

Run `npm test`; expect existing tests to pass and these four tests to fail with `ENOENT`.

- [ ] **Step 2: Create copy-ready Q&A**

In `configuration/north-star-bubblav-qa-entry-guide.md`, create one `Question`, `Answer`, and `Validation prompts` section for each answer below:

```text
Order 111: Your order has shipped and is arriving tomorrow. Would you like anything else, or should I return to the main menu?
Order 222: Your order is processing and will ship within 24 hours. Would you like anything else, or should I return to the main menu?
Order 333: Your order was delivered. Do you need help locating it? You can also return to the main menu.
Invalid order: I couldn’t find that order number. Please check it and try again, or ask for the simulated Live Agent state.
Returns: Returns are accepted within 30 days. Items must be unused and in their original packaging.
Standard shipping: Standard shipping takes 3–5 business days.
Expedited shipping: Expedited shipping takes 1–2 business days.
Product guidance: I can help choose between Outdoor apparel and Camping gear. What activity or trip are you preparing for?
Live Agent: You’re now in the simulated Live Agent state. No real agent is being contacted in this demonstration. You can continue with me or return to the main menu.
Main menu: I can help track an order, explain returns and shipping, recommend a product category, or enter the simulated Live Agent state.
Fallback: I didn’t understand that request. I can help track an order, explain returns and shipping, recommend a product category, or move to the simulated Live Agent state.
```

- [ ] **Step 3: Create the dashboard checklist**

Write `configuration/north-star-bubblav-setup-checklist.md` with this sequence:

1. Publish the page and verify HTTPS access signed out.
2. Create a BubblaV website named `North Star Support Bot` with the public URL.
3. Set the bot name and four-choice welcome message.
4. Upload all four `knowledge/*.md` files through Dashboard → Knowledge → Files and wait for `Processed`.
5. Add each Q&A record through Dashboard → Knowledge → Q&A. For the Returns answer, create the Markdown link from the exact GitHub Pages URL plus `#returns` so the chatbot provides a working returns link.
6. Copy the website identifier and run `node scripts/set-bubblav-site-id.mjs "$BUBBLAV_SITE_ID"`.
7. Commit and push `config.js`.
8. Verify the widget signed out, then execute every test-matrix row.
9. Correct deterministic facts in Q&A before broader knowledge.

- [ ] **Step 4: Create the test matrix and video runbook**

Create `testing/north-star-test-matrix.csv` with this header:

```csv
id,use_case,prompt,expected_behavior,actual_behavior,result,evidence
```

Add these IDs with specific prompts and expected behavior: `ORD-ASK`, `ORD-111`, `ORD-222`, `ORD-333`, `ORD-BAD`, `ORD-VAR`, `RET-01`, `SHIP-01`, `SHIP-02`, `REC-01`, `REC-02`, `HAND-01`, `FALL-01`, `MENU-01`, `PUBLIC-01`. Keep the last three evidence fields empty until live execution.

Create `testing/north-star-video-demo-script.md` with this `2:30` timeline:

- `0:00–0:15` — Public no-login page.
- `0:15–0:40` — Order tracking for 111 and invalid 999.
- `0:40–1:05` — Returns with all three facts.
- `1:05–1:35` — Product recommendation with follow-ups.
- `1:35–1:55` — Live Agent and main-menu recovery.
- `1:55–2:15` — Fallback from a bicycle-repair request.
- `2:15–2:30` — Shipping facts and labeled deliverables.

- [ ] **Step 5: Add the validated identifier writer**

Create `scripts/set-bubblav-site-id.mjs`:

```javascript
import { writeFile } from "node:fs/promises";
const siteId = process.argv[2]?.trim() ?? "";
if (!/^[A-Za-z0-9_-]{6,}$/.test(siteId)) {
  console.error("Provide the BubblaV website identifier as the only argument.");
  process.exit(1);
}
await writeFile(new URL("../config.js", import.meta.url), `window.NORTH_STAR_CONFIG = Object.freeze({ bubblavSiteId: ${JSON.stringify(siteId)} });\n`, "utf8");
console.log("BubblaV website identifier written to config.js");
```

- [ ] **Step 6: Write the repository handoff**

`README.md` must contain project scope, supported behaviors, `npm test`, `python3 -m http.server 4173`, GitHub Pages publication from `main` root, BubblaV Knowledge → Files and Knowledge → Q&A paths, the identifier-writer command, test/video artifact paths, and the explicit statement that all data is simulated.

- [ ] **Step 7: Confirm green and commit**

Run: `npm test`

Expected: 12 tests pass, 0 fail.

```bash
git add README.md configuration/ testing/ scripts/set-bubblav-site-id.mjs tests/submission-contract.test.mjs
git commit -m "docs: add BubblaV setup and evaluator QA"
```

---

### Task 4: Local Browser Verification

**Files:**
- Modify only if a verified defect exists: `index.html`, `styles.css`, `script.js`, or `tests/*.test.mjs`.

**Interfaces:**
- Consumes: Complete static site and contracts.
- Produces: Local desktop, mobile, keyboard, and console evidence.

- [ ] Run `npm test`; expect 12 pass and 0 fail.
- [ ] Run `python3 -m http.server 4173` and open `http://localhost:4173`.
- [ ] Inspect at `1440 × 900` and `390 × 844`: no overlap, clipping, horizontal scroll, inaccessible control, missing focus state, or console error.
- [ ] Verify prompt-copy feedback and the unconfigured BubblaV explanation.
- [ ] For each defect, strengthen a contract first, fix the smallest implementation surface, rerun tests, and repeat the exact browser check.
- [ ] Commit corrections with `git commit -m "fix: resolve local demo QA findings"`; do not create an empty commit.

---

### Task 5: Publish and Connect BubblaV

**Files:**
- Modify: `config.js`
- Update: `testing/north-star-test-matrix.csv`

**Interfaces:**
- Consumes: Authenticated GitHub CLI and an existing or user-authorized BubblaV session.
- Produces: One public HTTPS URL with the live widget and recorded acceptance evidence.

- [ ] **Step 1: Verify account state**

```bash
gh auth status
git remote -v
```

If GitHub authentication or BubblaV login/account creation is required, pause at that user-controlled boundary.

- [ ] **Step 2: Create or attach the public repository**

If no `origin` exists:

```bash
GH_OWNER="$(gh api user --jq .login)"
gh repo create "$GH_OWNER/north-star-support-bot" --public --source=. --remote=origin --push
```

Otherwise run `git push -u origin main`.

- [ ] **Step 3: Enable Pages**

```bash
GH_OWNER="$(gh api user --jq .login)"
gh api --method POST "repos/$GH_OWNER/north-star-support-bot/pages" -f source[branch]=main -f source[path]=/
gh api "repos/$GH_OWNER/north-star-support-bot/pages" --jq .html_url
```

Use `PUT` with the same source fields if Pages already exists.

- [ ] **Step 4: Configure BubblaV**

Using the signed-in dashboard, create the website from the Pages URL, upload all four knowledge files, add every Q&A, set the welcome menu, and copy the website identifier. Do not enable lead capture or request personal information.

- [ ] **Step 5: Connect the widget**

```bash
export BUBBLAV_SITE_ID='value copied from the signed-in BubblaV dashboard'
node scripts/set-bubblav-site-id.mjs "$BUBBLAV_SITE_ID"
npm test
git add config.js
git commit -m "feat: connect BubblaV widget"
git push
```

- [ ] **Step 6: Verify and record**

Open the Pages URL signed out. Verify HTTPS, widget load, no account request, and no origin/CSP/console errors. Execute every CSV row, record actual behavior/result/evidence, correct failures in focused Q&A or knowledge, and rerun the failed row plus one adjacent regression row.

- [ ] **Step 7: Commit evidence**

```bash
git add testing/north-star-test-matrix.csv
git commit -m "test: record evaluator acceptance results"
git push
```

---

### Task 6: Demo Release Check

**Files:**
- Verify all tracked project files.

**Interfaces:**
- Consumes: Public demo, configured BubblaV bot, completed matrix, and video runbook.
- Produces: Release-ready inputs for the specification deck.

- [ ] Run `git status --short --branch`, `git log --oneline --decorate -6`, and `npm test`; expect clean state and 12 passing tests.
- [ ] Signed out, repeat `ORD-111`, `ORD-222`, `ORD-333`, `ORD-BAD`, `RET-01`, `SHIP-01`, `SHIP-02`, `HAND-01`, `FALL-01`, and `MENU-01`.
- [ ] Record `outputs/North-Star-Support-Bot-Demo.mp4` from the approved runbook; verify duration is 2–3 minutes and the recording shows all four use cases plus one fallback.
- [ ] Record the final public URL, repository URL, test count, and verified screenshots for deck source notes.
- [ ] Label all order and handoff behavior as simulated; never claim live commerce functionality.
