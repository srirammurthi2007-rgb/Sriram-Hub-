#!/usr/bin/env node
'use strict';

/**
 * Sriram Hub — API & storefront smoke test.
 *
 * Boots the Express app on a random local port (unless BASE_URL is supplied),
 * verifies the public catalogue API, static pages/assets, the fake checkout and
 * the separate demo admin login/order log, then shuts the server down. Local
 * runs use a temporary JSON file for demo order summaries; no database or real
 * customer data is used.
 *
 * Usage: npm run test:api   (or: npm test)
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');

const IS_LOCAL = !process.env.BASE_URL;
const TEST_ADMIN_PASSWORD = 'test-admin-password-123';
const TEST_ADMIN_SECRET = 'test-admin-session-secret-0123456789';
const TEST_ORDERS_FILE = path.join(os.tmpdir(), `sriram-hub-test-orders-${process.pid}-${Date.now()}.json`);

if (IS_LOCAL) {
  process.env.ADMIN_PASSWORD = TEST_ADMIN_PASSWORD;
  process.env.ADMIN_SESSION_SECRET = TEST_ADMIN_SECRET;
  process.env.DEMO_ORDERS_FILE = TEST_ORDERS_FILE;
}

const app = require('../server');
const { STORE, CATEGORIES, PRODUCTS } = require('../src/catalog');

const PUBLIC_DIR = path.resolve(__dirname, '..', 'public');
const CATALOG_URL = '/api/catalog';
const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/srirammurthi0424' },
  { label: 'Discord', href: 'https://discord.com/channels/1585600795511095492/1585600796668727398' },
  { label: 'YouTube', href: 'https://www.youtube.com/@cartoonnetwork-tamil' },
];
const CONTACT_EMAIL = 'srirammurthi2007@gmail.com';
const checks = [];
let baseUrl = '';
let localServer = null;

function check(name, fn) {
  checks.push({ name, fn });
}

async function get(pathname, options = {}) {
  const response = await fetch(`${baseUrl}${pathname}`, options);
  const text = await response.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    data = null;
  }
  return { response, status: response.status, headers: response.headers, data, text };
}

function postJson(pathname, body, headers = {}) {
  return get(pathname, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

/* ---------------------------------- Checks ---------------------------------- */

check('GET /api/health reports the demo store', async () => {
  const { status, data } = await get('/api/health');
  assert.equal(status, 200);
  assert.equal(data.ok, true);
  assert.equal(data.store, 'Sriram Hub');
  assert.equal(data.mode, 'demo');
  assert.equal(data.products, PRODUCTS.length);
  assert.equal(data.categories, CATEGORIES.length);
});

check('GET /api/catalog returns store, 4 categories and 12 fake products', async () => {
  const { status, data } = await get(CATALOG_URL);
  assert.equal(status, 200);
  assert.equal(data.store.name, 'Sriram Hub');
  assert.match(data.store.demo_notice, /demo store for example purposes only/i);
  assert.deepEqual(
    data.categories.map((category) => category.slug),
    ['shirts', 't-shirts', 'jeans', 'jackets']
  );
  assert.deepEqual(
    data.categories.map((category) => category.name),
    ['Shirts', 'T-Shirts', 'Jeans', 'Jackets']
  );
  assert.equal(data.products.length, 12);
  for (const category of data.categories) {
    const count = data.products.filter((product) => product.category === category.slug).length;
    assert.ok(count >= 2 && count <= 3, `${category.slug} has ${count} products`);
  }
  for (const product of data.products) {
    assert.equal(typeof product.name, 'string');
    assert.ok(product.name.length >= 4);
    assert.ok(Number.isFinite(product.price) && product.price > 0);
    assert.ok(Number.isFinite(product.mrp) && product.mrp > product.price);
    assert.ok(Array.isArray(product.sizes) && product.sizes.length >= 3);
    assert.ok(typeof product.description === 'string' && product.description.length >= 40);
    assert.ok(typeof product.image === 'string' && product.image.endsWith('.svg'));
    assert.ok(typeof product.category_name === 'string' && product.category_name.length > 0);
    assert.ok(Number.isInteger(product.discount_percent) && product.discount_percent > 0);
    assert.ok(!('stock' in product) && !('reviews' in product), 'demo products should not carry sales/stock data');
  }
});

