#!/usr/bin/env node
'use strict';

/**
 * Sriram Hub — build verification.
 *
 * No bundler is needed for this demo, so `npm run build` runs a fast, explicit
 * verification pass instead: catalogue data, local assets, page links, JS
 * syntax, CSS sanity and a final content scan for leftover legacy material.
 *
 * Optional: BUILD_QUIET=1 node scripts/build.js (errors and summary only)
 */

const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const QUIET = process.env.BUILD_QUIET === '1';

const errors = [];
let passed = 0;

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function check(name, fn) {
  try {
    fn();
    passed += 1;
    if (!QUIET) console.log(`  ok   ${name}`);
  } catch (error) {
    errors.push(`${name}: ${error.message}`);
    if (!QUIET) console.log(`  FAIL ${name}\n       ${error.message}`);
  }
}

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

function exists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}

function walk(dir, filter, output = []) {
  if (!fs.existsSync(dir)) return output;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, filter, output);
    else if (!filter || filter(full)) output.push(full);
  }
  return output;
}

/* ------------------------------- 1. Catalogue ------------------------------- */

const { STORE, CATEGORIES, PRODUCTS } = require('../src/catalog');
const pkg = JSON.parse(read('package.json'));

const expectedCategories = [
  ['shirts', 'Shirts'],
  ['t-shirts', 'T-Shirts'],
  ['jeans', 'Jeans'],
  ['jackets', 'Jackets'],
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/srirammurthi0424' },
  { label: 'Discord', href: 'https://discord.com/channels/1585600795511095492/1585600796668727398' },
  { label: 'YouTube', href: 'https://www.youtube.com/@cartoonnetwork-tamil' },
];
const CONTACT_EMAIL = 'srirammurthi2007@gmail.com';

check('package metadata', () => {
  assert(pkg.name === 'sriram-hub', `package name should be "sriram-hub", got "${pkg.name}"`);
  assert(pkg.scripts && pkg.scripts.build, 'package.json must define a build script');
  assert(pkg.scripts && pkg.scripts.test, 'package.json must define a test script');
  assert(pkg.scripts && pkg.scripts.start, 'package.json must define a start script');
  const deps = Object.keys(pkg.dependencies || {});
  assert(deps.length === 1 && deps[0] === 'express', `expected express as the only runtime dependency, got: ${deps.join(', ')}`);
});

check('store identity and demo notice', () => {
  assert(STORE.name === 'Sriram Hub', `store name should be "Sriram Hub", got "${STORE.name}"`);
  assert(typeof STORE.demo_notice === 'string' && STORE.demo_notice.length > 30, 'demo_notice is missing');
  assert(/demo store/i.test(STORE.demo_notice), 'demo_notice should call Sriram Hub a demo store');
  assert(/example purposes only/i.test(STORE.demo_notice), 'demo_notice should say "for example purposes only"');
  assert(STORE.currency === 'INR' && STORE.currency_symbol === '₹', 'currency metadata is missing');
  assert(Number(STORE.free_shipping_threshold) > 0 && Number(STORE.delivery_fee) > 0, 'delivery settings are invalid');
});

check('four menswear categories', () => {
  assert(CATEGORIES.length === 4, `expected 4 categories, got ${CATEGORIES.length}`);
  expectedCategories.forEach(([slug, name], index) => {
    const category = CATEGORIES[index];
    assert(category && category.slug === slug, `category ${index + 1} should be ${slug}`);
    assert(category.name === name, `category ${slug} should be named ${name}`);
    assert(typeof category.blurb === 'string' && category.blurb.length >= 20, `category ${slug} needs a blurb`);
  });
});

check('catalogue contains 2–3 fake products per category', () => {
  const total = PRODUCTS.length;
  assert(total >= 8 && total <= 12, `expected 8–12 demo products, got ${total}`);
  for (const [slug] of expectedCategories) {
    const count = PRODUCTS.filter((product) => product.category === slug).length;
    assert(count >= 2 && count <= 3, `category ${slug} should have 2–3 products, got ${count}`);
  }
});

