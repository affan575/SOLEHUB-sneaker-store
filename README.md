# SOLEHUB — Premium Sneakers 👟

A fully responsive sneaker e-commerce website built with **plain HTML, CSS, and vanilla JavaScript** — no frameworks, no build tools. Made for a Full Stack Web Development AAT-1 assessment.

## Design concept

A cream, kraft-paper "shoebox & hang-tag" theme instead of a generic template look:

- **Colors** — warm cream background, espresso-black text, rust/leather accent, olive-green secondary accent.
- **Type** — Bebas Neue (bold display headings), DM Sans (body copy), Space Mono (prices, labels, tags — like stamped stock codes).
- **Signature element** — every product card is styled like a swing tag: a punched hole at the top edge and a dashed perforation line, echoing real shoebox packaging.

## Features

- **Landing page** — hero section, featured sneakers, "why shop here" section, footer.
- **Products page** — all 20 sneakers rendered dynamically from a JS data array, live search (by name/brand), and category filter chips.
- **Cart page** — quantity +/- controls, remove item, live subtotal/discount/delivery/grand-total calculation, all persisted in `localStorage`.
- **Payment page** — full checkout form with real-time + on-submit validation (email format, 10-digit phone, 6-digit PIN, 16-digit card number, MM/YY expiry with expiry check, CVV), inline error messages, and an animated "Order Placed Successfully" confirmation with a generated order ID.
- Cart badge in the navbar stays in sync across every page.
- Fully responsive: desktop, tablet, and mobile (hamburger nav below 720px).

## Tech stack

| Layer | Tech |
|---|---|
| Structure | Semantic HTML5 |
| Styling | Plain CSS3 (custom properties, Grid, Flexbox, media queries) |
| Behavior | Vanilla JavaScript (ES6+), `localStorage` |
| Fonts | Google Fonts (Bebas Neue, DM Sans, Space Mono) |
| Images | Placeholder images from placehold.co, styled to match the theme — swap in real photos under `/images/` any time |

No React, no Bootstrap/Tailwind, no Node.js, no build step.

## Project structure

```
sneaker-store/
│
├── index.html          → Landing page
├── products.html        → All 20 sneakers, search + filters
├── cart.html             → Shopping cart
├── payment.html          → Checkout form + order confirmation
│
├── css/
│   └── style.css         → All styling (single shared stylesheet)
│
├── js/
│   └── script.js          → Product data, cart logic, page renderers, validation
│
└── images/                → (optional) drop real sneaker photos here
```

## How to run

**Option A — just open it**
Double-click `index.html`, or right-click → Open with your browser. Every page works from the file system directly.

**Option B — VS Code Live Server (recommended)**
1. Open the `sneaker-store` folder in VS Code.
2. Install the **Live Server** extension (if you don't have it).
3. Right-click `index.html` → **Open with Live Server**.
4. The site opens at `http://127.0.0.1:5500/index.html` and reloads automatically as you edit.

No `npm install`, no build step — it's static HTML/CSS/JS.

## How the pieces fit together

- `js/script.js` holds one `PRODUCTS` array (the 20 sneakers) — the single source of truth used by the landing page's featured strip, the products grid, and the cart's product lookups.
- The cart itself only stores `{ id, qty }` pairs in `localStorage` under the key `solehub_cart`; product details are always looked up fresh from `PRODUCTS`, so the cart never goes stale.
- Every page checks which elements exist on load (e.g. `document.getElementById("productGrid")`) and only runs the logic that page needs — that's why one `script.js` file can safely be included on all four pages.

## Notes for the viva

- **Discount rule**: orders over ₹15,000 subtotal get 10% off.
- **Delivery rule**: free above ₹10,000 subtotal, otherwise a flat ₹199.
- **Validation**: handled entirely client-side in `initPaymentPage()` inside `script.js` — each field has its own validator function and inline error span.
- **Persistence**: cart survives page navigation and browser refresh via `localStorage`; it's cleared automatically after a successful order.

---
Built for learning purposes — swap in real product photography and a payment gateway before using this in production.