check('every product illustration is served locally as SVG', async () => {
  for (const product of PRODUCTS) {
    const filePath = path.join(PUBLIC_DIR, product.image.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(filePath), `missing file for ${product.image}`);
    const { status, headers, text } = await get(product.image);
    assert.equal(status, 200, product.image);
    assert.match(headers.get('content-type') || '', /image\/svg\+xml/);
    assert.ok(text.includes('<svg') && text.includes('viewBox="0 0 600 750"'));
    assert.ok(text.includes('SRIRAM HUB'), 'illustration should carry the demo label');
  }
  const logo = await get('/images/logo.svg');
  assert.equal(logo.status, 200);
  assert.match(logo.headers.get('content-type') || '', /image\/svg\+xml/);
});

check('storefront pages and assets are served', async () => {
  const pages = [
    ['/', 'Sriram Hub — Men\'s Wear Demo Store'],
    ['/index.html', 'Sriram Hub'],
    ['/shop.html', 'Shop Men\'s Wear — Sriram Hub'],
    ['/product.html', 'Product — Sriram Hub'],
    ['/cart.html', 'Your Bag — Sriram Hub'],
    ['/checkout.html', 'Demo Checkout — Sriram Hub'],
    ['/order-success.html', 'Demo Order Placed — Sriram Hub'],
    ['/404.html', 'Page Not Found — Sriram Hub'],
  ];
  for (const [pathname, expectedTitle] of pages) {
    const { status, headers, text } = await get(pathname);
    assert.equal(status, 200, pathname);
    assert.match(headers.get('content-type') || '', /text\/html/);
    assert.ok(text.includes(expectedTitle), `${pathname} title missing "${expectedTitle}"`);
    assert.ok(text.includes('class="demo-banner"'));
    assert.ok(text.includes('id="site-header"') && text.includes('id="site-footer"'), `${pathname} needs the shared header and footer mounts`);
    assert.ok(text.includes('/js/app.js'));
    assert.ok(text.includes('/css/styles.css'));
    assert.ok(text.includes('example purposes only'));
    for (const forbidden of ['Sriram Store', 'Grab & Go', 'grocery', 'Amul', 'UPI', 'Cash on Delivery']) {
      assert.ok(!text.includes(forbidden), `${pathname} still contains "${forbidden}"`);
    }
  }

  const css = await get('/css/styles.css');
  assert.equal(css.status, 200);
  assert.match(css.headers.get('content-type') || '', /text\/css/);
  assert.ok(css.text.includes('.demo-banner'));

  const js = await get('/js/app.js');
  assert.equal(js.status, 200);
  assert.match(js.headers.get('content-type') || '', /javascript/);
  assert.ok(js.text.includes('Sriram Hub') && js.text.includes('/api/checkout'));

  const cleanUrl = await get('/shop');
  assert.equal(cleanUrl.status, 200, 'extensionless /shop should serve shop.html');
  assert.ok(cleanUrl.text.includes('Shop Men\'s Wear — Sriram Hub'));
});

