'use strict';

const crypto = require('node:crypto');
const path = require('node:path');
const express = require('express');
const {
  STORE,
  CATEGORIES,
  PRODUCTS,
  getCategoryBySlug,
  getProductBySlug,
} = require('./src/catalog');
const {
  getAdminConfig,
  getAdminDiagnostics,
  describeAdminConfigIssue,
  verifyAdminPassword,
  createAdminSession,
  getAdminSession,
  adminSessionCookie,
  clearAdminSessionCookie,
} = require('./src/admin');
const { recordDemoOrder, readDemoOrders, summarizeDemoOrders } = require('./src/demo-orders');

const app = express();
const PUBLIC_DIR = path.join(__dirname, 'public');
const SORT_OPTIONS = new Set(['featured', 'price_asc', 'price_desc', 'name']);
const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 6;
const loginAttempts = new Map();

app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Demo-Store', 'Sriram Hub');
  next();
});

/* --------------------------------- helpers --------------------------------- */

function enrichProduct(product) {
  const category = getCategoryBySlug(product.category);
  return {
    ...product,
    category_name: category ? category.name : product.category,
    discount_percent: Math.round((1 - product.price / product.mrp) * 100),
  };
}

function cleanText(value, maxLength) {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: STORE.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

function makeDemoOrderNumber() {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `DEMO-${datePart}-${randPart}`;
}

function getLoginAttempt(key, now) {
  const entry = loginAttempts.get(key);
  if (!entry) return null;
  if (entry.resetAt <= now) {
    loginAttempts.delete(key);
    return null;
  }
  return entry;
}

function noteFailedLogin(key, now) {
  const current = getLoginAttempt(key, now) || { count: 0, resetAt: now + LOGIN_WINDOW_MS };
  current.count += 1;
  loginAttempts.set(key, current);
  if (loginAttempts.size > 1000) {
    for (const [attemptKey, attempt] of loginAttempts) {
      if (attempt.resetAt <= now) loginAttempts.delete(attemptKey);
    }
  }
  return current;
}

function sendAdminNotConfigured(res) {
  const config = getAdminConfig();
  return res.status(503).json({
    error: describeAdminConfigIssue(config),
    code: 'ADMIN_PANEL_NOT_CONFIGURED',
    admin: getAdminDiagnostics(config),
  });
}

function requireAdmin(req, res, next) {
  res.setHeader('Cache-Control', 'no-store');
  if (!getAdminConfig().configured) {
    return sendAdminNotConfigured(res);
  }
  if (!getAdminSession(req)) {
    return res.status(401).json({ error: 'Admin login required.' });
  }
  return next();
}

function listProducts({ category = '', search = '', sort = 'featured' } = {}) {
  let products = PRODUCTS.map(enrichProduct);

  if (category) {
    products = products.filter((product) => product.category === category);
  }

  if (search) {
    const needle = search.toLowerCase();
    products = products.filter((product) =>
      [product.name, product.description, product.colour, product.category_name, product.material]
        .join(' ')
        .toLowerCase()
        .includes(needle)
    );
  }

  const byName = (a, b) => a.name.localeCompare(b.name);
  const sorters = {
    featured: (a, b) =>
      Number(b.featured) - Number(a.featured) || a.category.localeCompare(b.category) || byName(a, b),
    price_asc: (a, b) => a.price - b.price || byName(a, b),
    price_desc: (a, b) => b.price - a.price || byName(a, b),
    name: byName,
  };

  products.sort(sorters[sort]);
  return products;
}

/* ----------------------------------- API ----------------------------------- */

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    store: STORE.name,
    mode: 'demo',
    products: PRODUCTS.length,
    categories: CATEGORIES.length,
  });
});

// One request gives the SPA-style storefront everything it needs.
app.get('/api/catalog', (req, res) => {
  res.json({
    store: STORE,
    categories: CATEGORIES,
    products: PRODUCTS.map(enrichProduct),
  });
});

