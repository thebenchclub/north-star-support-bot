# North Star Support Bot — Solution Design

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

## 1. Purpose

Build a fully reviewable customer-support chatbot demonstration for a simulated North American outdoor-apparel and camping-gear business. The solution will use BubblaV for the chatbot and a public GitHub Pages site as the evaluator-facing starting point.

An evaluator must be able to open one public URL and test the complete experience without supplying an API key, buying a subscription, creating an account, or performing implementation work.

## 2. Approved Solution

The solution has four layers:

1. A static GitHub Pages site named **North Star Support Bot**.
2. A BubblaV chatbot embedded on that site.
3. A small set of BubblaV-ready Markdown knowledge files plus curated Q&A entries.
4. A requirements-based test matrix and a 2–3 minute demonstration script.

No custom backend or order-status API will be used. The three simulated order records will live in a dedicated BubblaV knowledge file and will be reinforced with high-priority Q&A entries.

## 3. Deliverables

### 3.1 Public demonstration site

The GitHub Pages site will:

- Use the product name **North Star Support Bot**.
- Identify the experience as a customer-support demonstration for outdoor apparel and camping gear.
- Provide concise evaluator instructions and sample prompts.
- Display the required BubblaV chatbot widget.
- Present the approved return and shipping facts without inventing additional policy details.
- Work on desktop and mobile browsers.
- Contain no credentials, real personal data, real customer data, or secret values. Clearly labeled demo email aliases may appear in the POC order dataset.

The repository will remain a simple static site so it can be reviewed and maintained without a build service.

### 3.2 BubblaV knowledge package

The knowledge package will contain:

- `north-star-brand-and-behavior.md`
- `north-star-support-policies.md`
- `north-star-order-data.md`
- `north-star-product-guidance.md`
- `north-star-bubblav-qa-entry-guide.md`
- `north-star-test-matrix.csv`
- `north-star-video-demo-script.md`

These files are implementation inputs and review artifacts. The first four files will be suitable for direct upload to BubblaV. The Q&A guide will provide copy-ready entries for BubblaV's Dashboard → Knowledge → Q&A interface.

### 3.3 Specification deck

The deck will document:

- The project objective and evaluator requirements.
- The approved GitHub Pages and BubblaV architecture.
- The bot persona and conversation principles.
- The four required conversation flows.
- The exact order-data logic.
- The knowledge-source structure.
- The fallback and simulated-handoff states.
- The test strategy and acceptance criteria.
- The implementation and submission checklist.

The deck will be a working specification: polished enough for client or evaluator review and detailed enough to guide configuration and testing.

## 4. Experience Design

### 4.1 Product identity

- Product name: **North Star Support Bot**
- Voice: friendly, helpful, outdoorsy, concise
- Audience: North American outdoor consumers
- Core promise: quick help with orders, returns, shipping, product-category guidance, and escalation

The bot must not claim access to live commerce systems. It must clearly behave as a demonstration using simulated order data.

### 4.2 Main menu

The welcome response will offer four paths:

1. Track an order
2. Returns and exchanges
3. Find the right product category
4. Speak with a live agent

After completing any path, the bot will ask whether the customer wants more help and will accept natural-language equivalents of “main menu,” “start over,” or “something else.”

### 4.3 Order tracking

When the user asks to track an order, the bot will ask for the order number if one was not already provided. If the user says they do not have the order number, the bot will ask, “What email address did you use to place the order?” The customer-facing response will not mention POC, demo data, test aliases, or implementation details. The order number, evaluator lookup email, contents, and exact outcome will live together in the same order-data record.

| Order number | Demo lookup email | Contents | Required meaning | Required response behavior |
|---|---|---|---|---|
| 111 | `demo111@northstar.example` | Waterproof hiking jacket | Shipped, arriving tomorrow | State the contents, that the order has shipped, and that it is arriving tomorrow. |
| 222 | `demo222@northstar.example` | Two-person camping tent | Processing, ships in 24 hours | State the contents, that the order is processing, and that it will ship within 24 hours. |
| 333 | `demo333@northstar.example` | Insulated sleeping bag | Delivered | State the contents, that the order was delivered, and ask whether the customer needs help locating it. |
| Any other order number or email | Not found | Not found | Invalid | Invite the user to check the value and offer retry or simulated live-agent options. |

Rules:

- Do not invent orders, dates, carriers, tracking links, addresses, or delivery details.
- Treat `#111`, `Order 111`, and `111` as the same order number.
- Treat the three demo email aliases case-insensitively and return the same record as the corresponding order-number lookup.
- Ask for the email only after the user says the order number is unavailable. Do not ask for a name, phone number, address, password, or payment information.
- The POC reverse lookup uses only the three demo aliases above; it does not query a live customer or commerce system.
- Do not treat a number embedded in unrelated text as an order request unless the conversation is already in the order-tracking path.
- After resolving or rejecting the lookup, offer further help or the main menu.

### 4.4 Returns and exchanges

The bot will state only the supplied policy:

- Returns are accepted within 30 days.
- Items must be unused.
- Original packaging is required.

The bot will provide the returns link configured for the demonstration site. The link will point to the site's return-policy section until a separate return form exists.

The bot must not invent refund timing, shipping-label rules, fees, exclusions, exchange inventory, or payment-processing details.

### 4.5 Shipping information

The bot will provide these exact service windows:

- Standard shipping: 3–5 business days.
- Expedited shipping: 1–2 business days.

The bot must not promise a delivery date or infer a shipping method for a specific order unless the supplied simulated order record explicitly provides that information.

### 4.6 Product-category recommendations

Because the brief supplies no catalog or individual products, the bot will recommend only one of the two provided top-level categories:

- Outdoor apparel
- Camping gear

The bot will ask one or two concise questions about the activity and expected conditions or trip type. It will then recommend the most relevant category and explain the choice in one sentence.

It must not invent product names, prices, inventory, sizes, specifications, ratings, or promotions.

### 4.7 Simulated live-agent handoff

The evaluation requires a simulated “Live Agent” state, not a staffed support operation. When the user explicitly requests a person or accepts escalation after a fallback, the bot will:

1. State clearly that the conversation is moving to the simulated Live Agent state.
2. Confirm that no real agent is being contacted in this demonstration.
3. Offer two immediate options: continue with the bot or return to the main menu.

The flow will not require the evaluator to provide a name, phone number, address, or other personal information. The only email input permitted in the POC is a clearly labeled demo alias used after the evaluator says the order number is unavailable.

### 4.8 Fallback

If the bot cannot identify the user's intent, it will:

1. Say it did not understand the request.
2. Restate the four support options.
3. Offer the simulated live-agent handoff.

The fallback must not answer from general internet knowledge or invent a policy.

## 5. BubblaV Integration

### 5.1 Starting website

The published GitHub Pages URL will be entered as the BubblaV website URL. BubblaV will crawl the public page and create a website-specific widget configuration.

The BubblaV embed script will be placed immediately before the closing `</body>` tag. The website identifier will be inserted only after the BubblaV website record exists. No API key or authentication secret will be committed to the repository.

### 5.2 Uploaded knowledge

Each knowledge file will contain a single focused topic. The content will be concise, factual, and free of unsupported details. The files will be uploaded through BubblaV Dashboard → Knowledge → Files.

The dedicated order file will store each order number, demo lookup email, contents, and exact outcome in one record. The chatbot may return only Orders `111`, `222`, `333`, or the invalid/not-found outcome.

### 5.3 High-priority Q&A

The following concepts will receive separate BubblaV Q&A entries:

- Return eligibility
- Standard shipping time
- Expedited shipping time
- Order 111 status
- Order 222 status
- Order 333 status and follow-up
- Invalid order behavior
- Missing-order-number email fallback
- Demo email reverse lookup for Orders 111, 222, and 333
- Product-recommendation entry point
- Live-agent request
- Main-menu recovery
- Unrecognized-request fallback

Each entry will use a natural-language customer question and a concise answer. The test matrix will include alternate phrasing to verify semantic intent recognition.

### 5.4 Configuration boundary

BubblaV configuration that cannot be represented as uploaded knowledge—widget appearance, bot name, welcome text, website domain, and Q&A records—will be documented as a copy-ready setup checklist.

## 6. GitHub Pages Structure

The static site will use this structure:

```text
/
├── index.html
├── styles.css
├── script.js
├── assets/
├── knowledge/
│   ├── north-star-brand-and-behavior.md
│   ├── north-star-support-policies.md
│   ├── north-star-order-data.md
│   └── north-star-product-guidance.md
├── configuration/
│   └── north-star-bubblav-qa-entry-guide.md
├── testing/
│   ├── north-star-test-matrix.csv
│   └── north-star-video-demo-script.md
└── docs/
    └── superpowers/specs/
```

