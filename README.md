# Sriram Hub — Men's Wear Demo Store

Sriram Hub is a small, self-contained men's wear demo store built with **Node.js, Express, and vanilla HTML/CSS/JS**. It borrows the confident, sporty energy of big fashion retail and turns it into a lighthearted parody — with **no real brands, logos, product photos, prices, real orders, payments, or customer data**.

It also includes a **separate password-protected demo admin panel** at `/admin` that shows pretend order counts, totals and a read-only catalogue. No real orders or personal data are collected.

> **Demo notice:** Sriram Hub is a demo store for example purposes only. No real products, orders, payments or customer data.

Every product, illustration, price and description is fictional. Checkout is pretend: it asks for nothing personal, stores no customer details and simply returns a friendly confirmation while adding a pretend order summary to the demo admin log.

---

## What's included

- **4 menswear categories** — Shirts, T-Shirts, Jeans, Jackets.
- **12 fake products** (3 per category), each with a name, fictional price, local SVG illustration, short description, colour, available sizes and generic care specs.
- **Storefront pages** — Home, Shop / category / search, Product detail, Cart, Demo Checkout, Demo order confirmation and a custom 404.
- **Search, category filters and sorting** — client-side over the 12-product catalogue, with URL query parameters (`category`, `search`, `sort`) so views can be shared.
- **Browser-only bag** — quantities and totals live in `localStorage`; no account or server-side cart.
- **Fake checkout** — `POST /api/checkout` accepts only `slug`, `size` and `quantity` lines, recalculates totals from the catalogue, returns a `DEMO-…` number and saves only that pretend order summary locally for the demo admin panel. No real orders, stock, payments or customer details are stored.
- **Separate demo admin panel (`/admin`)** — password login, pretends order totals, saved demo orders table and read-only catalogue. Uses a separate admin layout and does not share the storefront header/footer.
- **Responsive, accessible layout** — mobile menu, keyboard-friendly controls, visible focus styles, skip links, reduced-motion support and semantic headings.
- **Footer email and social icons** — a visible contact email link (`srirammurthi2007@gmail.com`) plus the existing LinkedIn, Discord and YouTube links shown as accessible icon buttons at the bottom of every storefront page, each social link opening in a new tab.
- **No remote assets or trackers** — no remote fonts, scripts, trackers or images are loaded. The footer social links are plain outbound links and request nothing until clicked.
- **Built-in verification** — `npm run build` validates the catalogue, assets, admin panel, links and content; `npm run test:api` boots the app on a random port and checks the pages, APIs, checkout, admin login and demo order log.

---

## Quick start

Requirements: **Node.js 18 or newer** (tested on Node 26) and npm.

```bash
npm install
npm start
```

Open:

- Storefront: <http://localhost:3000>
- Demo admin panel: <http://localhost:3000/admin>

If `ADMIN_PASSWORD` is not set outside production, the local preview admin password is:

```text
sriram-demo-admin
```

Set a different port with `PORT=4000 npm start` (PowerShell: `$env:PORT=4000; npm start`).

### Admin environment variables

The admin password and cookie-signing secret are read from environment variables:

| Variable | Purpose | Requirement |
| :--- | :--- | :--- |
| `ADMIN_PASSWORD` | Password for `/admin` login | Required in production (8+ characters). Local preview falls back to `sriram-demo-admin`. |
| `ADMIN_SESSION_SECRET` | Signs the admin session cookie | Required in production (16+ characters). Local preview uses a built-in development secret. |
| `DEMO_ORDERS_FILE` | Optional path for the demo order JSON log | Defaults to `storage/demo-orders.json`, or the OS temp folder on Vercel. |

Set them in your shell before `npm start`. PowerShell example:

```powershell
$env:ADMIN_PASSWORD = "your-strong-admin-password"
$env:ADMIN_SESSION_SECRET = "your-long-random-session-secret"
npm start
```

Bash example:

```bash
ADMIN_PASSWORD='your-strong-admin-password' \
ADMIN_SESSION_SECRET='your-long-random-session-secret' \
npm start
```

Notes:

- The app does **not** automatically load values from `.env`. Set variables in your shell or in the hosting dashboard; `.env.example` lists the names with blank values. Never commit real secrets.
- When `NODE_ENV=production`, admin login stays disabled (HTTP 503) until both `ADMIN_PASSWORD` (8+ characters) and `ADMIN_SESSION_SECRET` (16+ characters) are set. The storefront still works.
- If the 503 message says a variable is "not visible" or "shorter than the required" length, fix that variable in the hosting dashboard for the deployment's environment (Production or Preview), then redeploy. The error never includes the values. On Vercel, use the exact names `ADMIN_PASSWORD` and `ADMIN_SESSION_SECRET`, enable them for the environment you are opening, and add them to the same Vercel project that serves the URL.
- Changing `ADMIN_SESSION_SECRET` signs out existing admin sessions.