check('every product is complete and fictional', () => {
  const ids = new Set();
  const slugs = new Set();
  const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

  for (const product of PRODUCTS) {
    const label = product && product.slug ? product.slug : '(missing slug)';
    assert(Number.isInteger(product.id) && product.id > 0, `${label}: id must be a positive integer`);
    assert(!ids.has(product.id), `${label}: duplicate id ${product.id}`);
    ids.add(product.id);

    assert(typeof product.slug === 'string' && slugPattern.test(product.slug), `${label}: invalid slug`);
    assert(!slugs.has(product.slug), `${label}: duplicate slug`);
    slugs.add(product.slug);

    assert(typeof product.name === 'string' && product.name.length >= 4, `${label}: name is too short`);
    assert(expectedCategories.some(([slug]) => slug === product.category), `${label}: unknown category "${product.category}"`);
    assert(Number.isFinite(product.price) && product.price > 0, `${label}: price must be a positive number`);
    assert(Number.isFinite(product.mrp) && product.mrp > product.price, `${label}: mrp should be a pretend original price above price`);
    assert(typeof product.description === 'string' && product.description.length >= 40, `${label}: description is too short`);
    assert(typeof product.colour === 'string' && product.colour.length >= 2, `${label}: colour is missing`);
    assert(Array.isArray(product.sizes) && product.sizes.length >= 3, `${label}: needs at least three sizes`);
    assert(new Set(product.sizes).size === product.sizes.length, `${label}: duplicate sizes`);
    assert(product.sizes.every((size) => typeof size === 'string' && size.length >= 1 && size.length <= 4), `${label}: invalid size value`);
    assert(typeof product.material === 'string' && product.material.length >= 4, `${label}: material is missing`);
    assert(typeof product.fit === 'string' && product.fit.length >= 3, `${label}: fit is missing`);
    assert(typeof product.care === 'string' && product.care.length >= 6, `${label}: care note is missing`);
    assert(typeof product.featured === 'boolean', `${label}: featured flag must be boolean`);
    assert(product.image === `/images/products/${product.slug}.svg`, `${label}: image should be /images/products/${product.slug}.svg`);
  }
});

/* --------------------------------- 2. Assets -------------------------------- */

check('local placeholder illustrations exist', () => {
  assert(exists('public/images/logo.svg'), 'public/images/logo.svg is missing');
  const productFiles = fs.readdirSync(path.join(PUBLIC, 'images', 'products'));
  for (const product of PRODUCTS) {
    const filename = `${product.slug}.svg`;
    assert(productFiles.includes(filename), `missing illustration ${filename}`);
    const content = fs.readFileSync(path.join(PUBLIC, 'images', 'products', filename), 'utf8');
    assert(content.includes('<svg') && content.includes('viewBox="0 0 600 750"'), `${filename} is not a 600x750 SVG`);
    assert(content.length > 500, `${filename} looks empty`);
  }
  const disallowed = productFiles.filter((name) => !name.endsWith('.svg'));
  assert(disallowed.length === 0, `unexpected non-SVG files in product images: ${disallowed.join(', ')}`);
});

/* ---------------------------------- 3. Pages --------------------------------- */

const REQUIRED_PAGES = [
  'index.html',
  'shop.html',
  'product.html',
  'cart.html',
  'checkout.html',
  'order-success.html',
  '404.html',
];

const pageLinks = new Map();

