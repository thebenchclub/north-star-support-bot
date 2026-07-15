# North Star Support Bot — 2:50 Video Demo Script

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

Recording target: 2–3 minute recording. Keep the browser zoomed so the full chat and returns link are readable. Use quick cuts between completed chats when needed; do not wait on response animation.

## 0:00–0:10 — Public access and framing

Open the published GitHub Pages URL in a signed-out browser. Say: “This is North Star Support Bot, a fully reviewable customer-support simulation for an outdoor apparel and camping business. It requires no account, API key, purchase, or setup.”

## 0:10–0:55 — Order tracking, intent variations, and mock data

1. Type “Where is my order?” and show the guided response: “What is your order number?” Enter `111` and show Order 111, the waterproof hiking jacket, and the exact result: shipped and arriving tomorrow.
2. Say: “The same intent recognizes variations such as ‘Track my package.’” Use quick cuts to show:
   - `Track my package 222` → Order 222 is processing and will ship within 24 hours.
   - `Was Order 333 delivered?` → Order 333 was delivered and the bot asks whether help locating it is needed.
   - `Track Order 999` → invalid order with retry or Live Agent options.
3. Start a fresh chat and type “I do not have my order number.” Show the natural question, “What email address did you use to place the order?” Enter `demo111@northstar.example` and show that it returns Order 111, its contents, exact status, and the next-step choice.

## 0:55–1:20 — Returns, exchanges, and shipping information

1. Ask “Can I exchange an unused item?” Show all three supplied policy facts: returns within 30 days, items must be unused, and original packaging is required. Click or point to the working returns link.
2. Ask “How long is standard shipping?” and show 3–5 business days.
3. Ask “How fast is expedited shipping?” and show 1–2 business days.

## 1:20–1:50 — Product recommendations and guided flow

Ask “What should I bring for an overnight trip?” Show that the bot asks one or two clarifying questions before recommending anything. Answer with the campsite and overnight conditions, then show the Camping gear category recommendation and its one-sentence reason. Say: “For wet, windy hiking conditions, the same flow recommends the Outdoor apparel category. It recommends a category only and does not invent a product.”

## 1:50–2:15 — Human handoff and return to the main flow

Ask “I want a real person.” Show the clearly communicated simulated Live Agent state and its choices to continue or return to the main menu. Type “Main menu” and show the four support choices again. Say: “The handoff is explicit, and the customer can continue interacting or return to the main flow.”

## 2:15–2:32 — Fallback and escalation

Ask “Can you tune my bicycle?” Show the clear “I didn’t understand” response, the supported options, and the Live Agent escalation path. Say: “An unclear request offers recovery or escalation instead of inventing an answer.”

## 2:32–2:50 — Deliverables and close

Briefly show the GitHub repository and say: “The labeled deliverables include the code repository with instructions, the public testable chatbot, the BubblaV knowledge and configuration files, the complete UAT matrix, and this video. All four core use cases, exact mock order outcomes, policy and shipping facts, intent variations, fallback handling, and main-menu recovery are implemented.”