### Scripts

| Command | What it does |
| :--- | :--- |
| `npm start` | Starts the Express server on port `3000` (or `PORT`). |
| `npm run build` | Runs the build verification pass: catalogue, SVG assets, page links, admin panel, JS syntax, CSS sanity and legacy-content scan. No bundling is needed. |
| `npm run test:api` | Boots the app on a random local port (unless `BASE_URL` is set) and runs the API + storefront + demo admin smoke tests. Local runs use a temporary JSON file and clean it up afterwards. |
| `npm test` | Runs `build` followed by `test:api`. |

---

## Pages

| Page | File | Highlights |
| :--- | :--- | :--- |
| Home | `public/index.html` | Hero, category cards, featured products, ticker, how-it-works steps |
| Shop | `public/shop.html` | Category filter, live search, sort, result count, empty state |
| Product | `public/product.html?slug=…` | Illustration, price, description, size picker, quantity, add to bag, related products |
| Cart | `public/cart.html` | Quantity controls, remove, pretend delivery threshold, totals |
| Checkout | `public/checkout.html` | No inputs at all — just order summary and “Place demo order” |
| Success | `public/order-success.html` | Demo confirmation from `sessionStorage`; no payment or customer data |
| Not found | `public/404.html` | Custom 404 served for unknown non-API routes |
| Demo admin | `public/admin/index.html` via `/admin` | Separate password-protected admin shell with overview, demo orders and catalogue |

The storefront header, footer (including the contact email, social icon links and admin link), cart badge and page content are rendered by `public/js/app.js` from `/api/catalog`.

The admin panel is a separate interface with its own `public/admin/admin.css` and `public/admin/admin.js`. It sends `X-Robots-Tag: noindex, nofollow` and keeps all demo order data behind the admin login API.

---

## Demo admin panel

Open `/admin` and sign in with the admin password.

### What the admin panel shows

- **Overview cards** — number of demo orders, pretend revenue, pretend items sold and average demo order value.
- **Demo orders table** — newest first: demo order number, items and sizes, date/time, item count, pretend subtotal, pretend delivery and pretend total.
- **Catalogue** — read-only cards for the 12 fictional products (illustration, category, price, sizes, colour, featured badge). The catalogue comes straight from `src/catalog.js`.
- **Refresh** — reloads summaries, orders and catalogue. The data also refreshes when you return to the tab.
- **Sign out** — clears the admin session cookie.

The storefront footer “Demo” column includes an **Admin panel** link to `/admin`.

### Login and session security

- Password check uses SHA-256 with a timing-safe comparison; the password is never returned by the API.
- The session cookie (`sriram_admin_session`) is stateless and signed with HMAC-SHA256 using `ADMIN_SESSION_SECRET`; it lasts 8 hours.
- Cookie flags: `HttpOnly`, `SameSite=Strict`, `Path=/`, `Max-Age=28800`, plus `Secure` when `NODE_ENV=production`.
- Repeated failed logins from one IP are throttled after 6 attempts for 10 minutes.
- The admin page and admin APIs send `Cache-Control: no-store`.
- The admin page is not indexed (`noindex, nofollow`).
- This is a demo admin login (single password, no user accounts). For a real shop, use a proper user system, database and CSRF protection.

### Demo order log

Every successful `POST /api/checkout` saves a pretend order summary to a local JSON file:

- Default path: `storage/demo-orders.json` (the `storage/` folder is gitignored and created automatically).
- Override with `DEMO_ORDERS_FILE` if needed.
- On Vercel, the default falls back to the OS temp folder because the deployment filesystem is read-only. That file is ephemeral and per instance, so demo order history may reset on serverless hosting. Run the app on a normal Node server if you want the demo order list to persist.
- The newest 200 demo orders are kept; older records are trimmed.
- Saved fields: demo order number, timestamp, items (slug, name, category, colour, size, quantity, unit price, line total, image), item count, subtotal, pretend delivery, total, currency. **No customer name, email, phone, address or payment details are ever saved.**
- Delete `storage/demo-orders.json` (or clear the configured file) to reset the demo admin order history.

---

## API