check('required pages exist and include shared chrome', () => {
  for (const page of REQUIRED_PAGES) {
    const file = path.join(PUBLIC, page);
    assert(fs.existsSync(file), `missing page public/${page}`);
    const html = fs.readFileSync(file, 'utf8');
    assert(/^<!doctype html>/i.test(html.trimStart()), `${page}: missing doctype`);
    assert(/<title>[^<]*Sriram Hub[^<]*<\/title>/i.test(html), `${page}: title must mention Sriram Hub`);
    assert(/<meta name="viewport"/i.test(html), `${page}: missing viewport meta`);
    assert(/class="demo-banner"/i.test(html) && /example purposes only/i.test(html), `${page}: missing demo banner text`);
    assert(/id="site-header"/.test(html) && /id="site-footer"/.test(html), `${page}: missing header/footer mount points`);
    assert(/href="\/css\/styles\.css"/.test(html), `${page}: missing stylesheet link`);
    assert(/<script src="\/js\/app\.js" defer><\/script>/.test(html), `${page}: missing deferred app.js script`);
    assert(/class="skip-link"/.test(html), `${page}: missing skip link`);
    assert(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), `${page}: inline scripts are not allowed`);
    assert(!/\son[a-z]+\s*=/i.test(html), `${page}: inline event handlers are not allowed`);
    pageLinks.set(page, html);
  }
});

check('all local page links, actions and assets resolve', () => {
  const attributePattern = /\b(?:href|src|action)="([^"]+)"/g;
  for (const [page, html] of pageLinks.entries()) {
    for (const match of html.matchAll(attributePattern)) {
      const raw = match[1].trim();
      if (!raw || raw.startsWith('#') || raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('data:')) {
        continue;
      }
      assert(raw.startsWith('/'), `${page}: relative URL "${raw}" should start with "/"`);
      const clean = raw.split('#')[0].split('?')[0];
      const target = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
      assert(!target.includes('..'), `${page}: unsafe link "${raw}"`);
      assert(fs.existsSync(path.join(PUBLIC, target)), `${page}: broken local reference "${raw}" (expected public/${target})`);
    }
  }
});