The page will not require a JavaScript framework. `script.js` will handle only small page interactions such as opening the chatbot or navigating to the test instructions; chatbot intelligence will remain in BubblaV.

## 7. Data Flow

1. The evaluator opens the public GitHub Pages URL.
2. The page loads the BubblaV widget associated with the North Star website record.
3. The evaluator enters a natural-language request.
4. BubblaV identifies the intent and retrieves relevant uploaded or crawled knowledge.
5. BubblaV responds using the approved persona and exact supplied facts.
6. The conversation returns to further help or the main menu after resolution.

There is no direct browser access to Google Drive, no evaluator authentication, and no custom order API. Email reverse lookup is a deterministic match against the demo aliases in the uploaded order-data file.

## 8. Error Handling

- Widget unavailable: The page will show concise instructions that the chat requires JavaScript and an active internet connection.
- Domain mismatch: Verify that the GitHub Pages domain exactly matches the website configured in BubblaV.
- Missing response: Check the BubblaV message limit and knowledge-file processing state.
- Incorrect factual answer: Correct the focused Q&A entry before changing general knowledge content.
- Invalid order: Use the required invalid-order response and never approximate a match.
- Unsupported request: Trigger the fallback menu and simulated handoff option.

## 9. Testing Strategy

Testing will cover:

- All four required use cases.
- Every mock order and at least two invalid order formats.
- Every demo lookup email plus an unknown email and a missing-order-number prompt.
- Order contents returned accurately for both order-number and email lookups.
- Multiple natural-language phrasings for each intent.
- Direct and indirect live-agent requests.
- At least one unrelated request that triggers fallback.
- Main-menu recovery after each flow and after simulated handoff.
- Return and shipping fact accuracy.
- Product recommendation with one question and with two questions.
- Desktop and mobile layout.
- Public access in a signed-out or incognito browser.
- Operation without evaluator credentials or setup.

Every test row will record the prompt, expected behavior, actual behavior, and pass/fail result.

## 10. Acceptance Criteria

The project is ready for submission only when:

- The public GitHub Pages URL opens without authentication.
- The BubblaV widget loads and responds.
- All four core use cases pass.
- Orders `111`, `222`, and `333` produce the exact required meanings.
- The three demo email aliases resolve to the same records as their order numbers.
- Every successful lookup states what is shipping in the order.
- An unknown email is rejected without inventing a match.
- Every other order number is rejected.
- Return and shipping answers contain only the supplied facts.
- Multiple intent phrasings are recognized.
- An unrecognized request produces the approved fallback.
- A live-agent request enters the simulated Live Agent state.
- The evaluator can return to the main menu after handoff.
- No API keys, subscriptions, accounts, or evaluator implementation steps are required.
- The 2–3 minute video demonstrates all four use cases and at least one fallback.
- The implementation files, testing evidence, video, and specification deck are clearly labeled.

## 11. Out of Scope

- A real e-commerce platform or product catalog
- Live order, carrier, inventory, or customer data
- A custom backend or order API
- Real human-support staffing
- Collection or storage of real personal information; only the three fixed demo email aliases are in scope
- Purchases, checkout, refunds, exchanges, or fulfillment actions
- Production deployment requirements beyond the public evaluator demo page

## 12. Implementation Sequence

1. Create the static North Star Support Bot page and local knowledge-package files.
2. Review the page and knowledge files locally.
3. Create and publish the GitHub repository with GitHub Pages enabled.
4. Add the public GitHub Pages URL to BubblaV.
5. Upload the four knowledge files and add the curated Q&A entries.
6. Configure the bot identity, welcome message, and widget appearance.
7. Insert the BubblaV website identifier into the page and republish.
8. Execute the full test matrix in a signed-out browser.
9. Record the 2–3 minute demonstration.
10. Complete the specification deck and submission checklist.

## 13. Platform References

- BubblaV knowledge overview: <https://docs.bubblav.com/user-guide/knowledge/overview>
- BubblaV file uploads: <https://docs.bubblav.com/user-guide/knowledge/files>
- BubblaV Q&A entries: <https://docs.bubblav.com/user-guide/knowledge/q-a>
- BubblaV widget installation: <https://docs.bubblav.com/user-guide/installation>
- BubblaV chatbot testing: <https://docs.bubblav.com/user-guide/testing>
