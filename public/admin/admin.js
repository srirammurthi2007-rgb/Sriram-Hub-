/* Sriram Hub — separate demo admin panel runtime */
(function () {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const loginView = $('#login-view');
  const appShell = $('#admin-app');
  const loginForm = $('#login-form');
  const passwordInput = $('#admin-password');
  const togglePasswordBtn = $('#toggle-password');
  const loginSubmit = $('#login-submit');
  const loginError = $('#login-error');
  const loginNotice = $('#login-notice');
  const logoutBtn = $('#logout-btn');
  const refreshBtn = $('#refresh-btn');
  const syncStatus = $('#sync-status');
  const statOrders = $('#stat-orders');
  const statRevenue = $('#stat-revenue');
  const statItems = $('#stat-items');
  const statAvg = $('#stat-avg');
  const savedNote = $('#saved-note');
  const ordersContent = $('#orders-content');
  const ordersCountPill = $('#orders-count-pill');
  const catalogueGrid = $('#catalogue-grid');
  const catalogueCountPill = $('#catalogue-count-pill');
  const toast = $('#admin-toast');

  const state = {
    orders: [],
    stats: null,
    products: [],
    loading: false,
  };
  let toastTimer = null;
  let sessionSequence = 0;
  let activeChecks = 0;

  /* --------------------------------- helpers --------------------------------- */

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => {
      switch (character) {
        case '&':
          return '&amp;';
        case '<':
          return '&lt;';
        case '>':
          return '&gt;';
        case '"':
          return '&quot;';
        default:
          return '&#39;';
      }
    });
  }

  function formatINR(value) {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return 'Unknown time';
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function formatClock(date) {
    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  function setSyncStatus(kind, text) {
    if (!syncStatus) return;
    syncStatus.classList.remove('is-loading', 'is-error');
    if (kind === 'loading') syncStatus.classList.add('is-loading');
    if (kind === 'error') syncStatus.classList.add('is-error');
    syncStatus.textContent = text;
  }

  function showFormError(message) {
    if (loginError) {
      loginError.textContent = message || '';
      loginError.hidden = !message;
    }
    if (message && loginNotice) {
      loginNotice.textContent = '';
      loginNotice.hidden = true;
    }
  }

  function showFormNotice(message) {
    if (loginNotice) {
      loginNotice.textContent = message || '';
      loginNotice.hidden = !message;
    }
    if (message && loginError) {
      loginError.textContent = '';
      loginError.hidden = true;
    }
  }

  function setPasswordVisible(visible) {
    if (!passwordInput || !togglePasswordBtn) return;
    passwordInput.type = visible ? 'text' : 'password';
    togglePasswordBtn.textContent = visible ? 'Hide' : 'Show';
    togglePasswordBtn.setAttribute('aria-pressed', String(visible));
    togglePasswordBtn.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
  }

  function setActiveSection(sectionId) {
    $$('[data-section-link]').forEach((link) => {
      const active = link.dataset.sectionLink === sectionId;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  async function apiFetch(url, options = {}) {
    try {
      const response = await fetch(url, {
        credentials: 'same-origin',
        ...options,
        headers: {
          Accept: 'application/json',
          ...(options.headers || {}),
        },
      });
      const text = await response.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = null;
      }
      return { ok: response.ok, status: response.status, data };
    } catch {
      return {
        ok: false,
        status: 0,
        data: { error: 'Could not connect to the demo server. Please try again.' },
      };
    }
  }

  /* ------------------------------- view switching ---------------------------- */

  function showLogin(message = '', isNotice = false) {
    if (loginView) loginView.hidden = false;
    if (appShell) appShell.hidden = true;
    showFormError(isNotice ? '' : message);
    showFormNotice(isNotice ? message : '');
    setSyncStatus('loading', 'Checking session…');
    window.scrollTo(0, 0);
    if (message && passwordInput) passwordInput.focus();
  }

  function showDashboard() {
    if (loginView) loginView.hidden = true;
    if (appShell) appShell.hidden = false;
    showFormError('');
    showFormNotice('');
    window.scrollTo(0, 0);
  }

  /* --------------------------------- rendering ------------------------------- */

  function emptyOrdersMarkup() {
    return `<div class="empty-orders">
      <span class="empty-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/><path d="M9 13h6"/></svg>
      </span>
      <h3>No demo orders yet</h3>
      <p>Place a pretend order in the storefront checkout and it will appear here with its items and total. No customer details are collected.</p>
      <a class="primary-link" href="/shop.html">Open storefront shop</a>
    </div>`;
  }

  function orderRowMarkup(order) {
    const items = Array.isArray(order.items) ? order.items : [];
    const itemsMarkup = items
      .map(
        (item) => `<li><span class="item-qty">${escapeHtml(Number(item.quantity) || 0)}×</span> ${escapeHtml(item.name || item.slug || 'Demo item')} <span class="item-size">(${escapeHtml(item.size || '—')})</span></li>`
      )
      .join('');
    const shipping = Number(order.shipping) || 0;
    const total = Number(order.total) || 0;
    const subtotal = Number(order.subtotal) || 0;
    const dateTime = escapeHtml(order.created_at || '');
    return `<tr>
      <td data-label="Demo order">
        <div class="order-head">
          <strong class="order-number">${escapeHtml(order.order_number || 'DEMO-ORDER')}</strong>
          <span class="order-badge">Demo</span>
        </div>
        <ul class="order-items">${itemsMarkup || '<li>Demo items unavailable</li>'}</ul>
      </td>
      <td data-label="Placed">
        <time class="order-date" datetime="${dateTime}">${escapeHtml(formatDate(order.created_at))}</time>
      </td>
      <td data-label="Items">${escapeHtml(Number(order.item_count) || 0)}</td>
      <td data-label="Pretend total" class="num">
        <strong class="order-total">${escapeHtml(formatINR(total))}</strong>
        <span class="order-breakdown">Items ${escapeHtml(formatINR(subtotal))} · Delivery ${shipping === 0 ? 'Free' : escapeHtml(formatINR(shipping))}</span>
      </td>
    </tr>`;
  }

  function renderOrders() {
    const orders = state.orders;
    if (ordersCountPill) {
      ordersCountPill.textContent = `${orders.length} ${orders.length === 1 ? 'demo order' : 'demo orders'}`;
    }
    if (!ordersContent) return;
    if (orders.length === 0) {
      ordersContent.classList.remove('panel--table');
      ordersContent.innerHTML = emptyOrdersMarkup();
      return;
    }
    ordersContent.classList.add('panel--table');
    ordersContent.innerHTML = `<div class="table-wrap">
      <table class="orders-table">
        <caption class="sr-only">Saved demo orders, newest first</caption>
        <thead>
          <tr>
            <th scope="col">Demo order</th>
            <th scope="col">Placed</th>
            <th scope="col">Items</th>
            <th scope="col" class="num">Pretend total</th>
          </tr>
        </thead>
        <tbody>${orders.map(orderRowMarkup).join('')}</tbody>
      </table>
    </div>`;
  }

  function catalogueCardMarkup(product) {
    const sizes = Array.isArray(product.sizes) ? product.sizes.join(', ') : '';
    const image = product.image || '';
    const featured = product.featured ? '<span class="feat-tag">Featured</span>' : '';
    return `<article class="catalogue-card">
      <div class="cat-media">
        <img src="${escapeHtml(image)}" alt="${escapeHtml(product.name || 'Demo product')} placeholder illustration" width="300" height="375" loading="lazy" decoding="async">
      </div>
      <div class="cat-body">
        <div class="cat-top">
          <span class="cat-tag">${escapeHtml(product.category_name || product.category || 'Demo')}</span>
          ${featured}
        </div>
        <h3>${escapeHtml(product.name || 'Demo product')}</h3>
        <p class="cat-price">${escapeHtml(formatINR(product.price))}<s>${escapeHtml(formatINR(product.mrp))}</s></p>
        <p class="cat-meta">${escapeHtml(product.colour || 'Fictional colour')} · Sizes ${escapeHtml(sizes)}</p>
      </div>
    </article>`;
  }

  function renderCatalogue() {
    if (catalogueCountPill) {
      catalogueCountPill.textContent = `${state.products.length} ${state.products.length === 1 ? 'product' : 'products'}`;
    }
    if (!catalogueGrid) return;
    catalogueGrid.innerHTML = state.products.map(catalogueCardMarkup).join('');
  }

  function renderStats() {
    const stats = state.stats || {};
    if (statOrders) statOrders.textContent = String(Number(stats.order_count) || 0);
    if (statRevenue) statRevenue.textContent = formatINR(stats.pretend_revenue);
    if (statItems) statItems.textContent = String(Number(stats.items_sold) || 0);
    if (statAvg) statAvg.textContent = formatINR(stats.average_order);
    if (savedNote) {
      const max = Number(stats.max_saved_orders) || 200;
      savedNote.textContent = `Keeping the newest ${max} demo orders on this server`;
    }
  }

  function renderAll() {
    renderStats();
    renderOrders();
    renderCatalogue();
  }

  /* ---------------------------------- data ----------------------------------- */

  function applyData(data) {
    state.orders = Array.isArray(data.orders) ? data.orders : [];
    state.stats = data.stats || {};
    state.products = Array.isArray(data.products) ? data.products : [];
  }

  async function fetchAdminData() {
    const [ordersResult, catalogResult] = await Promise.all([
      apiFetch('/api/admin/orders'),
      apiFetch('/api/catalog'),
    ]);

    if (ordersResult.status === 401) return { unauthorized: true };
    if (!ordersResult.ok || !ordersResult.data || !ordersResult.data.ok) {
      return { error: (ordersResult.data && ordersResult.data.error) || 'Could not load demo orders.' };
    }
    if (!catalogResult.ok || !catalogResult.data) {
      return { error: (catalogResult.data && catalogResult.data.error) || 'Could not load the catalogue.' };
    }

    return {
      orders: ordersResult.data.orders || [],
      stats: ordersResult.data.stats || {},
      products: catalogResult.data.products || [],
    };
  }

  async function checkSession(mode = 'refresh') {
    const requestId = ++sessionSequence;
    activeChecks += 1;
    state.loading = true;
    if (refreshBtn) refreshBtn.disabled = true;
    if (mode !== 'initial') {
      setSyncStatus('loading', mode === 'login' ? 'Signing in…' : 'Refreshing…');
    }

    let result;
    try {
      result = await fetchAdminData();
    } finally {
      activeChecks = Math.max(0, activeChecks - 1);
      state.loading = activeChecks > 0;
      if (refreshBtn) refreshBtn.disabled = state.loading;
    }

    if (requestId !== sessionSequence) return false;

    if (result.unauthorized) {
      if (mode === 'login') {
        showLogin('Signed in, but the session cookie was not accepted. Check that cookies are enabled and try again.');
      } else if (mode === 'refresh') {
        showLogin('Your admin session has expired. Please sign in again.');
      } else {
        showLogin('');
      }
      return false;
    }

    if (result.error) {
      if (mode === 'refresh') {
        setSyncStatus('error', 'Refresh failed');
        showToast(result.error);
      } else {
        showLogin(result.error);
      }
      return false;
    }

    applyData(result);
    renderAll();
    showDashboard();
    setSyncStatus('ok', `Updated ${formatClock(new Date())}`);
    const hashSection = window.location.hash.replace('#', '');
    setActiveSection(['overview', 'demo-orders', 'catalogue'].includes(hashSection) ? hashSection : 'overview');
    return true;
  }

  /* ---------------------------------- events --------------------------------- */

  function bindEvents() {
    if (loginForm) {
      loginForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        showFormError('');
        const password = passwordInput ? passwordInput.value : '';
        if (!password) {
          showFormError('Enter the admin password.');
          if (passwordInput) passwordInput.focus();
          return;
        }

        if (loginSubmit) {
          loginSubmit.disabled = true;
          loginSubmit.textContent = 'Signing in…';
        }
        if (togglePasswordBtn) togglePasswordBtn.disabled = true;

        const result = await apiFetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        });

        if (loginSubmit) {
          loginSubmit.disabled = false;
          loginSubmit.textContent = 'Sign in to demo admin';
        }
        if (togglePasswordBtn) togglePasswordBtn.disabled = false;

        if (result.ok && result.data && result.data.ok) {
          if (passwordInput) passwordInput.value = '';
          setPasswordVisible(false);
          const loaded = await checkSession('login');
          if (loaded) showToast('Signed in to the demo admin panel.');
          else if (passwordInput) passwordInput.focus();
        } else {
          showFormError((result.data && result.data.error) || 'Could not sign in. Please try again.');
          if (passwordInput) {
            passwordInput.focus();
            passwordInput.select();
          }
        }
      });
    }

    if (togglePasswordBtn) {
      togglePasswordBtn.addEventListener('click', () => {
        const show = passwordInput && passwordInput.type === 'password';
        setPasswordVisible(Boolean(show));
        if (passwordInput) passwordInput.focus();
      });
    }

    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        checkSession('refresh');
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', async () => {
        const originalLabel = logoutBtn.textContent;
        logoutBtn.disabled = true;
        logoutBtn.textContent = 'Signing out…';
        const result = await apiFetch('/api/admin/logout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: '{}',
        });
        logoutBtn.disabled = false;
        logoutBtn.textContent = originalLabel;

        state.orders = [];
        state.stats = null;
        state.products = [];
        sessionSequence += 1;
        if (loginForm) loginForm.reset();
        setPasswordVisible(false);
        const signedOut = Boolean(result.ok);
        showLogin(
          signedOut
            ? 'You have been signed out of the demo admin panel.'
            : 'Signed out on this page, but the server could not be reached to clear the cookie.',
          signedOut
        );
        showToast('Signed out of demo admin.');
      });
    }

    $$('[data-section-link]').forEach((link) => {
      link.addEventListener('click', () => {
        setActiveSection(link.dataset.sectionLink || 'overview');
      });
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && appShell && !appShell.hidden && !state.loading) {
        checkSession('refresh');
      }
    });
  }

  bindEvents();
  checkSession('initial');
})();
