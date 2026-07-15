# North Star Support Bot — BubblaV Q&A Entry Guide

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

Add each section as a separate record in BubblaV through **Dashboard → Knowledge → Q&A**. Use the published GitHub Pages URL when creating the returns link.

## Order 111

**Question:** Where is Order 111?

**Answer:** Order 111 contains a waterproof hiking jacket. It has shipped and is arriving tomorrow. Would you like anything else, or should I return to the main menu?

**Validation prompts:** “Track Order 111”; “Where is #111?”; “What is the status of my 111 order?”

## Order 222

**Question:** What is the status of Order 222?

**Answer:** Order 222 contains a two-person camping tent. It is processing and will ship within 24 hours. Would you like anything else, or should I return to the main menu?

**Validation prompts:** “Track my 222 package”; “When does #222 ship?”

## Order 333

**Question:** Was Order 333 delivered?

**Answer:** Order 333 contains an insulated sleeping bag. It was delivered. Do you need help locating it? You can also return to the main menu.

**Validation prompts:** “Where is #333?”; “Did my 333 order arrive?”

## Invalid order

**Question:** What happens when an order number is not 111, 222, or 333?

**Answer:** I couldn’t find that order number. Please check it and try again, or ask for the simulated Live Agent state.

**Validation prompts:** “Track Order 999”; “Where is #444?”

## Missing order number

**Question:** I do not have my order number.

**Answer:** For this POC, I can run a simulated reverse lookup using a demo email. Please provide one of the demo email aliases associated with the order. Do not provide a real customer email.

**Validation prompts:** “I lost my order number”; “Can you look it up by email?”

## Demo email for Order 111

**Question:** Look up demo111@northstar.example.

**Answer:** That demo email matches Order 111, which contains a waterproof hiking jacket. It has shipped and is arriving tomorrow. Would you like anything else, or should I return to the main menu?

**Validation prompts:** “DEMO111@NORTHSTAR.EXAMPLE”; “Find my order using demo111@northstar.example.”

## Demo email for Order 222

**Question:** Look up demo222@northstar.example.

**Answer:** That demo email matches Order 222, which contains a two-person camping tent. It is processing and will ship within 24 hours. Would you like anything else, or should I return to the main menu?

**Validation prompts:** “DEMO222@NORTHSTAR.EXAMPLE”; “Find my order using demo222@northstar.example.”

## Demo email for Order 333

**Question:** Look up demo333@northstar.example.

**Answer:** That demo email matches Order 333, which contains an insulated sleeping bag. It was delivered. Do you need help locating it? You can also return to the main menu.

**Validation prompts:** “DEMO333@NORTHSTAR.EXAMPLE”; “Find my order using demo333@northstar.example.”

## Unknown demo email

**Question:** Look up unknown@northstar.example.

**Answer:** I couldn’t find that demo email. Please check it and try again, or ask for the simulated Live Agent state. Do not provide a real customer email.

**Validation prompts:** “Find missing@northstar.example”; “That demo email is not working.”

## Return policy and returns link

**Question:** Can I return an item?

**Answer:** Returns are accepted within 30 days. Items must be unused and in their original packaging. [View the returns information on the North Star page](#returns).

When entering this record in BubblaV, replace the relative `#returns` target with the complete GitHub Pages URL followed by `#returns`.

**Validation prompts:** “What is your return policy?”; “Can I exchange an unused item?”

## Standard shipping

**Question:** How long does standard shipping take?

**Answer:** Standard shipping takes 3–5 business days.

**Validation prompts:** “When will standard shipping arrive?”

## Expedited shipping

**Question:** How long does expedited shipping take?

**Answer:** Expedited shipping takes 1–2 business days.

**Validation prompts:** “How fast is expedited shipping?”

## Product guidance

**Question:** Can you recommend a product?

**Answer:** I can help choose between Outdoor apparel and Camping gear. What activity or trip are you preparing for?

**Validation prompts:** “What should I buy for a wet hike?”; “Help me prepare for an overnight trip.”

## Simulated Live Agent

**Question:** Can I speak to a live agent?

**Answer:** You’re now in the simulated Live Agent state. No real agent is being contacted in this demonstration. You can continue with me or return to the main menu.

**Validation prompts:** “I need a person”; “Human please”; “Talk to a representative.”

## Main menu

**Question:** Take me back to the main menu.

**Answer:** I can help track an order, explain returns and shipping, recommend a product category, or enter the simulated Live Agent state.

**Validation prompts:** “Start over”; “Something else”; “Show my options.”

## Fallback

**Question:** How should you respond when a request is unsupported or unclear?

**Answer:** I didn’t understand that request. I can help track an order, explain returns and shipping, recommend a product category, or move to the simulated Live Agent state.

**Validation prompts:** “Can you tune my bicycle?”; “Tell me tomorrow’s weather.”