All endpoints return JSON. There are no customer accounts, no admin user table and no database.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| `GET` | `/api/health` | `{ ok, store: "Sriram Hub", mode: "demo", products, categories }` |
| `GET` | `/api/catalog` | Store metadata, 4 categories and all 12 products — used by the storefront and admin catalogue |
| `GET` | `/api/products` | Optional `category`, `search`, `sort` (`featured`, `price_asc`, `price_desc`, `name`) |
| `GET` | `/api/products/:slug` | One product or `404` |
| `POST` | `/api/checkout` | Fake checkout; returns a pretend order summary and saves the demo order summary for `/admin` |
| `POST` | `/api/admin/login` | Body `{ "password": "…" }`; sets an HttpOnly admin session cookie on success |
| `POST` | `/api/admin/logout` | Clears the admin session cookie |
| `GET` | `/api/admin/orders` | Requires admin login; returns saved demo orders and pretend totals |

### Example fake checkout

```bash
curl -X POST http://localhost:3000/api/checkout \
  -H "Content-Type: application/json" \
  -d '{"items":[{"slug":"classic-crew-tee","size":"M","quantity":2}]}'
```

```json
{
  "ok": true,
  "demo": true,
  "order_number": "DEMO-20261226-A1B2C3",
  "message": "Demo order placed! This is a pretend confirmation.",
  "notice": "No payment was taken, no real order was created and no personal data was stored. This pretend order was added to the local demo admin panel. Sriram Hub is a demo store for example purposes only.",
  "summary": {
    "items": [
      {
        "slug": "classic-crew-tee",
        "name": "Classic Crew Tee",
        "size": "M",
        "quantity": 2,
        "unit_price": 549,
        "line_total": 1098
      }
    ],
    "item_count": 2,
    "subtotal": 1098,
    "shipping": 79,
    "total": 1177
  }
}
```

Fake checkout rules:

- Only `items[].slug`, `items[].size` and `items[].quantity` are read. Client-supplied prices are ignored.
- Quantities must be whole numbers from `1` to `10`; duplicate `slug + size` lines are merged and capped at `10`.
- Delivery is free when the pretend subtotal reaches the fictional threshold (`₹1,999`), otherwise a fictional `₹79` is added.
- Bodies containing payment or personal fields (card details, PINs, passwords, names, emails, addresses, etc.) are rejected with `400`.
- No real order is created, no stock moves and checkout sets no cookies. The response is marked `Cache-Control: no-store`.
- The pretend order summary is saved to the local demo admin order log (see above); the browser tab keeps the confirmation in `sessionStorage` for the success page.

### Example demo admin requests

```bash
curl -c cookies.txt -X POST http://localhost:3000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password":"sriram-demo-admin"}'

curl -b cookies.txt http://localhost:3000/api/admin/orders

curl -b cookies.txt -c cookies.txt -X POST http://localhost:3000/api/admin/logout
```

---

## Catalogue

| Category | Products | Fictional price range |
| :--- | :--- | :--- |
| Shirts | Everyday Oxford Shirt, Linen Weekend Shirt, Midnight Formal Shirt | ₹1,249 – ₹1,449 |
| T-Shirts | Classic Crew Tee, Striped Pocket Tee, Oversized Print Tee | ₹549 – ₹699 |
| Jeans | Straight-Fit Indigo Jeans, Slim Tapered Black Jeans, Relaxed Cargo Denim | ₹1,649 – ₹1,849 |
| Jackets | Lightweight Bomber Jacket, Classic Denim Jacket, Everyday Windbreaker | ₹1,949 – ₹2,249 |

`src/catalog.js` is the single source of truth. Each product has an `image` path pointing at a locally generated SVG illustration in `public/images/products/`. The logo is `public/images/logo.svg`. No photographs, real logos or trademarked marks are used.

Category slugs: `shirts`, `t-shirts`, `jeans`, `jackets`.

---

## Project structure

```text
.
├── api/index.js              # Optional Vercel serverless entry point (re-exports server.js)
├── public/
│   ├── index.html            # Home
│   ├── shop.html             # Category / search / sort listing
│   ├── product.html          # Product detail shell
│   ├── cart.html             # Bag
│   ├── checkout.html         # Fake checkout
│   ├── order-success.html    # Pretend confirmation
│   ├── 404.html              # Custom not-found page
│   ├── admin/
│   │   ├── index.html        # Separate demo admin login + dashboard shell
│   │   ├── admin.css         # Admin-only responsive design system
│   │   └── admin.js          # Admin login, orders, totals and catalogue rendering
│   ├── css/styles.css        # Storefront responsive design system
│   ├── js/app.js             # Storefront runtime: catalog, chrome, cart, checkout
│   └── images/
│       ├── logo.svg
│       └── products/*.svg    # 12 generic product illustrations
├── scripts/build.js          # `npm run build` verification pass
├── src/
│   ├── catalog.js            # Store metadata, categories and 12 fake products
│   ├── admin.js              # Demo admin password + signed cookie helpers
│   └── demo-orders.js        # Local JSON demo order log + totals
├── tests/api-smoke.js        # API + static storefront + demo admin smoke tests
├── server.js                 # Express app, APIs, admin login, static serving, 404
├── storage/                  # Created at runtime for demo-orders.json (gitignored)
├── api/ + vercel.json        # Optional Vercel deployment config
├── .env.example              # Environment variable reference only
└── package.json
```

