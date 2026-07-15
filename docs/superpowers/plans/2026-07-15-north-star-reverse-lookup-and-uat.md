# North Star Reverse Lookup and Full UAT Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a deterministic POC email reverse lookup and order contents to the existing simulated order records, synchronize BubblaV and the specification deck, then execute and record a complete UAT pass.

**Architecture:** Keep the POC backend-free. The uploaded `north-star-order-data.md` file remains the single source for each order number, demo email alias, contents, and status; focused BubblaV Q&A records reinforce exact answers. GitHub Pages hosts the widget and evaluator guide, while the CSV matrix records observed live behavior.

**Tech Stack:** Static HTML/CSS/JavaScript, Node.js built-in test runner, BubblaV uploaded Markdown and Q&A, GitHub Pages, `@oai/artifact-tool` PowerPoint output, browser-based UAT.

## Global Constraints

- Only Orders `111`, `222`, and `333` are valid.
- Only `demo111@northstar.example`, `demo222@northstar.example`, and `demo333@northstar.example` may resolve by email.
- The demo email aliases are case-insensitive and must return the same record as their corresponding order numbers.
- Ask for an email only after the user says the order number is unavailable.
- Do not request a name, phone number, address, password, payment information, or real customer email.
- Return the order contents with every successful order-number or demo-email lookup.
- Never claim access to a live commerce, customer, carrier, payment, or inventory system.
- Preserve the existing Confident Buying BubblaV website and all unrelated user files.

---

### Task 1: Add the Reverse-Lookup Data Contract

**Files:**
- Modify: `tests/knowledge-contract.test.mjs`
- Modify: `knowledge/north-star-order-data.md`
- Modify: `knowledge/north-star-brand-and-behavior.md`

**Interfaces:**
- Consumes: Approved design in `docs/superpowers/specs/2026-07-14-north-star-support-bot-design.md`.
- Produces: One Markdown order table keyed by either order number or demo email, with exact contents and status.

- [ ] **Step 1: Extend the failing knowledge test**

Add assertions that require all three demo aliases, all three contents, the missing-order-number email fallback, case-insensitive matching, and the prohibition on requesting any other personal data:

```js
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
```

- [ ] **Step 2: Run the focused test and verify RED**

Run: `node --test tests/knowledge-contract.test.mjs`

Expected: FAIL because the current order file has no email aliases or contents.

- [ ] **Step 3: Update the order and behavior knowledge**

Use these exact records:

```text
111 | demo111@northstar.example | Waterproof hiking jacket | Shipped; arriving tomorrow
222 | demo222@northstar.example | Two-person camping tent | Processing; ships within 24 hours
333 | demo333@northstar.example | Insulated sleeping bag | Delivered; ask whether help locating it is needed
```

Add the flow: ask for order number; if unavailable, ask for the demo email; unknown order numbers or emails return not found; only the three demo aliases are permitted.

- [ ] **Step 4: Run focused and full tests**

Run:

```bash
node --test tests/knowledge-contract.test.mjs
npm test
```

Expected: all tests pass.

- [ ] **Step 5: Commit**

```bash
git add tests/knowledge-contract.test.mjs knowledge/north-star-order-data.md knowledge/north-star-brand-and-behavior.md
git commit -m "feat: add simulated email order lookup"
```

### Task 2: Expand Q&A, Evaluator Prompts, and UAT Coverage

**Files:**
- Modify: `tests/submission-contract.test.mjs`
- Modify: `tests/site-contract.test.mjs`
- Modify: `configuration/north-star-bubblav-qa-entry-guide.md`
- Modify: `testing/north-star-test-matrix.csv`
- Modify: `testing/north-star-video-demo-script.md`
- Modify: `index.html`

**Interfaces:**
- Consumes: Task 1 order-record schema.
- Produces: Copy-ready BubblaV Q&A, evaluator prompts, and a CSV row for every required response.

- [ ] **Step 1: Add failing contract assertions**

Require the Q&A guide, page, and matrix to include the three demo aliases, all contents, a missing-order-number prompt, and an unknown-email test.

- [ ] **Step 2: Run the contract tests and verify RED**

Run:

```bash
node --test tests/submission-contract.test.mjs tests/site-contract.test.mjs
```

Expected: FAIL because the evaluator artifacts do not yet describe reverse lookup or contents.

- [ ] **Step 3: Update Q&A and page prompts**

Update the existing Order 111, 222, and 333 answers to state contents plus status. Add focused records for:

```text
I do not have my order number. -> Ask for the order email and explain that only demo aliases are used in this POC.
demo111@northstar.example -> Order 111; waterproof hiking jacket; shipped; arriving tomorrow.
demo222@northstar.example -> Order 222; two-person camping tent; processing; ships within 24 hours.
demo333@northstar.example -> Order 333; insulated sleeping bag; delivered; ask whether help locating it is needed.
unknown@northstar.example -> Not found; check the email or use the simulated Live Agent state.
```

Add one reverse-lookup evaluator prompt to `index.html` without removing the required order, returns, shipping, recommendation, handoff, or fallback prompts.

- [ ] **Step 4: Expand the UAT matrix**

