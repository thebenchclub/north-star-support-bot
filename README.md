# North Star Support Bot

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

North Star Support Bot is a fully reviewable customer-support demonstration for a simulated North American outdoor-apparel and camping-gear business. GitHub Pages provides the public home and BubblaV provides the chatbot runtime.

## Supported behaviors

- Exact order tracking for Orders 111, 222, and 333; every other number is invalid.
- Fixed-data reverse lookup using the three supplied evaluator email aliases; customer-facing replies use natural support language.
- Returns: 30 days, unused items, original packaging.
- Standard shipping: 3–5 business days; expedited: 1–2 business days.
- Product-category guidance limited to Outdoor apparel or Camping gear.
- Simulated Live Agent handoff with main-menu recovery and no personal-information collection.
- Clear fallback for unsupported requests.

All data and handoff behavior are simulated. The project does not connect to real customer, order, carrier, payment, inventory, or commerce systems.

## Verify locally

```bash
npm test
python3 -m http.server 4173
```

Open <http://localhost:4173>.

## Publish with GitHub Pages

Publish the repository’s `main` branch from the repository root. Confirm the generated HTTPS URL works in a signed-out browser before adding it to BubblaV.

## Configure BubblaV

1. Create a BubblaV website from the GitHub Pages URL.
2. Upload `knowledge/*.md` through **Dashboard → Knowledge → Files**.
3. Add the records in `configuration/north-star-bubblav-qa-entry-guide.md` through **Dashboard → Knowledge → Q&A**.
4. Copy the website identifier and run:

```bash
node scripts/set-bubblav-site-id.mjs "$BUBBLAV_SITE_ID"
```

5. Commit and push `config.js`, then verify the widget signed out.

## Evaluation artifacts

- Acceptance matrix: `testing/north-star-test-matrix.csv`
- Video runbook: `testing/north-star-video-demo-script.md`
- Specification deck: `outputs/North-Star-Support-Bot-Specification-Deck.pptx`
- BubblaV checklist: `configuration/north-star-bubblav-setup-checklist.md`
- Accepted design: `docs/superpowers/specs/2026-07-14-north-star-support-bot-design.md`