check('separate admin page and assets are served', async () => {
  const page = await get('/admin', { headers: { Accept: 'text/html' } });
  assert.equal(page.status, 200);
  assert.match(page.headers.get('content-type') || '', /text\/html/);
  assert.equal(page.headers.get('cache-control'), 'no-store');
  assert.equal(page.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.ok(page.text.includes('Admin — Sriram Hub Demo Store'));
  assert.ok(page.text.includes('id="login-form"') && page.text.includes('id="admin-app"'));
  assert.ok(page.text.includes('/admin/admin.js') && page.text.includes('/admin/admin.css'));
  assert.ok(page.text.includes('name="robots" content="noindex, nofollow"'));
  assert.ok(!page.text.includes('id="site-header"'), 'admin should use a separate shell without the storefront header');

  const slash = await get('/admin/', { headers: { Accept: 'text/html' } });
  assert.equal(slash.status, 200);
  assert.ok(slash.text.includes('id="login-form"'));

  const adminCss = await get('/admin/admin.css');
  assert.equal(adminCss.status, 200);
  assert.match(adminCss.headers.get('content-type') || '', /text\/css/);
  assert.ok(adminCss.text.includes('.admin-shell'));

  const adminJs = await get('/admin/admin.js');
  assert.equal(adminJs.status, 200);
  assert.match(adminJs.headers.get('content-type') || '', /javascript/);
  assert.ok(adminJs.text.includes('/api/admin/orders') && adminJs.text.includes('/api/admin/login'));
});

check('unknown pages return the custom 404 and unknown APIs return JSON 404', async () => {
  const page = await get('/not-a-real-page', { headers: { Accept: 'text/html' } });
  assert.equal(page.status, 404);
  assert.ok(page.text.includes('This rail is empty.'));
  assert.ok(page.text.includes('Sriram Hub'));

  const api = await get('/api/not-a-real-route');
  assert.equal(api.status, 404);
  assert.deepEqual(api.data, { error: 'API route not found' });
});

check('security and demo headers are present', async () => {
  const { headers } = await get('/');
  assert.equal(headers.get('x-content-type-options'), 'nosniff');
  assert.equal(headers.get('x-frame-options'), 'SAMEORIGIN');
  assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.equal(headers.get('x-demo-store'), 'Sriram Hub');
  assert.equal(headers.get('x-powered-by'), null);
});

check('GET /api/products filters by category', async () => {
  const all = await get('/api/products');
  assert.equal(all.status, 200);
  assert.equal(all.data.total, 12);
  assert.equal(all.data.products.length, 12);

  for (const category of CATEGORIES) {
    const { status, data } = await get(`/api/products?category=${category.slug}`);
    assert.equal(status, 200);
    assert.equal(data.total, 3, `${category.slug} should have 3 products`);
    assert.ok(data.products.every((product) => product.category === category.slug));
  }

  const badCategory = await get('/api/products?category=shoes');
  assert.equal(badCategory.status, 400);
  assert.match(badCategory.data.error, /Unknown category/);

  const noLongerValidCategory = await get('/api/products?category=grocery');
  assert.equal(noLongerValidCategory.status, 400, 'legacy categories must not be accepted');
});

check('GET /api/products searches names, colours and descriptions', async () => {
  const linen = await get('/api/products?search=linen');
  assert.equal(linen.status, 200);
  assert.ok(linen.data.products.some((product) => product.slug === 'linen-weekend-shirt'));
  assert.ok(linen.data.products.length >= 1 && linen.data.products.length < 12);

  const olive = await get('/api/products?search=olive');
  assert.equal(olive.data.total, 1);
  assert.equal(olive.data.products[0].slug, 'lightweight-bomber-jacket');

  const none = await get('/api/products?search=zzzznotathing');
  assert.equal(none.status, 200);
  assert.equal(none.data.total, 0);
  assert.deepEqual(none.data.products, []);
});

check('GET /api/products sorts and validates sort options', async () => {
  const asc = await get('/api/products?sort=price_asc');
  assert.equal(asc.status, 200);
  const ascPrices = asc.data.products.map((product) => product.price);
  assert.deepEqual(ascPrices, [...ascPrices].sort((a, b) => a - b));
  assert.equal(asc.data.products[0].slug, 'classic-crew-tee');

  const desc = await get('/api/products?sort=price_desc');
  const descPrices = desc.data.products.map((product) => product.price);
  assert.deepEqual(descPrices, [...descPrices].sort((a, b) => b - a));
  assert.equal(desc.data.products[0].slug, 'classic-denim-jacket');

  const byName = await get('/api/products?sort=name');
  const names = byName.data.products.map((product) => product.name);
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b)));

  const featured = await get('/api/products?sort=featured');
  assert.equal(featured.data.products[0].featured, true);

  const badSort = await get('/api/products?sort=popularity');
  assert.equal(badSort.status, 400);
  assert.match(badSort.data.error, /Unknown sort/);
});

check('GET /api/products/:slug returns one product or 404', async () => {
  const found = await get('/api/products/classic-crew-tee');
  assert.equal(found.status, 200);
  assert.equal(found.data.product.name, 'Classic Crew Tee');
  assert.deepEqual(found.data.product.sizes, ['XS', 'S', 'M', 'L', 'XL', 'XXL']);
  assert.equal(found.data.product.category_name, 'T-Shirts');

  const missing = await get('/api/products/not-a-real-product');
  assert.equal(missing.status, 404);
  assert.deepEqual(missing.data, { error: 'Product not found' });
});

