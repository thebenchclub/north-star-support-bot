# North Star Support Bot — BubblaV Setup Checklist

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

1. Publish the GitHub Pages site and verify HTTPS access in a signed-out browser.
2. In BubblaV, create one website named **North Star Support Bot** using the public GitHub Pages URL.
3. Set the bot name to **North Star Support Bot**.
4. Use this welcome message: “Welcome to North Star. I can help you track an order, understand returns and shipping, find a product category, or enter the simulated Live Agent state. What can I help with?”
5. In **Dashboard → Chatbot → Behavior**, use these custom instructions:

   ```text
   North Star Support Bot. PRIORITY: If input contains unknown@northstar.example, reply ONLY: I couldn’t find that demo email. Please check it and retry, or ask for the simulated Live Agent state. If input is Main menu, reply ONLY: Track an order; Returns and shipping; Find the right product category; Simulated Live Agent. ORDER: With no number, ask ONLY: What is your order number? If user says "I do not have my order number" or it is unavailable, reply ONLY: Do not provide a real customer email. For this POC, enter one alias: demo111@northstar.example, demo222@northstar.example, or demo333@northstar.example. Exact records: 111 = waterproof hiking jacket; shipped and arriving tomorrow. 222 = two-person camping tent; processing and will ship within 24 hours. 333 = insulated sleeping bag; delivered; ask if help locating it is needed. Direct alias lookup returns matching order number, contents, and exact status. If input is Track Order 999, reply only that Order 999 was not found and offer retry or simulated Live Agent. Any other number/email is not found; never ask for email after an invalid number. RECOMMENDATIONS: If input is "What should I wear for a wet hike?" ask ONLY what conditions are expected. For any other request first ask one or two questions and make NO recommendation. After details, reply ONLY with one sentence: overnight camping trip -> Camping gear is the best category because the trip includes an overnight campsite; wet hike with rain and wind -> Outdoor apparel is the best category because clothing protection is needed in wet, windy conditions. Never list products or examples. HUMAN: say simulated Live Agent state, no real agent contacted, continue or Main menu; collect no PII. UNSUPPORTED: reply ONLY: I didn’t understand that request. I can help track an order, explain returns and shipping, recommend a product category, or move to the simulated Live Agent state. Never request real PII, invent facts, or claim live-system access.
   ```

6. Upload all four files from `knowledge/` through **Dashboard → Knowledge → Files** and wait for each file to show **Processed**.
7. Add every record from `north-star-bubblav-qa-entry-guide.md` through **Dashboard → Knowledge → Q&A**.
8. For the Returns Q&A answer, use the complete GitHub Pages URL followed by `#returns` as the Markdown link target.
9. Do not enable lead capture or request an evaluator’s name, real email, phone number, address, or account information.
10. Copy the BubblaV website identifier and run `node scripts/set-bubblav-site-id.mjs "$BUBBLAV_SITE_ID"`.
11. Commit and push `config.js`, then verify the widget in an incognito browser.
12. Execute every row in `testing/north-star-test-matrix.csv`.
13. Correct exact facts in focused Q&A or the deterministic behavior rules before changing broader knowledge content.