---

## Notes on data and privacy

- This app has **no database, no customer accounts, no real order storage and no analytics**.
- The demo admin password is configured with environment variables. Only the resulting signed session cookie is kept in the admin browser.
- Pretend checkout summaries are stored in a local JSON file (`storage/demo-orders.json` by default) for the demo admin panel. They contain no name, email, phone, address or payment details and can be deleted at any time.
- Browser storage used by the storefront is `localStorage` for the bag (`sriram_hub_cart_v1`) and `sessionStorage` for the last demo confirmation (`sriram_hub_demo_order_v1`). Both stay on the visitor's device and can be cleared from browser settings.
- `.env` is ignored by git and is **not read automatically** by the app. Never commit real secrets.
- Legacy local database files under `data/` are ignored, unused by the app and were left untouched.
- The footer and top banner both carry the demo-store notice.
- The footer shows `srirammurthi2007@gmail.com` as a visible `mailto:` link. The only external links are the footer social icons (LinkedIn, Discord and YouTube); they open in a new tab with `rel="noopener noreferrer"` and are the only outbound URLs referenced by the storefront runtime.
- The admin panel uses no external fonts, scripts, images or trackers.

---

## Before publishing

1. **Run the checks:** `npm test` must print the build passing and `0 failed`. Both checks are self-contained and need no database or secrets.
2. **Review the diff:** `git status` and `git diff --stat` before committing. Never stage `.env`, `data/`, `storage/` or any real secret.
3. **Set the admin variables in production:** on your host, set a strong `ADMIN_PASSWORD` (8+ characters) and a long random `ADMIN_SESSION_SECRET` (16+ characters). Vercel sets `NODE_ENV=production` automatically. Never keep the local preview password or placeholder values on a public site. After changing environment variables, redeploy so the new values reach the running function.
4. **Decide on demo order storage:** local `storage/demo-orders.json` persists across restarts on a normal Node server. On serverless hosts (such as Vercel) the temp file is ephemeral and may reset or differ per instance; use a normal Node host if you want the demo order history to persist.
5. **Check the Google verification tag:** `public/index.html` still carries a `google-site-verification` meta tag from an earlier task. Keep it if it belongs to your Search Console property; otherwise replace or remove it.
6. **Set hosting environment:** `PORT` is optional (defaults to `3000`). For a Node host, use `npm start`. For Vercel, import the repo — `vercel.json` and `api/index.js` are included, keeping the serverless storage caveat above in mind.
7. **No secrets or real data to add:** the demo intentionally has no database, no real products, no payment keys and no customer data. Do not collect real orders or personal details with this demo checkout.
8. **Footer contact details:** the footer shows the contact email `srirammurthi2007@gmail.com` and keeps the existing LinkedIn, Discord and YouTube URLs as icons that open in new tabs. If the email or a profile changes, update `CONTACT_EMAIL` / `SOCIAL_LINKS` in `public/js/app.js`, `scripts/build.js` and `tests/api-smoke.js` together so the checks keep matching.
9. **Optional smoke check after deploy:** `BASE_URL=https://your-domain npm run test:api` runs the public catalogue, page and fake-checkout checks against the live deployment. Note that those checkout calls will add demo orders to that deployment's admin log. Admin sign-in checks are skipped against a remote URL because the deployment password is private.

### Troubleshooting "Admin panel is not configured on this deployment"

The admin API returns HTTP 503 with a non-secret diagnostic, for example:

```json
{
  "error": "Admin panel is not configured on this deployment: ADMIN_SESSION_SECRET is shorter than the required 16 characters. ...",
  "code": "ADMIN_PANEL_NOT_CONFIGURED",
  "admin": {
    "configured": false,
    "production": true,
    "usingFallback": false,
    "checks": { "ADMIN_PASSWORD": "ok", "ADMIN_SESSION_SECRET": "too_short" },
    "requirements": {
      "ADMIN_PASSWORD": { "minLength": 8 },
      "ADMIN_SESSION_SECRET": { "minLength": 16 }
    }
  }
}
```

`checks` can be `ok`, `missing` or `too_short`. `missing` means the running deployment cannot see a variable with that exact name (check the Vercel project, environment scope and spelling). `too_short` means the variable is set but does not meet the minimum length; update it in Vercel, then redeploy. Values are never returned.