check('POST /api/checkout creates a pretend order and recalculates totals', async () => {
  const { status, data, headers } = await postJson('/api/checkout', {
    items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 2, price: 1, line_total: 1 }],
  });
  assert.equal(status, 200);
  assert.equal(data.ok, true);
  assert.equal(data.demo, true);
  assert.match(data.order_number, /^DEMO-\d{8}-[0-9A-F]{6}$/);
  assert.match(data.message, /Demo order placed/i);
  assert.equal(data.summary.item_count, 2);
  assert.equal(data.summary.subtotal, 1098);
  assert.equal(data.summary.shipping, 79);
  assert.equal(data.summary.total, 1177);
  assert.equal(data.summary.items.length, 1);
  assert.equal(data.summary.items[0].unit_price, 549, 'client-supplied price must be ignored');
  assert.equal(data.summary.items[0].line_total, 1098);
  assert.equal(data.summary.items[0].name, 'Classic Crew Tee');
  assert.equal(data.summary.items[0].size, 'M');
  assert.equal(headers.get('cache-control'), 'no-store');
  assert.equal(headers.get('set-cookie'), null, 'demo checkout must not set cookies');
});

check('POST /api/checkout applies pretend free delivery over the threshold', async () => {
  const { status, data } = await postJson('/api/checkout', {
    items: [
      { slug: 'classic-crew-tee', size: 'L', quantity: 2 },
      { slug: 'straight-fit-indigo-jeans', size: '32', quantity: 1 },
    ],
  });
  assert.equal(status, 200);
  assert.equal(data.summary.subtotal, 1098 + 1649);
  assert.equal(data.summary.shipping, 0);
  assert.equal(data.summary.total, 1098 + 1649);
  assert.equal(data.summary.item_count, 3);
  assert.equal(data.summary.free_shipping_threshold, STORE.free_shipping_threshold);
});

check('POST /api/checkout merges duplicate lines and enforces the demo quantity limit', async () => {
  const merged = await postJson('/api/checkout', {
    items: [
      { slug: 'everyday-oxford-shirt', size: 'm', quantity: 1 },
      { slug: 'everyday-oxford-shirt', size: 'M', quantity: 2 },
    ],
  });
  assert.equal(merged.status, 200);
  assert.equal(merged.data.summary.items.length, 1);
  assert.equal(merged.data.summary.items[0].quantity, 3);
  assert.equal(merged.data.summary.subtotal, 1249 * 3);

  const tooMany = await postJson('/api/checkout', {
    items: [
      { slug: 'everyday-oxford-shirt', size: 'M', quantity: 6 },
      { slug: 'everyday-oxford-shirt', size: 'M', quantity: 5 },
    ],
  });
  assert.equal(tooMany.status, 400);
  assert.match(tooMany.data.error, /cannot exceed 10/);
});