check('stylesheet and runtime script exist', () => {
  const css = read('public/css/styles.css');
  const js = read('public/js/app.js');
  assert(css.length > 4000, 'styles.css looks too small');
  assert(css.includes('.demo-banner') && css.includes('@media (max-width:'), 'styles.css must style the demo banner and responsive layouts');
  assert((css.match(/{/g) || []).length === (css.match(/}/g) || []).length, 'styles.css has unbalanced braces');
  assert(!/@import\s+url\(\s*['"]?https?:/i.test(css), 'styles.css must not import external styles');
  assert(js.includes('Sriram Hub') && js.includes('/api/catalog') && js.includes('/api/checkout'), 'app.js is missing expected storefront wiring');
  const externalUrls = js.match(/https?:\/\/[^\s"'`<>]+/gi) || [];
  const unexpectedUrls = externalUrls.filter((url) => !SOCIAL_LINKS.some((link) => link.href === url));
  assert(unexpectedUrls.length === 0, `app.js references unexpected external URLs: ${unexpectedUrls.join(', ')}`);
});

check('footer note requirement is wired', () => {
  const js = read('public/js/app.js');
  assert(js.includes('footer-demo-note'), 'app.js should render a dedicated footer demo note');
  assert(js.includes('state.store.demo_notice'), 'footer demo note should use the store demo_notice text');
});

check('footer social icon links are exact and open in a new tab', () => {
  const js = read('public/js/app.js');
  const css = read('public/css/styles.css');
  const externalHrefs = [...js.matchAll(/href:\s*'(https?:\/\/[^']+)'/g)].map((match) => match[1]);
  assert(
    JSON.stringify(externalHrefs) === JSON.stringify(SOCIAL_LINKS.map((link) => link.href)),
    'external links should be exactly the existing LinkedIn, Discord and YouTube URLs'
  );
  for (const link of SOCIAL_LINKS) {
    assert(js.includes(`label: '${link.label}'`), `missing ${link.label} label`);
  }
  assert(js.includes('socialLinksMarkup()'), 'footer should render the social links helper');
  assert(js.includes('class="social-links"'), 'footer should contain the social links list');
  assert(js.includes('target="_blank"') && js.includes('rel="noopener noreferrer"'), 'social links must open in a new tab safely');
  assert(js.includes('(opens in a new tab)'), 'social links should mention that they open in a new tab');
  assert(js.includes('class="social-link"'), 'social links should be icon links');
  const iconCount = (
    js.match(/viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"/g) || []
  ).length;
  assert(iconCount === 3, `expected 3 social icons, found ${iconCount}`);
  assert(css.includes('.footer-socials') && css.includes('.social-links') && css.includes('.social-link'), 'styles.css should style the footer social icons');
  const responsive = /@media\s*\(max-width:\s*940px\)\s*\{[\s\S]*?\.footer-bottom\s*\{[^}]*flex-direction:\s*column/i.test(css);
  assert(responsive, 'footer social row should stack neatly on narrow screens');
});

check('footer shows the contact email and drops the framework credit', () => {
  const js = read('public/js/app.js');
  const css = read('public/css/styles.css');
  assert(js.includes(`CONTACT_EMAIL = '${CONTACT_EMAIL}'`), 'app.js should define the contact email');
  assert(js.includes('contactEmailMarkup()'), 'footer should render the contact email helper');
  assert(js.includes('class="footer-email"'), 'contact email should be a styled link');
  assert(js.includes('href="mailto:${escapeHtml(CONTACT_EMAIL)}"'), 'contact email link should use mailto');
  assert(js.includes('<span>${escapeHtml(CONTACT_EMAIL)}</span>'), 'contact email address should be visible text');
  assert(js.includes('aria-label="Email Sriram Hub at ${escapeHtml(CONTACT_EMAIL)}"'), 'contact email needs an accessible label');
  assert(css.includes('.footer-contact') && css.includes('.footer-email'), 'styles.css should style the contact email');
  assert(!js.includes('footer-built'), 'footer framework credit should be removed');
  assert(!/Built with Node\.js\s*\+\s*Express/i.test(js), 'footer should not mention Built with Node.js + Express');
  assert(js.includes('href="/admin"'), 'storefront footer should link to the separate admin panel');
});

check('separate admin panel page and assets exist', () => {
  const html = read('public/admin/index.html');
  assert(/^<!doctype html>/i.test(html.trimStart()), 'admin page: missing doctype');
  assert(/<title>[^<]*Admin[^<]*Sriram Hub[^<]*<\/title>/i.test(html), 'admin page: title must mention Admin and Sriram Hub');
  assert(/<meta name="viewport"/i.test(html), 'admin page: missing viewport meta');
  assert(/<meta name="robots" content="noindex, nofollow"/i.test(html), 'admin page: must be noindex');
  assert(/href="\/admin\/admin\.css"/.test(html), 'admin page: missing admin stylesheet');
  assert(/<script src="\/admin\/admin\.js" defer><\/script>/.test(html), 'admin page: missing deferred admin script');
  assert(!/<script(?![^>]*\bsrc=)[^>]*>/i.test(html), 'admin page: inline scripts are not allowed');
  assert(!/\son[a-z]+\s*=/i.test(html), 'admin page: inline event handlers are not allowed');
  assert(html.includes('id="login-form"') && html.includes('id="admin-app"'), 'admin page: login and dashboard views must exist');
  assert(html.includes('id="stat-revenue"') && html.includes('id="orders-content"'), 'admin page: summary and orders areas must exist');

  const attributePattern = /\b(?:href|src)="([^"]+)"/g;
  for (const match of html.matchAll(attributePattern)) {
    const raw = match[1].trim();
    if (!raw || raw.startsWith('#') || /^(?:https?:|mailto:|tel:|data:)/i.test(raw)) continue;
    assert(raw.startsWith('/'), `admin page: relative URL "${raw}" should start with "/"`);
    const clean = raw.split('#')[0].split('?')[0];
    let target = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
    if (target === 'admin' || target === 'admin/') target = 'admin/index.html';
    assert(!target.includes('..'), `admin page: unsafe link "${raw}"`);
    assert(exists(path.join('public', target)), `admin page: broken local reference "${raw}"`);
  }

  const adminCss = read('public/admin/admin.css');
  assert(adminCss.length > 4000, 'public/admin/admin.css looks too small');
  assert((adminCss.match(/{/g) || []).length === (adminCss.match(/}/g) || []).length, 'public/admin/admin.css has unbalanced braces');
  assert(!/@import\s+url\(\s*['"]?https?:/i.test(adminCss) && !/url\(\s*['"]?https?:/i.test(adminCss), 'admin CSS must not load remote assets');
  assert(adminCss.includes('.login-view') && adminCss.includes('.admin-shell') && adminCss.includes('@media (max-width: 720px)'), 'admin CSS should cover login, dashboard and mobile layouts');

  const adminJs = read('public/admin/admin.js');
  assert(adminJs.includes('/api/admin/login') && adminJs.includes('/api/admin/logout') && adminJs.includes('/api/admin/orders'), 'admin.js is missing admin API wiring');
  assert(!/https?:\/\//i.test(adminJs), 'admin.js must not call external URLs');
  assert(exists('src/admin.js') && exists('src/demo-orders.js'), 'admin auth and demo order modules are missing');
  assert(/^storage\/$/m.test(read('.gitignore')), 'storage/ directory should be gitignored');
});

check('demo admin API, auth and order recording are wired', () => {
  const server = read('server.js');
  assert(server.includes("app.post('/api/admin/login'"), 'missing admin login route');
  assert(server.includes("app.post('/api/admin/logout'"), 'missing admin logout route');
  assert(server.includes("app.get('/api/admin/orders', requireAdmin"), 'admin orders route must require login');
  assert(server.includes("app.get(['/admin', '/admin/', '/admin/index.html']"), 'missing separate /admin page route');
  assert(server.includes('recordDemoOrder({'), 'checkout should record the pretend order summary for the admin panel');
  const auth = read('src/admin.js');
  assert(auth.includes('HttpOnly') && auth.includes('SameSite=Strict'), 'admin cookie must be HttpOnly and SameSite=Strict');
  assert(auth.includes("env.ADMIN_PASSWORD") && auth.includes('env.ADMIN_SESSION_SECRET'), 'admin auth should read credentials from environment variables');
  assert(auth.includes('createHmac') && auth.includes('timingSafeEqual'), 'admin auth should use signed sessions and timing-safe comparisons');
  assert(auth.includes("env.NODE_ENV === 'production'"), 'admin auth should distinguish production from local preview');
  assert(auth.includes('describeAdminConfigIssue') && auth.includes('getAdminDiagnostics'), 'admin auth should describe configuration problems without exposing values');
  assert(server.includes('function sendAdminNotConfigured') && server.includes('admin: getAdminDiagnostics(config)'), 'admin 503 responses should include non-secret configuration diagnostics');
  const envExample = read('.env.example');
  assert(/^ADMIN_PASSWORD=\s*$/m.test(envExample) && /^ADMIN_SESSION_SECRET=\s*$/m.test(envExample), '.env.example must leave admin values blank so known placeholders are never copied into production');
  assert(envExample.includes('at least 8 characters') && envExample.includes('at least 16 characters'), '.env.example should document the admin minimum lengths');
});

/* ------------------------------ 4. Server & syntax --------------------------- */

const JS_FILES = [
  'server.js',
  'src/catalog.js',
  'src/admin.js',
  'src/demo-orders.js',
  'scripts/build.js',
  'tests/api-smoke.js',
  'public/js/app.js',
  'public/admin/admin.js',
  'api/index.js',
];

check('JavaScript syntax', () => {
  for (const file of JS_FILES) {
    assert(exists(file), `missing JS file ${file}`);
    try {
      execFileSync(process.execPath, ['--check', path.join(ROOT, file)], { stdio: 'pipe' });
    } catch (error) {
      const detail = String(error.stderr || error.message).split(/\r?\n/).slice(0, 4).join(' ');
      throw new Error(`${file} failed syntax check: ${detail}`);
    }
  }
});

/* ------------------------------- 5. Content scan ----------------------------- */

const forbidden = [
  { label: 'old store name', pattern: /\bSriram Store\b|sriram-store|sriram_store|Grab\s*&\s*Go|Gran\s*&\s*Go|grab-and-go|gran_and_go/gi },
  { label: 'legacy product codes', pattern: /\bGG-(?:CL|GR|Page)\b/gi },
  { label: 'food or grocery references', pattern: /\bgrocer(?:y|ies)\b|\bpantry\b|\bvegetables?\b|\batta\b|\bghee\b|\bAmul\b|\bAashirvaad\b|\bBritannia\b|\bCadbury\b|\bHaldiram\b|\bBisleri\b|\bSaffola\b|\bPatanjali\b|\bNestle\b|\bParle\b|\bKurkure\b|\bMaggi\b|\bDettol\b|\bColgate\b|\bHarpic\b|\bBingo\b/gi },
  { label: 'real brand or sportswear names', pattern: /\b(?:Nike|Adidas|Puma|Reebok|Levi'?s|Zara|Uniqlo|Gucci|Prada|H&M|Under Armour|New Balance|Skechers)\b/gi },
  { label: 'legacy real-payment flows', pattern: /payment_methods?|upi_enabled|card_enabled|cod_enabled|\b(?:razorpay|stripe|paypal)\b|Cash on Delivery|\bCOD\b/g },
  { label: 'legacy storefront auth or order routes', pattern: /\/api\/auth|\/api\/orders|\/api\/wishlist|\/api\/addresses|admin-login|\bJWT\b|bcrypt|localStorage\.(?!getItem|setItem)/gi },
  { label: 'old personal contact details', pattern: /srirammurthi|99949\s*63651|cartoonnetwork/gi },
];

check('no legacy brand, grocery, real-product or real-shopper content remains', () => {
  const scanFiles = [
    'server.js',
    'src/catalog.js',
    'src/admin.js',
    'src/demo-orders.js',
    'README.md',
    '.env.example',
    'package.json',
    'vercel.json',
    'api/index.js',
    ...walk(path.join(PUBLIC), (file) => /\.(?:html|css|js|svg)$/i.test(file)),
  ];

  for (const file of scanFiles) {
    if (!fs.existsSync(file)) continue;
    const relative = path.relative(ROOT, file).replace(/\\/g, '/');
    let text = fs.readFileSync(file, 'utf8');
    // The exact social profile URLs and requested contact email are allowed in
    // the footer; ignore only those values so their handles do not trip the
    // unrelated contact-details rule.
    for (const link of SOCIAL_LINKS) text = text.split(link.href).join('');
    text = text.split(CONTACT_EMAIL).join('');
    for (const rule of forbidden) {
      rule.pattern.lastIndex = 0;
      const match = rule.pattern.exec(text);
      if (match) {
        const lineNumber = text.slice(0, match.index).split(/\r?\n/).length;
        throw new Error(`${relative}:${lineNumber} contains ${rule.label}: "${match[0]}"`);
      }
    }
  }
});

check('legacy private, auth and grocery files are gone', () => {
  const gone = [
    'private',
    'public/admin-login.html',
    'public/login.html',
    'public/register.html',
    'public/orders.html',
    'public/profile.html',
    'public/wishlist.html',
    'public/contact.html',
    'public/unauthorized.html',
    'public/css/admin.css',
    'public/css/pages.css',
    'src/routes',
    'src/db',
    'data/image-credits.json',
    'data/image-fetch.log',
  ];
  const leftover = gone.filter((relativePath) => fs.existsSync(path.join(ROOT, relativePath)));
  assert(leftover.length === 0, `legacy paths still present: ${leftover.join(', ')}`);
});

/* ---------------------------------- Summary --------------------------------- */

if (errors.length > 0) {
  console.error(`\nBuild failed — ${errors.length} check(s) failed, ${passed} passed.`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `\nSriram Hub build passed — ${passed} checks. ${CATEGORIES.length} categories, ${PRODUCTS.length} fake products, ${REQUIRED_PAGES.length} storefront pages + separate admin panel, 0 warnings.`
);