Add rows `ORD-CONT-111`, `ORD-CONT-222`, `ORD-CONT-333`, `EMAIL-ASK`, `EMAIL-111`, `EMAIL-222`, `EMAIL-333`, and `EMAIL-BAD`. Each successful lookup must assert both contents and exact status.

- [ ] **Step 5: Update the video runbook**

Demonstrate the missing-order-number flow with `demo111@northstar.example`, then show the returned order number, contents, and status.

- [ ] **Step 6: Run focused and full tests**

Run:

```bash
node --test tests/submission-contract.test.mjs tests/site-contract.test.mjs
npm test
```

Expected: all tests pass.

- [ ] **Step 7: Commit**

```bash
git add tests configuration testing index.html
git commit -m "docs: add reverse lookup evaluator coverage"
```

### Task 3: Synchronize the Specification Deck

**Files:**
- Modify in presentation scratch: `/tmp/codex-presentations/north-star-specification/tmp/build-deck.mjs`
- Regenerate: `outputs/North-Star-Support-Bot-Specification-Deck.pptx`

**Interfaces:**
- Consumes: Tasks 1–2 exact order data and UAT categories.
- Produces: A 14-slide editable deck that does not contradict the live POC.

- [ ] **Step 1: Update the order slide**

Replace the four-column outcome summary with rows that show both lookup keys, contents, and exact outcome:

```text
111 / demo111@northstar.example | Waterproof hiking jacket | Shipped — arriving tomorrow
222 / demo222@northstar.example | Two-person camping tent | Processing — ships within 24 hours
333 / demo333@northstar.example | Insulated sleeping bag | Delivered — offer locating help
Any other number or email | Not found | Check and retry or simulated handoff
```

- [ ] **Step 2: Update the flow and acceptance slides**

State that an unavailable order number leads to the POC demo-email lookup and that UAT covers both lookup methods.

- [ ] **Step 3: Rebuild, render, and verify**

Run the artifact builder, render all slides, create a montage, and run `slides_test.py`.

Expected: 14 slides, no overflow, no placeholders, and no visual clipping.

- [ ] **Step 4: Commit**

```bash
git add outputs/North-Star-Support-Bot-Specification-Deck.pptx
git commit -m "docs: update deck for reverse order lookup"
```

### Task 4: Synchronize BubblaV

**Files:**
- Upload: `knowledge/north-star-order-data.md`
- Upload: `knowledge/north-star-brand-and-behavior.md`
- Reference: `configuration/north-star-bubblav-qa-entry-guide.md`

**Interfaces:**
- Consumes: Tasks 1–2 committed knowledge and Q&A.
- Produces: Active BubblaV knowledge that returns exact contents and status for either supported lookup key.

- [ ] **Step 1: Replace the two changed uploaded files**

Remove or replace the existing BubblaV copies so only the current order and behavior knowledge remain active.

- [ ] **Step 2: Update existing order Q&A**

Edit Orders 111, 222, and 333 to include contents plus the exact status.

- [ ] **Step 3: Add reverse-lookup Q&A**

Add the missing-number prompt, three demo email answers, and the unknown-email answer from Task 2.

- [ ] **Step 4: Update bot behavior**

Allow the email question only after the user lacks an order number; prohibit all real email addresses and other PII in the POC.

- [ ] **Step 5: Verify knowledge inventory**

Confirm the active files and Q&A rows are visible before testing.

### Task 5: Execute Full Live UAT and Record Evidence

**Files:**
- Modify: `testing/north-star-test-matrix.csv`

**Interfaces:**
- Consumes: Live BubblaV configuration and the published GitHub Pages widget.
- Produces: Actual response, pass/fail, and evidence for every UAT row.

- [ ] **Step 1: Push and wait for GitHub Pages**

Push the branch to remote `main`, then require Pages status `built` and public HTTP `200`.

- [ ] **Step 2: Verify public access and widget loading**

Open the public URL signed out. Confirm the BubblaV script uses website ID `cbdbf94c-e0f5-494f-b37f-807762b7a173`, the widget opens, and the North Star title and greeting appear.

- [ ] **Step 3: Run every CSV prompt**

Use a fresh chat where conversation context could affect the result. Record the visible actual behavior, `PASS` or `FAIL`, and concise evidence in every row.

- [ ] **Step 4: Correct focused Q&A failures**

For any inaccurate answer, diagnose the source in BubblaV Test mode, correct the smallest focused Q&A or knowledge record, and rerun the failed row plus related regression rows.

- [ ] **Step 5: Run repository and deck verification**

Run:

```bash
npm test
python3 /Users/thebenchai/.codex/plugins/cache/openai-primary-runtime/presentations/26.709.11516/skills/presentations/container_tools/slides_test.py outputs/North-Star-Support-Bot-Specification-Deck.pptx
git diff --check
git status --short
```

Expected: all tests pass, the deck has no overflow, and only the completed UAT evidence is uncommitted.

- [ ] **Step 6: Commit and push UAT evidence**

```bash
git add testing/north-star-test-matrix.csv
git commit -m "test: record North Star live UAT"
git push origin HEAD:main
```

- [ ] **Step 7: Final acceptance audit**

Compare the live results against every acceptance criterion in the active design and every requirement slide. Report any remaining failure explicitly; do not claim completion unless all required rows pass.