check('demo admin panel requires login and records pretend order totals', async () => {
  const unauth = await get('/api/admin/orders');
  assert.equal(unauth.status, 401);
  assert.equal(unauth.headers.get('cache-control'), 'no-store');
  assert.deepEqual(unauth.data, { error: 'Admin login required.' });

  if (!IS_LOCAL) return; // Deployment password is private; local runs cover sign-in.

  const noPassword = await postJson('/api/admin/login', {});
  assert.equal(noPassword.status, 401);
  assert.deepEqual(noPassword.data, { error: 'Incorrect password.' });

  const badLogin = await postJson('/api/admin/login', { password: 'definitely-wrong-password' });
  assert.equal(badLogin.status, 401);
  assert.equal(badLogin.headers.get('set-cookie'), null);

  const login = await postJson('/api/admin/login', { password: TEST_ADMIN_PASSWORD });
  assert.equal(login.status, 200);
  assert.deepEqual(login.data, { ok: true, demo: true });
  const setCookie = login.headers.get('set-cookie') || '';
  assert.match(setCookie, /^sriram_admin_session=[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+;/);
  assert.match(setCookie, /HttpOnly/);
  assert.match(setCookie, /SameSite=Strict/);
  assert.match(setCookie, /Path=\//);
  assert.match(setCookie, /Max-Age=28800/);
  assert.ok(!setCookie.includes(TEST_ADMIN_PASSWORD), 'cookie must not contain the admin password');
  const cookie = setCookie.split(';')[0];

  const tampered = await get('/api/admin/orders', { headers: { Cookie: `${cookie}tampered` } });
  assert.equal(tampered.status, 401, 'a tampered admin session cookie must be rejected');

  const before = await get('/api/admin/orders', { headers: { Cookie: cookie } });
  assert.equal(before.status, 200);
  assert.equal(before.data.ok, true);
  assert.equal(before.data.demo, true);
  assert.ok(Array.isArray(before.data.orders));
  assert.equal(before.data.stats.order_count, before.data.orders.length);
  const baselineCount = before.data.stats.order_count;
  const baselineRevenue = before.data.stats.pretend_revenue;
  const baselineItems = before.data.stats.items_sold;

  const placed = await postJson('/api/checkout', {
    items: [{ slug: 'classic-denim-jacket', size: 'L', quantity: 1 }],
  });
  assert.equal(placed.status, 200);
  assert.equal(placed.data.summary.subtotal, 2249);
  assert.equal(placed.data.summary.shipping, 0);
  assert.equal(placed.data.summary.total, 2249);

  const after = await get('/api/admin/orders', { headers: { Cookie: cookie } });
  assert.equal(after.status, 200);
  assert.equal(after.data.stats.order_count, baselineCount + 1);
  assert.equal(after.data.stats.pretend_revenue, baselineRevenue + 2249);
  assert.equal(after.data.stats.items_sold, baselineItems + 1);
  assert.equal(after.data.stats.average_order, Math.round((baselineRevenue + 2249) / (baselineCount + 1)));

  const newest = after.data.orders[0];
  assert.equal(newest.order_number, placed.data.order_number);
  assert.equal(newest.total, 2249);
  assert.equal(newest.demo, true);
  assert.ok(!Number.isNaN(Date.parse(newest.created_at)));
  assert.deepEqual(
    Object.keys(newest).sort(),
    ['created_at', 'currency', 'currency_symbol', 'demo', 'item_count', 'items', 'order_number', 'shipping', 'subtotal', 'total']
  );
  assert.equal(newest.items[0].name, 'Classic Denim Jacket');
  assert.equal(newest.items[0].size, 'L');
  assert.equal(newest.items[0].quantity, 1);

  const saved = JSON.parse(fs.readFileSync(TEST_ORDERS_FILE, 'utf8'));
  assert.ok(Array.isArray(saved));
  assert.equal(saved.length, baselineCount + 1);
  assert.equal(saved[0].order_number, placed.data.order_number);
  const rawLatest = JSON.stringify(saved[0]).toLowerCase();
  for (const forbidden of ['email', 'phone', 'address', 'card', 'cvv', 'password', 'upi', 'customer']) {
    assert.ok(!rawLatest.includes(forbidden), `demo order record must not contain "${forbidden}"`);
  }

  const logout = await postJson('/api/admin/logout', {}, { Cookie: cookie });
  assert.equal(logout.status, 200);
  assert.match(logout.headers.get('set-cookie') || '', /Max-Age=0/);
  assert.match(logout.headers.get('set-cookie') || '', /HttpOnly/);

  const afterLogout = await get('/api/admin/orders');
  assert.equal(afterLogout.status, 401);
});

check('demo admin configuration stays locked in production until credentials are strong', async () => {
  const { getAdminConfig } = require('../src/admin');
  const missing = getAdminConfig({ NODE_ENV: 'production' });
  assert.equal(missing.configured, false);
  assert.deepEqual(missing.checks, { ADMIN_PASSWORD: 'missing', ADMIN_SESSION_SECRET: 'missing' });

  const shortPassword = getAdminConfig({
    NODE_ENV: 'production',
    ADMIN_PASSWORD: 'short',
    ADMIN_SESSION_SECRET: 'long-enough-session-secret',
  });
  assert.equal(shortPassword.configured, false);
  assert.deepEqual(shortPassword.checks, { ADMIN_PASSWORD: 'too_short', ADMIN_SESSION_SECRET: 'ok' });

  const shortSecret = getAdminConfig({
    NODE_ENV: 'production',
    ADMIN_PASSWORD: 'long-enough-password',
    ADMIN_SESSION_SECRET: 'short',
  });
  assert.equal(shortSecret.configured, false);
  assert.deepEqual(shortSecret.checks, { ADMIN_PASSWORD: 'ok', ADMIN_SESSION_SECRET: 'too_short' });

  const ready = getAdminConfig({
    NODE_ENV: 'production',
    ADMIN_PASSWORD: 'long-enough-password',
    ADMIN_SESSION_SECRET: 'long-enough-session-secret',
  });
  assert.equal(ready.configured, true);
  assert.equal(ready.usingFallback, false);
  assert.deepEqual(ready.checks, { ADMIN_PASSWORD: 'ok', ADMIN_SESSION_SECRET: 'ok' });

  const preview = getAdminConfig({});
  assert.equal(preview.configured, true);
  assert.equal(preview.usingFallback, true);
});

check('admin configuration errors identify the invalid variable without revealing values', async () => {
  if (!IS_LOCAL) return; // Live deployment credentials are private.

  const { getAdminConfig, getAdminDiagnostics, describeAdminConfigIssue } = require('../src/admin');
  const saved = {
    NODE_ENV: process.env.NODE_ENV,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
    ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
  };
  const restore = () => {
    for (const key of Object.keys(saved)) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  };

  try {
    process.env.NODE_ENV = 'production';
    process.env.ADMIN_PASSWORD = 'local-test-password-value';
    process.env.ADMIN_SESSION_SECRET = 'tiny-secret';
    const shortSecret = await get('/api/admin/orders');
    assert.equal(shortSecret.status, 503);
    assert.equal(shortSecret.headers.get('cache-control'), 'no-store');
    assert.equal(shortSecret.data.code, 'ADMIN_PANEL_NOT_CONFIGURED');
    assert.match(shortSecret.data.error, /ADMIN_SESSION_SECRET is shorter than the required 16 characters/i);
    assert.equal(shortSecret.data.admin.configured, false);
    assert.equal(shortSecret.data.admin.checks.ADMIN_PASSWORD, 'ok');
    assert.equal(shortSecret.data.admin.checks.ADMIN_SESSION_SECRET, 'too_short');
    assert.equal(shortSecret.data.admin.requirements.ADMIN_PASSWORD.minLength, 8);
    assert.equal(shortSecret.data.admin.requirements.ADMIN_SESSION_SECRET.minLength, 16);
    const shortSecretBody = JSON.stringify(shortSecret.data);
    assert.ok(!shortSecretBody.includes(process.env.ADMIN_PASSWORD), 'error body must not reveal the password value');
    assert.ok(!shortSecretBody.includes(process.env.ADMIN_SESSION_SECRET), 'error body must not reveal the secret value');

    delete process.env.ADMIN_PASSWORD;
    process.env.ADMIN_SESSION_SECRET = 'local-test-session-secret-0123456789';
    const missingPassword = await postJson('/api/admin/login', { password: 'anything' });
    assert.equal(missingPassword.status, 503);
    assert.equal(missingPassword.data.code, 'ADMIN_PANEL_NOT_CONFIGURED');
    assert.match(missingPassword.data.error, /ADMIN_PASSWORD is not visible to this deployment/i);
    assert.equal(missingPassword.data.admin.checks.ADMIN_PASSWORD, 'missing');
    assert.equal(missingPassword.data.admin.checks.ADMIN_SESSION_SECRET, 'ok');
    assert.ok(!JSON.stringify(missingPassword.data).includes(process.env.ADMIN_SESSION_SECRET));

    const productionConfig = getAdminConfig({
      NODE_ENV: 'production',
      ADMIN_PASSWORD: 'short',
      ADMIN_SESSION_SECRET: 'also-short',
    });
    const message = describeAdminConfigIssue(productionConfig);
    assert.match(message, /ADMIN_PASSWORD is shorter than the required 8 characters/i);
    assert.match(message, /ADMIN_SESSION_SECRET is shorter than the required 16 characters/i);
    const diagnostics = JSON.stringify(getAdminDiagnostics(productionConfig));
    assert.ok(!diagnostics.includes('also-short'), 'diagnostics must not include credential values');
    assert.ok(diagnostics.includes('too_short'));
  } finally {
    restore();
  }
});

check('POST /api/checkout rejects invalid or incomplete carts', async () => {
  const cases = [
    ['empty body', {}, /empty/i],
    ['empty items', { items: [] }, /empty/i],
    ['unknown product', { items: [{ slug: 'mystery-hoodie', size: 'M', quantity: 1 }] }, /Unknown product/i],
    ['invalid size', { items: [{ slug: 'relaxed-cargo-denim', size: 'S', quantity: 1 }] }, /not available/i],
    ['zero quantity', { items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 0 }] }, /Quantity/i],
    ['fractional quantity', { items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 1.5 }] }, /Quantity/i],
    ['over-limit quantity', { items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 11 }] }, /Quantity/i],
    ['array body', [], /empty/i],
  ];
  for (const [label, body, pattern] of cases) {
    const { status, data } = await postJson('/api/checkout', body);
    assert.equal(status, 400, `${label}: expected 400`);
    assert.match(data.error, pattern, `${label}: unexpected error message`);
  }
});