// Kept as a small public JSON API for search/filter experiments and tests.
app.get('/api/products', (req, res) => {
  const category = cleanText(req.query.category, 30).toLowerCase();
  const search = cleanText(req.query.search, 80);
  const sort = cleanText(req.query.sort, 20).toLowerCase() || 'featured';

  if (category && !getCategoryBySlug(category)) {
    return res.status(400).json({
      error: `Unknown category "${category}". Try one of: ${CATEGORIES.map((c) => c.slug).join(', ')}.`,
    });
  }
  if (!SORT_OPTIONS.has(sort)) {
    return res.status(400).json({ error: `Unknown sort "${sort}".` });
  }

  const products = listProducts({ category, search, sort });
  return res.json({
    products,
    total: products.length,
    filters: { category: category || null, search: search || null, sort },
  });
});

app.get('/api/products/:slug', (req, res) => {
  const product = getProductBySlug(String(req.params.slug || '').toLowerCase());
  if (!product) return res.status(404).json({ error: 'Product not found' });
  return res.json({ product: enrichProduct(product) });
});

/**
 * Fake checkout.
 * - Recomputes all prices from the server-side catalogue.
 * - Saves only a pretend order summary for the separate demo admin panel.
 * - Creates no real order, reserves no stock, stores no customer data and sets no cookies.
 * - Only cart lines (slug, size, quantity) are accepted.
 */
app.post('/api/checkout', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};

  const unexpectedKey = Object.keys(body).find((key) => key !== 'items');
  if (unexpectedKey) {
    return res.status(400).json({
      error: 'This demo checkout accepts cart items only. Please do not send payment or personal details.',
    });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0) {
    return res.status(400).json({ error: 'Your bag is empty.' });
  }
  if (rawItems.length > 50) {
    return res.status(400).json({ error: 'Too many cart lines for a demo order.' });
  }

  const merged = new Map();
  for (const raw of rawItems) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return res.status(400).json({ error: 'Each cart line must be an object with slug, size and quantity.' });
    }
    const slug = cleanText(raw.slug, 80).toLowerCase();
    const size = cleanText(String(raw.size ?? ''), 10).toUpperCase();
    const quantity = Number(raw.quantity);

    const product = getProductBySlug(slug);
    if (!product) return res.status(400).json({ error: `Unknown product "${slug}".` });
    if (!product.sizes.includes(size)) {
      return res.status(400).json({ error: `Size "${size}" is not available for ${product.name}.` });
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > STORE.max_qty_per_item) {
      return res.status(400).json({
        error: `Quantity for ${product.name} must be a whole number from 1 to ${STORE.max_qty_per_item}.`,
      });
    }

    const key = `${slug}::${size}`;
    const nextQuantity = (merged.get(key)?.quantity || 0) + quantity;
    if (nextQuantity > STORE.max_qty_per_item) {
      return res.status(400).json({
        error: `Combined quantity for ${product.name} (${size}) cannot exceed ${STORE.max_qty_per_item}.`,
      });
    }
    merged.set(key, { product, size, quantity: nextQuantity });
  }

  const items = [];
  let subtotal = 0;
  let itemCount = 0;

  for (const { product, size, quantity } of merged.values()) {
    const lineTotal = product.price * quantity;
    subtotal += lineTotal;
    itemCount += quantity;
    items.push({
      slug: product.slug,
      name: product.name,
      category: product.category,
      category_name: getCategoryBySlug(product.category)?.name || product.category,
      colour: product.colour,
      size,
      quantity,
      unit_price: product.price,
      line_total: lineTotal,
      image: product.image,
    });
  }

  const shipping = subtotal >= STORE.free_shipping_threshold ? 0 : STORE.delivery_fee;
  const total = subtotal + shipping;
  const orderNumber = makeDemoOrderNumber();

  recordDemoOrder({
    order_number: orderNumber,
    created_at: new Date().toISOString(),
    items,
    item_count: itemCount,
    subtotal,
    shipping,
    total,
    currency: STORE.currency,
    currency_symbol: STORE.currency_symbol,
  });

  return res.json({
    ok: true,
    demo: true,
    order_number: orderNumber,
    message: 'Demo order placed! This is a pretend confirmation.',
    notice:
      'No payment was taken, no real order was created and no personal data was stored. This pretend order was added to the local demo admin panel. Sriram Hub is a demo store for example purposes only.',
    summary: {
      items,
      item_count: itemCount,
      subtotal,
      shipping,
      total,
      currency: STORE.currency,
      currency_symbol: STORE.currency_symbol,
      free_shipping_threshold: STORE.free_shipping_threshold,
    },
  });
});

