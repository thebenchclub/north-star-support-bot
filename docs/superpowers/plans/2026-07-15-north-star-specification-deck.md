# North Star Specification Deck Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create a polished, evidence-backed PowerPoint specification deck that explains the approved North Star Support Bot experience, BubblaV architecture, exact conversation rules, test plan, and submission path.

**Architecture:** Build a 14-slide local PowerPoint with `@oai/artifact-tool`, adapting exact layouts from the bundled Codex Grid library. Source all claims from the accepted design, final project artifacts, observed public-demo evidence, and official BubblaV documentation. Keep the builder and render evidence in the external presentation scratch workspace; commit only the final deck under `outputs/`.

**Tech Stack:** JavaScript ES modules, `@oai/artifact-tool`, Codex Grid Compose layout modules, image generation for one outdoor hero visual, PowerPoint, Poppler/LibreOffice rendering helpers.

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

## Global Constraints

- Final file: `outputs/North-Star-Support-Bot-Specification-Deck.pptx`.
- Audience: client/evaluator plus the implementation team.
- Communication job: By the end, the audience should understand and approve a fully testable GitHub Pages and BubblaV demonstration because every required behavior, data rule, and acceptance test is explicit.
- Use a white, black, pale-gray, and restrained blue Codex Grid visual system.
- Use at least 50pt for the deck title, 35pt for slide titles, 24pt for mid-level text, and 16pt for body text.
- Use one generated outdoor hero image once; do not repeat it on later slides.
- Do not invent client metrics, products, prices, customers, testimonials, or outcomes.
- Label order data and live-agent behavior as simulated.
- Do not expose internal production notes, scratch paths, credentials, or account instructions on audience-facing slides.
- Render every slide; inspect every slide individually; fix every unintended overlap, clipping, wrapping, and overflow warning.

## Planned Slide Narrative

| # | Codex Grid layout | Takeaway title | Required content |
|---|---|---|---|
| 1 | `slide-08` | `North Star Support Bot` | Subtitle: `A testable customer-support experience for outdoor retail`; outdoor hero image. |
| 2 | `slide-01` | `The evaluator needs one link—and no setup` | Public access, four use cases, exact facts, no evaluator credentials. |
| 3 | `slide-06` | `Three layers make the demo reviewable` | GitHub Pages, BubblaV knowledge/Q&A, acceptance evidence. |
| 4 | `slide-17` | `Every conversation returns to a clear next step` | Entry → intent → resolution/handoff → more help/main menu. |
| 5 | `slide-10` | `The bot sounds outdoorsy without making things up` | Persona on left; factual and privacy guardrails on right. |
| 6 | `slide-14` | `Order tracking uses four—and only four—outcomes` | Table for 111, 222, 333, every other number. |
| 7 | `slide-11` | `Policy answers stay inside the supplied facts` | Returns versus shipping, with prohibited inferences. |
| 8 | `slide-13` | `Recommendations narrow to the right category` | Activity question, conditions/trip question, apparel or camping gear. |
| 9 | `slide-12` | `Fallback and handoff remain reversible` | Unclear request, simulated Live Agent, main-menu recovery, no PII. |
| 10 | `slide-16` | `Focused sources make BubblaV easier to control` | Four knowledge files, Q&A guide, setup checklist, website crawl, test evidence. |
| 11 | `slide-03` | `Acceptance is measured prompt by prompt` | Compact table of order, return, shipping, recommendation, handoff, fallback, public access. |
| 12 | `slide-18` | `The build moves from public page to verified submission` | Page/publish; BubblaV/load; test/record. |
| 13 | `slide-09` | `Submission is ready only when every gate is green` | Three callouts: public access, exact behavior, labeled artifacts. |
| 14 | `slide-26` | `Ready to build, connect, and verify` | Public page first; BubblaV knowledge second; evaluator evidence last. Do not use a generic thank-you close. |

---

### Task 1: Assemble the Deck Source Ledger

**Files:**
- Read: `docs/superpowers/specs/2026-07-14-north-star-support-bot-design.md`
- Read: `knowledge/*.md`
- Read: `configuration/*.md`
- Read: `testing/north-star-test-matrix.csv`
- Read: `README.md`
- Create in external scratch: `tmp/source-notes.txt`
- Create in external scratch: `tmp/slide-plan.txt`

**Interfaces:**
- Consumes: Final verified demo artifacts and official BubblaV pages.
- Produces: One fact ledger and one 14-slide audience-facing content plan for the builder.

- [ ] Set workspace paths:

```bash
SKILL_DIR='/Users/thebenchai/.codex/plugins/cache/openai-primary-runtime/presentations/26.709.11516/skills/presentations'
SCRATCH_ROOT="$(node -p "require('node:os').tmpdir()")"
THREAD_ID="${CODEX_THREAD_ID:-manual-north-star-spec}"
WORKSPACE="$SCRATCH_ROOT/codex-presentations/$THREAD_ID/north-star-specification"
TMP_DIR="$WORKSPACE/tmp"
mkdir -p "$TMP_DIR" "$TMP_DIR/assets" "$TMP_DIR/preview" "$TMP_DIR/layout" "$TMP_DIR/qa" outputs
```

- [ ] Write `source-notes.txt` with each exact order outcome, return/shipping fact, product boundary, handoff/fallback rule, public URL, repository URL, and final test result. Attribute platform behavior to:
  - <https://docs.bubblav.com/user-guide/knowledge/overview>
  - <https://docs.bubblav.com/user-guide/knowledge/files>
  - <https://docs.bubblav.com/user-guide/knowledge/q-a>
  - <https://docs.bubblav.com/user-guide/installation>
  - <https://docs.bubblav.com/user-guide/testing>