check('POST /api/checkout refuses payment or personal details', async () => {
  const base = { items: [{ slug: 'classic-crew-tee', size: 'M', quantity: 1 }] };
  const sensitiveBodies = [
    { ...base, card_number: '4111111111111111' },
    { ...base, cvv: '123' },
    { ...base, upi_pin: '1234' },
    { ...base, payment_method: 'Card' },
    { ...base, customer_email: 'someone@example.com' },
    { ...base, address: '1 Demo Street' },
  ];
  for (const body of sensitiveBodies) {
    const { status, data, headers } = await postJson('/api/checkout', body);
    assert.equal(status, 400, Object.keys(body).join(','));
    assert.match(data.error, /cart items only/i);
    assert.equal(headers.get('set-cookie'), null);
  }
});

check('POST /api/checkout handles malformed JSON safely', async () => {
  const { status, data } = await postJson('/api/checkout', '{"items": [');
  assert.equal(status, 400);
  assert.match(data.error, /valid JSON/i);
});

check('legacy auth and order endpoints are not available', async () => {
  const endpoints = [
    ['POST', '/api/auth/login'],
    ['POST', '/api/auth/register'],
    ['GET', '/api/auth/me'],
    ['POST', '/api/orders'],
    ['GET', '/api/orders/my'],
    ['GET', '/api/admin/dashboard'],
  ];
  for (const [method, pathname] of endpoints) {
    const response = await get(pathname, {
      method,
      headers: method === 'POST' ? { 'Content-Type': 'application/json' } : undefined,
      body: method === 'POST' ? '{}' : undefined,
    });
    assert.equal(response.status, 404, `${method} ${pathname} should be gone`);
    assert.deepEqual(response.data, { error: 'API route not found' });
  }
});

