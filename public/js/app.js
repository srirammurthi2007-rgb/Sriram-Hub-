/* Sriram Hub — demo storefront runtime (catalogue, cart, rendering, fake checkout) */
(function () {
  'use strict';

  const CART_KEY = 'sriram_hub_cart_v1';
  const ORDER_KEY = 'sriram_hub_demo_order_v1';
  const DEFAULT_MAX_QTY = 10;
  const CONTACT_EMAIL = 'srirammurthi2007@gmail.com';

  /* Outbound social profiles shown as icon links in the footer of every page. */
  const SOCIAL_LINKS = [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/srirammurthi0424',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    },
    {
      label: 'Discord',
      href: 'https://discord.com/channels/1585600795511095492/1585600796668727398',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@cartoonnetwork-tamil',
      icon: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    },
  ];

  const FALLBACK_STORE = {
    name: 'Sriram Hub',
    description: "A lighthearted men's wear demo store.",
    demo_notice: 'Sriram Hub is a demo store for example purposes only. No real products, orders, payments or customer data.',
    currency: 'INR',
    currency_symbol: '₹',
    free_shipping_threshold: 1999,
    delivery_fee: 79,
    max_qty_per_item: DEFAULT_MAX_QTY,
  };

  const page = document.body.dataset.page || '';
  const state = {
    store: FALLBACK_STORE,
    categories: [],
    products: [],
    catalogPromise: null,
  };
  let memoryCart = [];
  let toastTimer = null;

  /* ------------------------------ DOM helpers ------------------------------ */

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const ESCAPE_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch]);

  const maxQty = () => Number(state.store.max_qty_per_item) || DEFAULT_MAX_QTY;

  function money(amount) {
    const value = Number(amount) || 0;
    try {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: state.store.currency || 'INR',
        maximumFractionDigits: 0,
      }).format(value);
    } catch {
      return `${state.store.currency_symbol || '₹'}${value.toLocaleString('en-IN')}`;
    }
  }

  function getCategory(slug) {
    return state.categories.find((category) => category.slug === slug) || null;
  }

  function categoryName(product) {
    return getCategory(product.category)?.name || product.category_name || product.category;
  }

  function sizeRange(sizes) {
    if (!Array.isArray(sizes) || sizes.length === 0) return '';
    if (sizes.length <= 2) return sizes.join(', ');
    return `${sizes[0]}–${sizes[sizes.length - 1]}`;
  }

  function productHref(product) {
    return `/product.html?slug=${encodeURIComponent(product.slug)}`;
  }

  function toast(message) {
    let el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2800);
  }

  /* ---------------------------------- API ---------------------------------- */

  async function getCatalog() {
    if (!state.catalogPromise) {
      state.catalogPromise = fetch('/api/catalog', { headers: { Accept: 'application/json' } })
        .then(async (response) => {
          const data = await response.json().catch(() => null);
          if (!response.ok || !data) throw new Error('Could not load the demo catalogue.');
          return data;
        })
        .then((data) => {
          state.store = { ...FALLBACK_STORE, ...(data.store || {}) };
          state.categories = Array.isArray(data.categories) ? data.categories : [];
          state.products = Array.isArray(data.products) ? data.products : [];
          return data;
        })
        .catch((error) => {
          state.catalogPromise = null;
          throw error;
        });
    }
    return state.catalogPromise;
  }

  /* ---------------------------------- Cart --------------------------------- */

  function normalizeCartLine(line) {
    if (!line || typeof line !== 'object') return null;
    const slug = typeof line.slug === 'string' ? line.slug : '';
    const size = typeof line.size === 'string' ? line.size : '';
    const qty = Number(line.qty);
    if (!slug || !size || !Number.isInteger(qty) || qty < 1) return null;
    return { slug, size, qty: Math.min(maxQty(), qty) };
  }

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return memoryCart.map((line) => ({ ...line }));
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const lines = parsed.map(normalizeCartLine).filter(Boolean);
      memoryCart = lines.map((line) => ({ ...line }));
      return lines;
    } catch {
      return memoryCart.map((line) => ({ ...line }));
    }
  }

  function writeCart(cart) {
    const lines = (Array.isArray(cart) ? cart : []).map(normalizeCartLine).filter(Boolean);
    memoryCart = lines.map((line) => ({ ...line }));
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {
      /* Private mode or storage disabled: the in-memory cart still works for this page. */
    }
    updateCartBadge();
  }

  function addToCart(slug, size, qty) {
    const limit = maxQty();
    const cart = readCart();
    const existing = cart.find((line) => line.slug === slug && line.size === size);
    const nextQty = (existing ? existing.qty : 0) + qty;
    if (nextQty > limit) {
      return { ok: false, limit, current: existing ? existing.qty : 0 };
    }
    if (existing) existing.qty = nextQty;
    else cart.push({ slug, size, qty: nextQty });
    writeCart(cart);
    return { ok: true, quantity: nextQty };
  }

  function resolveCart() {
    const bySlug = new Map(state.products.map((product) => [product.slug, product]));
    const items = [];
    for (const line of readCart()) {
      const product = bySlug.get(line.slug);
      if (!product || !product.sizes.includes(line.size)) continue;
      const qty = Math.min(maxQty(), Math.max(1, line.qty));
      items.push({ product, size: line.size, qty, lineTotal: product.price * qty });
    }
    return items;
  }

  function totalsFor(items) {
    const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
    const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
    const threshold = Number(state.store.free_shipping_threshold) || 0;
    const fee = Number(state.store.delivery_fee) || 0;
    const shipping = items.length === 0 ? 0 : subtotal >= threshold ? 0 : fee;
    return { subtotal, itemCount, shipping, total: subtotal + shipping, threshold, fee };
  }

  function cartItemCount() {
    return readCart().reduce((sum, line) => sum + line.qty, 0);
  }

  function updateCartBadge() {
    const count = cartItemCount();
    const badge = $('#cart-badge');
    if (badge) {
      badge.textContent = String(count);
      badge.dataset.count = String(count);
    }
    const link = $('.cart-link');
    if (link) {
      link.setAttribute('aria-label', count === 0 ? 'Your bag, empty' : `Your bag, ${count} item${count === 1 ? '' : 's'}`);
    }
  }

  /* --------------------------------- Chrome -------------------------------- */

  function brandMarkup() {
    return `<a class="brand" href="/" aria-label="Sriram Hub home">
      <img src="/images/logo.svg" alt="" width="40" height="40">
      <span class="brand-name">Sriram <em>Hub</em></span>
    </a>`;
  }

  function socialLinksMarkup() {
    return SOCIAL_LINKS.map(
      (item) => `<li>
        <a class="social-link" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(item.label)} (opens in a new tab)" title="${escapeHtml(item.label)}">
          ${item.icon}
        </a>
      </li>`
    ).join('');
  }

  function contactEmailMarkup() {
    return `<a class="footer-email" href="mailto:${escapeHtml(CONTACT_EMAIL)}" aria-label="Email Sriram Hub at ${escapeHtml(CONTACT_EMAIL)}" title="Email Sriram Hub">
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
      <span>${escapeHtml(CONTACT_EMAIL)}</span>
    </a>`;
  }

  function renderChrome() {
    const header = $('#site-header');
    const footer = $('#site-footer');
    const onShop = page === 'shop';
    const currentCategory = onShop ? (new URLSearchParams(location.search).get('category') || '').toLowerCase() : '';

    if (header) {
      const navItems = [
        { label: 'Home', href: '/', key: 'home' },
        { label: 'Shop all', href: '/shop.html', key: 'shop', all: true },
        ...state.categories.map((category) => ({
          label: category.name,
          href: `/shop.html?category=${encodeURIComponent(category.slug)}`,
          key: `category-${category.slug}`,
          category: category.slug,
        })),
      ];

      const links = navItems
        .map((item) => {
          let active = false;
          if (item.key === 'home') active = page === 'home';
          if (onShop && item.all) active = !currentCategory;
          if (onShop && item.category) active = currentCategory === item.category;
          const attrs = [
            item.key === 'shop' ? 'data-nav="shop"' : '',
            item.category ? `data-category="${escapeHtml(item.category)}"` : '',
            active ? 'class="is-active" aria-current="page"' : '',
          ]
            .filter(Boolean)
            .join(' ');
          return `<li><a href="${item.href}" ${attrs}>${escapeHtml(item.label)}</a></li>`;
        })
        .join('');

      header.innerHTML = `<div class="container header-inner">
        ${brandMarkup()}
        <nav class="primary-nav" id="primary-nav" aria-label="Primary">
          <ul>${links}</ul>
        </nav>
        <div class="header-actions">
          <form class="header-search" action="/shop.html" method="get" role="search">
            <label class="sr-only" for="header-search-input">Search products</label>
            <input id="header-search-input" name="search" type="search" placeholder="Search…" maxlength="80" autocomplete="off">
            <button type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
          </form>
          <a class="cart-link" href="/cart.html" aria-label="Your bag, empty">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
            <span class="cart-link-label">Bag</span>
            <span class="cart-badge" id="cart-badge" data-count="0" aria-hidden="true">0</span>
          </a>
          <button class="nav-toggle" id="nav-toggle" type="button" aria-controls="primary-nav" aria-expanded="false" aria-label="Open menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>`;
      bindNavigation();
    }

    if (footer) {
      const year = new Date().getFullYear();
      const categoryLinks = state.categories
        .map((category) => `<li><a href="/shop.html?category=${encodeURIComponent(category.slug)}">${escapeHtml(category.name)}</a></li>`)
        .join('');
      footer.innerHTML = `<div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            ${brandMarkup()}
            <p>${escapeHtml(state.store.description)}</p>
          </div>
          <div class="footer-col">
            <h3>Shop</h3>
            <ul>${categoryLinks}<li><a href="/shop.html">Shop all</a></li></ul>
          </div>
          <div class="footer-col">
            <h3>Demo</h3>
            <ul>
              <li><a href="/cart.html">Your bag</a></li>
              <li><a href="/checkout.html">Demo checkout</a></li>
              <li><a href="/#how-title">How it works</a></li>
              <li><a href="/admin">Admin panel</a></li>
            </ul>
          </div>
        </div>
        <p class="footer-demo-note">${escapeHtml(state.store.demo_notice)}</p>
        <div class="footer-bottom">
          <span class="footer-copy">© ${year} Sriram Hub. A fictional demo store.</span>
          <div class="footer-contact">
            ${contactEmailMarkup()}
            <div class="footer-socials">
              <span class="footer-social-label" id="footer-social-label">Follow</span>
              <ul class="social-links" aria-labelledby="footer-social-label">
                ${socialLinksMarkup()}
              </ul>
            </div>
          </div>
        </div>
      </div>`;
    }

    updateCartBadge();
  }

  function bindNavigation() {
    const header = $('#site-header');
    const toggle = $('#nav-toggle');
    const nav = $('#primary-nav');
    if (!header || !toggle || !nav) return;

    const setOpen = (open) => {
      header.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    toggle.addEventListener('click', () => setOpen(!header.classList.contains('nav-open')));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
    header.addEventListener('click', (event) => {
      if (!header.classList.contains('nav-open')) return;
      if (!event.target.closest('.primary-nav') && !event.target.closest('#nav-toggle')) setOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1040 && header.classList.contains('nav-open')) setOpen(false);
    });
  }

  function markShopNav(categorySlug) {
    const shopAll = $('.primary-nav a[data-nav="shop"]');
    if (shopAll) {
      shopAll.classList.toggle('is-active', !categorySlug);
      if (!categorySlug) shopAll.setAttribute('aria-current', 'page');
      else shopAll.removeAttribute('aria-current');
    }
    $$('.primary-nav a[data-category]').forEach((link) => {
      const active = Boolean(categorySlug) && link.dataset.category === categorySlug;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  /* ------------------------------ Product cards ----------------------------- */

  function productCard(product) {
    const href = productHref(product);
    const discount = product.discount_percent > 0 ? `<span class="badge-sale">${product.discount_percent}% off</span>` : '';
    return `<article class="product-card">
      <a class="product-media" href="${href}" aria-label="${escapeHtml(product.name)}">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} in ${escapeHtml(product.colour)} — illustration" width="600" height="750" loading="lazy">
        ${discount}
      </a>
      <div class="product-info">
        <p class="product-cat">${escapeHtml(categoryName(product))}</p>
        <h3 class="product-name"><a href="${href}">${escapeHtml(product.name)}</a></h3>
        <p class="product-meta">${escapeHtml(product.colour)} · Sizes ${escapeHtml(sizeRange(product.sizes))}</p>
        <p class="price-row">
          <span class="price">${money(product.price)}</span>
          <span class="mrp">${money(product.mrp)}</span>
        </p>
      </div>
    </article>`;
  }

  function showFatalError(message) {
    const main = $('#main-content');
    if (!main) return;
    const wrap = document.createElement('div');
    wrap.className = 'container';
    wrap.innerHTML = `<div class="empty-state" style="margin-top:24px">
      <p class="eyebrow">Demo hiccup</p>
      <h2>Could not load the shop</h2>
      <p>${escapeHtml(message || 'Please check that the demo server is running and try again.')}</p>
      <div class="empty-actions"><a class="btn btn-primary" href="/">Reload the demo</a></div>
    </div>`;
    main.prepend(wrap);
  }

  /* ---------------------------------- Home --------------------------------- */

  function initHome() {
    const featured = state.products.filter((product) => product.featured).slice(0, 8);
    const featuredGrid = $('#featured-grid');
    if (featuredGrid) {
      featuredGrid.innerHTML = featured.length
        ? featured.map(productCard).join('')
        : '<p class="loading-card">No featured products yet — check back after the build script runs.</p>';
    }

    const categoryGrid = $('#category-grid');
    if (categoryGrid) {
      categoryGrid.innerHTML = state.categories
        .map((category) => {
          const items = state.products.filter((product) => product.category === category.slug);
          const cover = (items.find((product) => product.featured) || items[0])?.image || '/images/logo.svg';
          return `<a class="category-card" href="/shop.html?category=${encodeURIComponent(category.slug)}">
            <div class="category-media">
              <img src="${escapeHtml(cover)}" alt="${escapeHtml(category.name)} illustration" width="600" height="750" loading="lazy">
              <span class="category-count">${items.length} products</span>
            </div>
            <div class="category-body">
              <h3>${escapeHtml(category.name)}</h3>
              <p>${escapeHtml(category.blurb)}</p>
              <span class="category-link">Shop ${escapeHtml(category.name.toLowerCase())} <span aria-hidden="true">→</span></span>
            </div>
          </a>`;
        })
        .join('');
    }
  }

  /* ---------------------------------- Shop --------------------------------- */

  const SORT_OPTIONS = ['featured', 'price_asc', 'price_desc', 'name'];

  function initShop() {
    const searchForm = $('#search-form');
    const searchInput = $('#search-input');
    const sortSelect = $('#sort-select');
    const categoryWrap = $('#category-filter');
    const grid = $('#product-grid');
    const empty = $('#shop-empty');
    const emptyClear = $('#empty-clear');
    const clearBtn = $('#clear-filters');
    const countEl = $('#results-count');
    const titleEl = $('#shop-title');
    const subtitleEl = $('#shop-subtitle');

    const filters = { category: '', search: '', sort: 'featured' };

    function readFiltersFromUrl() {
      const params = new URLSearchParams(location.search);
      const category = (params.get('category') || '').toLowerCase();
      const search = (params.get('search') || '').trim().slice(0, 80);
      const sort = (params.get('sort') || 'featured').toLowerCase();
      return {
        category: getCategory(category) ? category : '',
        search,
        sort: SORT_OPTIONS.includes(sort) ? sort : 'featured',
      };
    }

    function buildUrl() {
      const params = new URLSearchParams();
      if (filters.category) params.set('category', filters.category);
      if (filters.search) params.set('search', filters.search);
      if (filters.sort !== 'featured') params.set('sort', filters.sort);
      const query = params.toString();
      return `${location.pathname}${query ? `?${query}` : ''}`;
    }

    function filteredProducts() {
      let list = state.products.map((product) => ({ ...product }));

      if (filters.category) {
        list = list.filter((product) => product.category === filters.category);
      }
      if (filters.search) {
        const needle = filters.search.toLowerCase();
        list = list.filter((product) =>
          [product.name, product.description, product.colour, categoryName(product), product.material]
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
      list.sort(sorters[filters.sort]);
      return list;
    }

    function makeCategoryButtons() {
      const allButton = `<button type="button" class="category-btn" data-category="" aria-pressed="false">
        <span>All menswear</span><span class="category-count">${state.products.length}</span>
      </button>`;
      const categoryButtons = state.categories
        .map((category) => {
          const count = state.products.filter((product) => product.category === category.slug).length;
          return `<button type="button" class="category-btn" data-category="${escapeHtml(category.slug)}" aria-pressed="false">
            <span>${escapeHtml(category.name)}</span><span class="category-count">${count}</span>
          </button>`;
        })
        .join('');
      categoryWrap.innerHTML = allButton + categoryButtons;
    }

    function syncControls() {
      if (document.activeElement !== searchInput && searchInput.value !== filters.search) {
        searchInput.value = filters.search;
      }
      sortSelect.value = filters.sort;
      $$('.category-btn', categoryWrap).forEach((button) => {
        const active = (button.dataset.category || '') === filters.category;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      clearBtn.hidden = !(filters.category || filters.search || filters.sort !== 'featured');
    }

    function updateHeading(resultCount) {
      const category = getCategory(filters.category);
      const defaultSubtitle = 'Twelve fictional favourites across shirts, t-shirts, jeans and jackets.';
      if (filters.search) {
        titleEl.textContent = `Results for “${filters.search}”`;
        document.title = `Search: ${filters.search} — Sriram Hub`;
      } else if (category) {
        titleEl.textContent = category.name;
        document.title = `${category.name} — Sriram Hub`;
      } else {
        titleEl.textContent = 'Shop all menswear';
        document.title = "Shop Men's Wear — Sriram Hub";
      }

      if (filters.search) {
        subtitleEl.textContent = `Searching the demo rack for “${filters.search}”${category ? ` in ${category.name}` : ''}.`;
      } else if (category) {
        subtitleEl.textContent = category.blurb;
      } else {
        subtitleEl.textContent = defaultSubtitle;
      }

      countEl.textContent = `Showing ${resultCount} of ${state.products.length} pretend products`;
    }

    function render(historyMode = null) {
      const products = filteredProducts();
      updateHeading(products.length);

      grid.innerHTML = products.map(productCard).join('');
      grid.hidden = products.length === 0;
      empty.hidden = products.length !== 0;
      syncControls();
      markShopNav(filters.category);

      if (historyMode === 'push' || historyMode === 'replace') {
        const nextUrl = buildUrl();
        const currentUrl = `${location.pathname}${location.search}`;
        if (nextUrl !== currentUrl) {
          if (historyMode === 'push') history.pushState({}, '', nextUrl);
          else history.replaceState({}, '', nextUrl);
        }
      }
    }

    function resetFilters() {
      filters.category = '';
      filters.search = '';
      filters.sort = 'featured';
      render('push');
    }

    Object.assign(filters, readFiltersFromUrl());
    makeCategoryButtons();
    syncControls();
    render();

    categoryWrap.addEventListener('click', (event) => {
      const button = event.target.closest('.category-btn');
      if (!button) return;
      filters.category = button.dataset.category || '';
      render('push');
    });

    sortSelect.addEventListener('change', () => {
      filters.sort = SORT_OPTIONS.includes(sortSelect.value) ? sortSelect.value : 'featured';
      render('push');
    });

    let debounceTimer = null;
    searchInput.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        filters.search = searchInput.value.trim().slice(0, 80);
        render('replace');
      }, 180);
    });

    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearTimeout(debounceTimer);
      filters.search = searchInput.value.trim().slice(0, 80);
      render('push');
    });

    clearBtn.addEventListener('click', resetFilters);
    emptyClear.addEventListener('click', resetFilters);

    window.addEventListener('popstate', () => {
      Object.assign(filters, readFiltersFromUrl());
      render();
    });
  }

  /* --------------------------------- Product -------------------------------- */

  function initProduct() {
    const slug = (new URLSearchParams(location.search).get('slug') || '').trim().toLowerCase();
    const product = state.products.find((item) => item.slug === slug);
    const root = $('#product-root');
    const breadcrumbs = $('#product-breadcrumbs');
    const relatedSection = $('#related-section');
    const relatedGrid = $('#related-grid');

    if (!product) {
      document.title = 'Product Not Found — Sriram Hub';
      breadcrumbs.innerHTML = `<a href="/">Home</a><span aria-hidden="true">/</span><a href="/shop.html">Shop</a><span aria-hidden="true">/</span><span aria-current="page">Not found</span>`;
      root.innerHTML = `<div class="empty-state empty-state--page">
        <p class="eyebrow">404 · Off the rack</p>
        <h2>We couldn't find that product.</h2>
        <p>It may have been a very convincing imaginary friend. Browse the twelve demo products that do exist.</p>
        <div class="empty-actions">
          <a class="btn btn-primary" href="/shop.html">Browse the collection</a>
          <a class="btn btn-ghost" href="/">Back to home</a>
        </div>
      </div>`;
      return;
    }

    const category = getCategory(product.category);
    const catName = categoryName(product);
    const discount = product.discount_percent > 0 ? `<span class="save-badge">Save ${product.discount_percent}%</span>` : '';
    const sizeButtonsHtml = product.sizes
      .map((size) => `<button type="button" class="size-btn" data-size="${escapeHtml(size)}" aria-pressed="false">${escapeHtml(size)}</button>`)
      .join('');

    document.title = `${product.name} — Sriram Hub`;
    markShopNav(product.category);
    breadcrumbs.innerHTML = `<a href="/">Home</a>
      <span aria-hidden="true">/</span>
      <a href="/shop.html">Shop</a>
      <span aria-hidden="true">/</span>
      <a href="/shop.html?category=${encodeURIComponent(product.category)}">${escapeHtml(catName)}</a>
      <span aria-hidden="true">/</span>
      <span aria-current="page">${escapeHtml(product.name)}</span>`;

    root.innerHTML = `<article class="pdp">
      <div class="pdp-media">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} in ${escapeHtml(product.colour)} — generic illustration" width="600" height="750">
      </div>
      <div class="pdp-info">
        <p class="eyebrow">${escapeHtml(catName)} · Demo product</p>
        <h1>${escapeHtml(product.name)}</h1>
        <div class="pdp-price-row">
          <span class="pdp-price">${money(product.price)}</span>
          <span class="pdp-mrp">${money(product.mrp)}</span>
          ${discount}
        </div>
        <p class="pdp-note">Fictional price · no real taxes, shipping or payments</p>
        <p class="pdp-description">${escapeHtml(product.description)}</p>

        <div class="option-group">
          <div class="option-head">
            <span class="option-label" id="size-label">Select size</span>
            <span class="option-value">Colour: ${escapeHtml(product.colour)}</span>
          </div>
          <div class="size-options" role="group" aria-labelledby="size-label">${sizeButtonsHtml}</div>
        </div>

        <div class="buy-row">
          <div class="qty-stepper" role="group" aria-label="Quantity">
            <button type="button" class="qty-btn" id="qty-minus" aria-label="Decrease quantity" disabled>−</button>
            <span class="qty-value" id="qty-value" aria-live="polite">1</span>
            <button type="button" class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="btn btn-primary btn-lg" id="add-to-bag">Add to bag</button>
        </div>

        <ul class="pdp-perks">
          <li>Available sizes: ${escapeHtml(product.sizes.join(', '))}. Pick any — stock is fictional.</li>
          <li>Your bag is saved only in this browser. No account needed.</li>
          <li>Fake checkout means no address, card, UPI or personal details.</li>
        </ul>

        <dl class="specs">
          <div class="spec-row"><dt>Category</dt><dd>${escapeHtml(catName)}</dd></div>
          <div class="spec-row"><dt>Colour</dt><dd>${escapeHtml(product.colour)}</dd></div>
          <div class="spec-row"><dt>Material</dt><dd>${escapeHtml(product.material)}</dd></div>
          <div class="spec-row"><dt>Fit</dt><dd>${escapeHtml(product.fit)}</dd></div>
          <div class="spec-row"><dt>Care</dt><dd>${escapeHtml(product.care)}</dd></div>
          <div class="spec-row"><dt>Sizes</dt><dd>${escapeHtml(product.sizes.join(', '))}</dd></div>
        </dl>
      </div>
    </article>`;

    const sizeButtons = $$('.size-btn', root);
    const qtyMinus = $('#qty-minus', root);
    const qtyPlus = $('#qty-plus', root);
    const qtyValue = $('#qty-value', root);
    const addButton = $('#add-to-bag', root);
    let selectedSize = '';
    let qty = 1;

    function syncQty() {
      qtyValue.textContent = String(qty);
      qtyMinus.disabled = qty <= 1;
      qtyPlus.disabled = qty >= maxQty();
    }

    sizeButtons.forEach((button) => {
      button.addEventListener('click', () => {
        selectedSize = button.dataset.size;
        sizeButtons.forEach((candidate) => {
          candidate.setAttribute('aria-pressed', String(candidate === button));
        });
      });
    });

    qtyMinus.addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      syncQty();
    });

    qtyPlus.addEventListener('click', () => {
      qty = Math.min(maxQty(), qty + 1);
      syncQty();
    });

    addButton.addEventListener('click', () => {
      if (!selectedSize) {
        toast('Pick a size first.');
        sizeButtons[0]?.focus();
        return;
      }
      const result = addToCart(product.slug, selectedSize, qty);
      if (!result.ok) {
        toast(`The demo bag allows up to ${result.limit} of this size — you already have ${result.current}.`);
        return;
      }
      toast(`Added ${qty} × ${product.name} (${selectedSize}) to your bag.`);
    });

    syncQty();

    const related = state.products.filter(
      (item) => item.category === product.category && item.slug !== product.slug
    );
    if (relatedSection && relatedGrid) {
      relatedSection.hidden = related.length === 0;
      relatedGrid.innerHTML = related.map(productCard).join('');
    }
  }

  /* ---------------------------------- Cart --------------------------------- */

  function cartItemMarkup(item) {
    const { product, size, qty, lineTotal } = item;
    const href = productHref(product);
    return `<article class="cart-item" data-slug="${escapeHtml(product.slug)}" data-size="${escapeHtml(size)}">
      <a class="cart-item-media" href="${href}" tabindex="-1" aria-hidden="true">
        <img src="${escapeHtml(product.image)}" alt="" width="600" height="750" loading="lazy">
      </a>
      <div class="cart-item-info">
        <p class="product-cat">${escapeHtml(categoryName(product))}</p>
        <h3><a href="${href}">${escapeHtml(product.name)}</a></h3>
        <p class="cart-item-meta">Size ${escapeHtml(size)} · ${escapeHtml(product.colour)}</p>
        <p class="cart-item-price">${money(product.price)} <span class="mrp">${money(product.mrp)}</span></p>
        <div class="cart-item-controls">
          <div class="qty-stepper qty-stepper--sm" role="group" aria-label="Quantity for ${escapeHtml(product.name)}, size ${escapeHtml(size)}">
            <button type="button" class="qty-btn" data-action="dec" aria-label="Decrease quantity" ${qty <= 1 ? 'disabled' : ''}>−</button>
            <span class="qty-value">${qty}</span>
            <button type="button" class="qty-btn" data-action="inc" aria-label="Increase quantity" ${qty >= maxQty() ? 'disabled' : ''}>+</button>
          </div>
          <button type="button" class="remove-btn" data-action="remove" aria-label="Remove ${escapeHtml(product.name)}, size ${escapeHtml(size)} from bag">Remove</button>
        </div>
      </div>
      <div class="cart-item-total" aria-label="Line total">${money(lineTotal)}</div>
    </article>`;
  }

  function initCart() {
    const root = $('#cart-root');

    function render() {
      const items = resolveCart();
      if (items.length === 0) {
        root.classList.add('is-single');
        root.innerHTML = `<div class="empty-state">
          <p class="eyebrow">Nothing here yet</p>
          <h2>Your bag is feeling light.</h2>
          <p>Add a shirt, a tee, some jeans or a jacket from the demo collection. Everything is pretend, including the total.</p>
          <a class="btn btn-primary" href="/shop.html">Browse the collection</a>
        </div>`;
        return;
      }

      root.classList.remove('is-single');
      const totals = totalsFor(items);
      const remaining = Math.max(0, totals.threshold - totals.subtotal);
      const progress =
        totals.threshold > 0
          ? totals.subtotal >= totals.threshold
            ? 100
            : Math.min(99, Math.floor((totals.subtotal / totals.threshold) * 100))
          : 100;
      const hint =
        remaining > 0
          ? `Add <strong>${money(remaining)}</strong> more for pretend free delivery.`
          : `You've unlocked <strong>pretend free delivery</strong>.`;

      root.innerHTML = `<div class="cart-items" aria-label="Items in your bag">
          ${items.map(cartItemMarkup).join('')}
        </div>
        <aside class="summary-card" aria-label="Order summary">
          <h2>Order summary</h2>
          <div class="summary-list">
            <div class="summary-row"><span>Items (${totals.itemCount})</span><span>${money(totals.subtotal)}</span></div>
            <div class="summary-row"><span>Pretend delivery</span><span>${totals.shipping === 0 ? 'Free' : money(totals.shipping)}</span></div>
            <div class="summary-row summary-row--total"><span>Total</span><span>${money(totals.total)}</span></div>
          </div>
          <div class="shipping-hint">
            ${hint}
            <div class="progress" aria-hidden="true"><span style="width:${progress}%"></span></div>
          </div>
          <div class="summary-actions">
            <a class="btn btn-primary btn-block" href="/checkout.html">Proceed to demo checkout</a>
            <a class="btn btn-ghost btn-block" href="/shop.html">Keep browsing</a>
          </div>
          <p class="summary-note">Your bag is saved only in this browser. Totals are estimates and are recalculated (still pretend) at checkout.</p>
        </aside>`;
    }

    root.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const itemEl = button.closest('.cart-item');
      if (!itemEl) return;

      const slug = itemEl.dataset.slug;
      const size = itemEl.dataset.size;
      const cart = readCart();
      const index = cart.findIndex((line) => line.slug === slug && line.size === size);
      if (index === -1) {
        render();
        return;
      }

      const action = button.dataset.action;
      if (action === 'inc') cart[index].qty = Math.min(maxQty(), cart[index].qty + 1);
      else if (action === 'dec') cart[index].qty = Math.max(1, cart[index].qty - 1);
      else if (action === 'remove') {
        cart.splice(index, 1);
        toast('Removed from your bag.');
      }
      writeCart(cart);
      render();
    });

    render();
  }

  /* -------------------------------- Checkout ------------------------------- */

  function initCheckout() {
    const root = $('#checkout-root');
    let busy = false;

    function checkoutItemMarkup(item) {
      const { product, size, qty, lineTotal } = item;
      return `<div class="checkout-item">
        <img src="${escapeHtml(product.image)}" alt="" width="600" height="750" loading="lazy">
        <div>
          <h3>${escapeHtml(product.name)}</h3>
          <p>Size ${escapeHtml(size)} · ${escapeHtml(product.colour)} · Qty ${qty}</p>
        </div>
        <span class="checkout-item-total">${money(lineTotal)}</span>
      </div>`;
    }

    function render() {
      const items = resolveCart();
      if (items.length === 0) {
        root.classList.add('is-single');
        root.innerHTML = `<div class="empty-state">
          <p class="eyebrow">Your bag is empty</p>
          <h2>Nothing to pretend-buy yet.</h2>
          <p>Add something fictional to your bag and come back — the demo checkout will be ready.</p>
          <a class="btn btn-primary" href="/shop.html">Browse the collection</a>
        </div>`;
        return;
      }

      root.classList.remove('is-single');
      const totals = totalsFor(items);
      root.innerHTML = `<section class="checkout-panel" aria-labelledby="checkout-title">
          <p class="eyebrow">Step 1 of 1</p>
          <h2 id="checkout-title">Nothing to fill in. Nice.</h2>
          <p>This demo checkout has no address form, no account and no payment fields. Press the button and the demo server will recalculate a pretend total from the catalogue.</p>
          <ul class="checkout-points">
            <li><span><strong>No payment details:</strong> card numbers, UPI IDs and passwords have no business here.</span></li>
            <li><span><strong>No customer data:</strong> we do not ask for your name, email, phone or address.</span></li>
            <li><span><strong>No saved order:</strong> the confirmation lives only in this browser tab.</span></li>
          </ul>
          <div class="checkout-items" aria-label="Items in this demo order">
            ${items.map(checkoutItemMarkup).join('')}
          </div>
          <div id="checkout-error" class="checkout-error" role="alert" hidden></div>
        </section>
        <aside class="summary-card" aria-label="Order summary">
          <h2>Order summary</h2>
          <div class="summary-list">
            <div class="summary-row"><span>Items (${totals.itemCount})</span><span>${money(totals.subtotal)}</span></div>
            <div class="summary-row"><span>Pretend delivery</span><span>${totals.shipping === 0 ? 'Free' : money(totals.shipping)}</span></div>
            <div class="summary-row summary-row--total"><span>Pretend total</span><span>${money(totals.total)}</span></div>
          </div>
          <div class="summary-actions">
            <button type="button" class="btn btn-primary btn-lg btn-block" id="place-demo-order">Place demo order</button>
            <a class="btn btn-ghost btn-block" href="/cart.html">Back to bag</a>
          </div>
          <p class="summary-note">No money moves. No order is created. No data is stored.</p>
        </aside>`;

      $('#place-demo-order').addEventListener('click', placeOrder);
    }

    async function placeOrder() {
      if (busy) return;
      const items = resolveCart();
      if (items.length === 0) {
        render();
        return;
      }

      busy = true;
      const button = $('#place-demo-order');
      const errorBox = $('#checkout-error');
      if (errorBox) errorBox.hidden = true;
      if (button) {
        button.disabled = true;
        button.textContent = 'Placing pretend order…';
      }

      try {
        const response = await fetch('/api/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            items: items.map((item) => ({
              slug: item.product.slug,
              size: item.size,
              quantity: item.qty,
            })),
          }),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data || !data.ok) {
          throw new Error((data && data.error) || 'The demo checkout could not be completed.');
        }
        try {
          sessionStorage.setItem(ORDER_KEY, JSON.stringify(data));
        } catch {
          /* If session storage is blocked, the success page simply shows its friendly fallback. */
        }
        writeCart([]);
        location.href = '/order-success.html';
      } catch (error) {
        busy = false;
        if (button) {
          button.disabled = false;
          button.textContent = 'Place demo order';
        }
        if (errorBox) {
          errorBox.textContent = error.message || 'Something went wrong. Please try again.';
          errorBox.hidden = false;
        }
        toast(error.message || 'Demo checkout failed.');
      }
    }

    render();
  }

  /* ------------------------------ Order success ----------------------------- */

  function initSuccess() {
    const root = $('#success-root');
    let order = null;
    try {
      const raw = sessionStorage.getItem(ORDER_KEY);
      order = raw ? JSON.parse(raw) : null;
    } catch {
      order = null;
    }

    if (!order || !order.ok || !order.summary || !Array.isArray(order.summary.items)) {
      document.title = 'No Demo Order Yet — Sriram Hub';
      root.innerHTML = `<div class="empty-state">
        <p class="eyebrow">No demo order yet</p>
        <h2>Nothing to confirm.</h2>
        <p>This page shows a confirmation after you complete the pretend checkout. Your bag, if you have one, is still waiting in this browser.</p>
        <div class="empty-actions">
          <a class="btn btn-primary" href="/cart.html">Open your bag</a>
          <a class="btn btn-ghost" href="/shop.html">Browse the collection</a>
        </div>
      </div>`;
      return;
    }

    const summary = order.summary;
    const orderNumber = order.order_number || 'DEMO-ORDER';
    document.title = `Demo Order ${orderNumber} — Sriram Hub`;

    const itemRows = summary.items
      .map(
        (item) => `<div class="success-item">
          <span>${escapeHtml(item.name)} · Size ${escapeHtml(item.size)} × ${Number(item.quantity) || 0}</span>
          <span>${money(item.line_total)}</span>
        </div>`
      )
      .join('');

    root.innerHTML = `<div class="success-card">
      <div class="success-check" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>
      </div>
      <p class="eyebrow">Pretend order complete</p>
      <h1>Demo order placed!</h1>
      <p>${escapeHtml(order.message || 'Demo order placed! This is a pretend confirmation.')} Nothing was charged, ordered or saved on the server.</p>
      <span class="success-number">${escapeHtml(orderNumber)}</span>
      <div class="success-summary" aria-label="Demo order summary">
        ${itemRows}
        <div class="success-item"><span>Pretend delivery</span><span>${Number(summary.shipping) === 0 ? 'Free' : money(summary.shipping)}</span></div>
        <div class="success-total"><span>Pretend total</span><span>${money(summary.total)}</span></div>
      </div>
      <p>${escapeHtml(order.notice || state.store.demo_notice)}</p>
      <div class="success-actions">
        <a class="btn btn-primary" href="/shop.html">Keep browsing</a>
        <a class="btn btn-ghost" href="/">Back to home</a>
      </div>
    </div>`;
  }

  /* ---------------------------------- Boot --------------------------------- */

  async function boot() {
    try {
      await getCatalog();
    } catch (error) {
      state.store = { ...FALLBACK_STORE };
      renderChrome();
      showFatalError(error.message);
      return;
    }

    renderChrome();

    const initializers = {
      home: initHome,
      shop: initShop,
      product: initProduct,
      cart: initCart,
      checkout: initCheckout,
      success: initSuccess,
    };

    const init = initializers[page];
    if (!init) return;

    try {
      await init();
    } catch (error) {
      console.error(error);
      showFatalError(error && error.message ? error.message : undefined);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