/* ------------------------------- Demo admin API ------------------------------ */

/**
 * Separate demo admin panel API.
 * Password login uses an env-configured password and an HMAC-signed HttpOnly
 * cookie. The order log contains only pretend order summaries (no customer,
 * address, email, phone or payment details) stored locally for this demo.
 */

app.post('/api/admin/login', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const config = getAdminConfig();
  if (!config.configured) {
    return sendAdminNotConfigured(res);
  }

  const now = Date.now();
  const attemptKey = req.ip || req.socket.remoteAddress || 'unknown';
  const attempt = getLoginAttempt(attemptKey, now);
  if (attempt && attempt.count >= LOGIN_MAX_ATTEMPTS) {
    const retryAfterSeconds = Math.max(1, Math.ceil((attempt.resetAt - now) / 1000));
    res.setHeader('Retry-After', String(retryAfterSeconds));
    return res.status(429).json({
      error: `Too many login attempts. Try again in ${Math.max(1, Math.ceil(retryAfterSeconds / 60))} minute(s).`,
    });
  }

  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
  const password = typeof body.password === 'string' ? body.password : '';
  if (!verifyAdminPassword(password)) {
    noteFailedLogin(attemptKey, now);
    return res.status(401).json({ error: 'Incorrect password.' });
  }

  loginAttempts.delete(attemptKey);
  const session = createAdminSession();
  res.setHeader('Set-Cookie', adminSessionCookie(session.token, session.maxAgeSeconds));
  return res.json({ ok: true, demo: true });
});

app.post('/api/admin/logout', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Set-Cookie', clearAdminSessionCookie());
  res.json({ ok: true, demo: true });
});

app.get('/api/admin/orders', requireAdmin, (req, res) => {
  const orders = readDemoOrders();
  res.json({
    ok: true,
    demo: true,
    orders,
    stats: summarizeDemoOrders(orders),
    store: {
      name: STORE.name,
      currency: STORE.currency,
      currency_symbol: STORE.currency_symbol,
    },
  });
});

app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API route not found' });
});

/* ------------------------------- Static pages ------------------------------- */

app.get(['/admin', '/admin/', '/admin/index.html'], (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.sendFile(path.join(PUBLIC_DIR, 'admin', 'index.html'));
});

app.use(
  express.static(PUBLIC_DIR, {
    extensions: ['html'],
    setHeaders(res, filePath) {
      if (filePath.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
    },
  })
);

app.use((req, res, next) => {
  if (req.method !== 'GET' || !req.accepts('html')) return next();
  return res.status(404).sendFile(path.join(PUBLIC_DIR, '404.html'));
});

app.use((req, res) => {
  res.status(404).type('text/plain').send('Not found');
});

/* ------------------------------ Error handling ------------------------------ */

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body is too large.' });
  }
  console.error('[server error]', err && err.message ? err.message : err);
  if (req.path.startsWith('/api/')) {
    return res.status(500).json({ error: 'Something went wrong on the demo server.' });
  }
  return res.status(500).type('text/plain').send('Something went wrong.');
});

/* ---------------------------------- Startup --------------------------------- */

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => {
    console.log(`${STORE.name} demo store running at http://localhost:${port}`);
    console.log('Fake checkout only — no real orders, payments or customer data.');
  });
}

module.exports = app;
// Exported for tests without changing the HTTP API.
module.exports.formatINR = formatINR;
