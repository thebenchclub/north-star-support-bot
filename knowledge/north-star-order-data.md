# North Star Support Bot — Simulated Order Data

Status: Active  
Owner: The Bench — North Star Support Bot project  
Source of truth: `/Users/thebenchai/Documents/North Star Support Bot`  
Last updated: 2026-07-15

## Lookup behavior

If the customer asks to track an order without providing a number, ask for the order number. Treat `111`, `Order 111`, and `#111` as the same value.

| Order number | Exact outcome |
|---|---|
| 111 | The order has shipped and is arriving tomorrow. |
| 222 | The order is processing and will ship within 24 hours. |
| 333 | The order was delivered. Ask whether the customer needs help locating it. |
| Any other order number | The order number is invalid. Ask the customer to check it and try again, or offer the simulated Live Agent state. |

Never invent an order, tracking link, carrier, address, status, or date. After the lookup, offer more help or the main menu.