check('storefront and admin runtimes make no external network calls', async () => {
  const js = fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'app.js'), 'utf8');
  assert.ok(js.includes('/api/catalog'));
  assert.ok(js.includes('/api/checkout'));
  const externalUrls = js.match(/https?:\/\/[^\s"'`<>]+/gi) || [];
  const unexpected = externalUrls.filter((url) => !SOCIAL_LINKS.some((link) => link.href === url));
  assert.deepEqual(unexpected, [], `app.js should only contain the three social profile URLs, found: ${unexpected.join(', ')}`);
  const css = fs.readFileSync(path.join(PUBLIC_DIR, 'css', 'styles.css'), 'utf8');
  assert.ok(css.includes('.demo-banner'));
  assert.ok(!/@import\s+url\(\s*['"]?https?:/i.test(css), 'styles.css should not import remote styles');

  const adminJs = fs.readFileSync(path.join(PUBLIC_DIR, 'admin', 'admin.js'), 'utf8');
  assert.ok(adminJs.includes('/api/admin/login') && adminJs.includes('/api/admin/orders') && adminJs.includes('/api/admin/logout'));
  assert.ok(!/https?:\/\//i.test(adminJs), 'admin.js should not reference external URLs');
  const adminCss = fs.readFileSync(path.join(PUBLIC_DIR, 'admin', 'admin.css'), 'utf8');
  assert.ok(adminCss.includes('.admin-shell') && adminCss.includes('.login-view'));
  assert.ok(!/@import\s+url\(\s*['"]?https?:/i.test(adminCss), 'admin.css should not import remote styles');
  assert.ok(!/url\(\s*['"]?https?:/i.test(adminCss), 'admin.css should not load remote assets');
});

check('footer social icon links are exact and open in a new tab', async () => {
  const js = fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(PUBLIC_DIR, 'css', 'styles.css'), 'utf8');
  const externalHrefs = [...js.matchAll(/href:\s*'(https?:\/\/[^']+)'/g)].map((match) => match[1]);
  assert.deepEqual(externalHrefs, SOCIAL_LINKS.map((link) => link.href));
  for (const link of SOCIAL_LINKS) {
    assert.ok(js.includes(`label: '${link.label}'`), `missing ${link.label} link label`);
  }
  assert.ok(js.includes('socialLinksMarkup()'), 'footer should render the social links helper');
  assert.ok(js.includes('class="social-links"') && js.includes('class="social-link"'));
  assert.ok(js.includes('target="_blank"'));
  assert.ok(js.includes('rel="noopener noreferrer"'));
  assert.ok(js.includes('(opens in a new tab)'));
  const iconCount = (
    js.match(/viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"/g) || []
  ).length;
  assert.equal(iconCount, 3, 'expected one icon for each social link');
  assert.ok(css.includes('.footer-socials') && css.includes('.social-link'));
  assert.match(css, /@media\s*\(max-width:\s*940px\)\s*\{[\s\S]*?\.footer-bottom\s*\{[^}]*flex-direction:\s*column/);
});

check('footer shows the contact email and drops the framework credit', async () => {
  const js = fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(PUBLIC_DIR, 'css', 'styles.css'), 'utf8');
  assert.ok(js.includes(`CONTACT_EMAIL = '${CONTACT_EMAIL}'`));
  assert.ok(js.includes('contactEmailMarkup()'));
  assert.ok(js.includes('class="footer-email"'));
  assert.ok(js.includes('href="mailto:${escapeHtml(CONTACT_EMAIL)}"'));
  assert.ok(js.includes('<span>${escapeHtml(CONTACT_EMAIL)}</span>'));
  assert.ok(js.includes('aria-label="Email Sriram Hub at ${escapeHtml(CONTACT_EMAIL)}"'));
  assert.ok(css.includes('.footer-contact') && css.includes('.footer-email'));
  assert.ok(!js.includes('footer-built'));
  assert.ok(!/Built with Node\.js\s*\+\s*Express/i.test(js));
  assert.ok(!/No data collected/i.test(js));
});

/* ---------------------------------- Runner ---------------------------------- */

async function main() {
  const externalBase = (process.env.BASE_URL || '').replace(/\/+$/, '');
  if (externalBase) {
    baseUrl = externalBase;
  } else {
    await new Promise((resolve) => {
      localServer = app.listen(0, '127.0.0.1', resolve);
    });
    const { port } = localServer.address();
    baseUrl = `http://127.0.0.1:${port}`;
  }

  console.log(`Sriram Hub smoke test → ${baseUrl}`);
  let passed = 0;
  const failures = [];

  for (const { name, fn } of checks) {
    try {
      await fn();
      passed += 1;
      console.log(`  ok   ${name}`);
    } catch (error) {
      failures.push({ name, error });
      console.log(`  FAIL ${name}\n       ${error.message}`);
    }
  }

  if (localServer) {
    if (typeof localServer.closeAllConnections === 'function') localServer.closeAllConnections();
    await new Promise((resolve) => localServer.close(resolve));
  }
  cleanupTestOrders();

  console.log(`\n${passed} passed, ${failures.length} failed`);
  if (failures.length > 0) process.exitCode = 1;
}

function cleanupTestOrders() {
  try {
    fs.rmSync(TEST_ORDERS_FILE, { force: true });
  } catch {
    /* ignore temp cleanup issues */
  }
}

main().catch((error) => {
  console.error('Smoke test crashed:', error);
  if (localServer) {
    try {
      localServer.close();
    } catch {
      /* ignore */
    }
  }
  cleanupTestOrders();
  process.exitCode = 1;
});
