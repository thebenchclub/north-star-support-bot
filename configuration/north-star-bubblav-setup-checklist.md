# North Star Support Bot — BubblaV Setup Checklist

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

1. Publish the GitHub Pages site and verify HTTPS access in a signed-out browser.
2. In BubblaV, create one website named **North Star Support Bot** using the public GitHub Pages URL.
3. Set the bot name to **North Star Support Bot**.
4. Use this welcome message: “Welcome to North Star. I can help you track an order, understand returns and shipping, find a product category, or enter the simulated Live Agent state. What can I help with?”
5. Upload all four files from `knowledge/` through **Dashboard → Knowledge → Files** and wait for each file to show **Processed**.
6. Add every record from `north-star-bubblav-qa-entry-guide.md` through **Dashboard → Knowledge → Q&A**.
7. For the Returns Q&A answer, use the complete GitHub Pages URL followed by `#returns` as the Markdown link target.
8. Do not enable lead capture or request an evaluator’s name, email, phone number, address, or account information.
9. Copy the BubblaV website identifier and run `node scripts/set-bubblav-site-id.mjs "$BUBBLAV_SITE_ID"`.
10. Commit and push `config.js`, then verify the widget in an incognito browser.
11. Execute every row in `testing/north-star-test-matrix.csv`.
12. Correct exact facts in focused Q&A before changing broader knowledge content.