- [ ] Write `slide-plan.txt` using the exact 14-row narrative table above. Limit every slide to one primary claim and remove implementation commentary from visible copy.
- [ ] Scan both files with `rg -n -i '\b(T[B]D|TO[D]O|FIXM[E]|lorem[[:space:]]ipsum)\b' "$TMP_DIR"`; expect no matches.

---

### Task 2: Build the Editable PowerPoint

**Files:**
- Create in external scratch: `tmp/assets/north-star-outdoor-hero.png`
- Create in external scratch: `tmp/build-deck.mjs`
- Create: `outputs/North-Star-Support-Bot-Specification-Deck.pptx`

**Interfaces:**
- Consumes: Source ledger, slide plan, Codex Grid exact modules, and one 16:9 hero image.
- Produces: A 14-slide editable PowerPoint plus PNG/layout evidence in scratch.

- [ ] Generate one 16:9 hero image with this prompt:

```text
Editorial outdoor retail photograph, wide 16:9 composition, quiet North American mountain trail at dawn, neatly arranged neutral-toned rain shell and compact camping pack in the right half, open atmospheric space on the left for presentation copy, evergreen and amber accents, premium but believable, natural light, no people, no logos, no text, no interface elements.
```

- [ ] Initialize artifact-tool:

```bash
node "$SKILL_DIR/container_tools/setup_artifact_tool_workspace.mjs" --workspace "$TMP_DIR"
```

- [ ] Read `artifact_tool/API_QUICK_START.md`, `artifact_tool/api/API_DOCS.md`, and the exact `slide-XX.mjs` module for each selected layout before writing the builder.

- [ ] In `build-deck.mjs`, import `Presentation` and `PresentationFile` from `@oai/artifact-tool`, the 14 exact layout builders listed in the narrative table, their shared styles/content helpers, and Node `fs/promises`.
- [ ] Create a `1280 × 720` presentation and invoke the selected builders in narrative order. Replace every instructional token with the exact audience-facing content from `slide-plan.txt`; preserve each layout's region ownership, spacing, hierarchy, and minimum typography.
- [ ] On slide 1, replace the layout's media region with `north-star-outdoor-hero.png` using byte-backed image data and `fit: "cover"`.
- [ ] On slide 6, populate the table with:

```text
111 | Shipped | Arriving tomorrow
222 | Processing | Ships within 24 hours
333 | Delivered | Ask whether help locating it is needed
Any other number | Invalid | Check and retry or offer simulated handoff
```

- [ ] On slide 11, use test categories instead of invented results; show `Required evidence` as the status until the live matrix contains observed results.
- [ ] Add source footers only where platform-specific claims appear; keep them at or above 9px and use direct official URLs.
- [ ] Export each slide to PNG, each slide layout to JSON, a montage to WebP, and the final PowerPoint to the required output path.
- [ ] Run the builder:

```bash
node "$TMP_DIR/build-deck.mjs"
```

Expected: 14 PNGs, 14 layout JSON files, one montage, and one PowerPoint.

---

### Task 3: Render and Correct Every Slide

**Files:**
- Modify in scratch: `tmp/build-deck.mjs`
- Regenerate: `outputs/North-Star-Support-Bot-Specification-Deck.pptx`

**Interfaces:**
- Consumes: Draft PowerPoint and its render/layout evidence.
- Produces: Visually clean final deck with zero unintended overlap or overflow.

- [ ] Run:

```bash
python "$SKILL_DIR/container_tools/render_slides.py" "outputs/North-Star-Support-Bot-Specification-Deck.pptx"
python "$SKILL_DIR/container_tools/create_montage.py" --input_dir "outputs/North-Star-Support-Bot-Specification-Deck" --output_file "$TMP_DIR/qa/final-montage.png"
python "$SKILL_DIR/container_tools/slides_test.py" "outputs/North-Star-Support-Bot-Specification-Deck.pptx"
```

- [ ] Inspect the montage for narrative rhythm and all 14 rendered slides individually at full size.
- [ ] Correct every clipped title, unexpected wrap, low-contrast element, unbalanced region, table crowding issue, and unintended overlap in `build-deck.mjs`; shorten copy before reducing text size.
- [ ] Rebuild and repeat all three commands until `slides_test.py` reports no overflow and visual inspection finds no issue.
- [ ] Verify that slide 14 resolves the opening with the concrete build/connect/verify sequence rather than ending on a generic close.

---

### Task 4: Final Verification and Commit

**Files:**
- Verify: `outputs/North-Star-Support-Bot-Specification-Deck.pptx`

**Interfaces:**
- Consumes: Final deck, accepted design, live test evidence, and rendered slide set.
- Produces: Committed, client-reviewable specification deck.

- [ ] Verify slide count and file integrity with artifact-tool inspection; expect exactly 14 slides.
- [ ] Search extracted presentation text for draft markers, sample filler, unsupported product names, prices, and live-commerce claims; expect no matches.
- [ ] Re-run `slides_test.py`; expect no overflow errors.
- [ ] Confirm the final file opens and every slide has an audience-facing title.
- [ ] Commit:

```bash
git add outputs/North-Star-Support-Bot-Specification-Deck.pptx
git commit -m "docs: add North Star specification deck"
```
