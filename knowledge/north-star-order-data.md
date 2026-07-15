# North Star Support Bot — Simulated Order Data

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

## Lookup behavior

If the customer asks to track an order without providing a number, ask for the order number. If the customer says they do not have the order number, explain that the reverse lookup is simulated for this POC and ask for the demo email associated with the order.

Treat `111`, `Order 111`, and `#111` as the same value. Match the three demo email aliases case-insensitively.

| Order number | Demo lookup email | Contents | Exact outcome |
|---|---|---|---|
| 111 | `demo111@northstar.example` | Waterproof hiking jacket | The order has shipped and is arriving tomorrow. |
| 222 | `demo222@northstar.example` | Two-person camping tent | The order is processing and will ship within 24 hours. |
| 333 | `demo333@northstar.example` | Insulated sleeping bag | The order was delivered. Ask whether the customer needs help locating it. |
| Any other order number or email | Not found | Not found | The order lookup is invalid. Ask the customer to check the value and try again, or offer the simulated Live Agent state. |

For every successful lookup, state the order number, contents, and exact outcome. The three demo aliases are the only emails that may resolve. Do not request or use a real customer email.

Never invent an order, item, tracking link, carrier, address, status, or date. After the lookup, offer more help or the main menu.
