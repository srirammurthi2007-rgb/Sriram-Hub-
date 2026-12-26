'use strict';

/**
 * Sriram Hub — local demo order log for the separate demo admin panel.
 *
 * Stores only pretend order summaries (order number, items, quantities and
 * fictional amounts) in a local JSON file. No customer, contact, address or
 * payment details are ever accepted or written. The file is gitignored.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
// Vercel's deployment filesystem is read-only; /tmp is writable but ephemeral.
const DEFAULT_ORDERS_FILE = process.env.VERCEL
  ? path.join(os.tmpdir(), 'sriram-hub-demo-orders.json')
  : path.join(ROOT, 'storage', 'demo-orders.json');
const MAX_SAVED_ORDERS = 200;

function getOrdersFile() {
  const configured = typeof process.env.DEMO_ORDERS_FILE === 'string' ? process.env.DEMO_ORDERS_FILE.trim() : '';
  return configured ? path.resolve(configured) : DEFAULT_ORDERS_FILE;
}

function isStoredOrder(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      typeof value.order_number === 'string' &&
      Array.isArray(value.items) &&
      Number.isFinite(value.total) &&
      Number.isFinite(value.subtotal)
  );
}

function readDemoOrders() {
  const file = getOrdersFile();
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isStoredOrder).slice(0, MAX_SAVED_ORDERS);
  } catch (error) {
    if (error && error.code === 'ENOENT') return [];
    console.warn(`[demo-orders] Could not read ${path.basename(file)}: ${error.message}`);
    return [];
  }
}

function writeDemoOrders(orders) {
  const file = getOrdersFile();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tempFile = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tempFile, `${JSON.stringify(orders, null, 2)}\n`, 'utf8');
  fs.renameSync(tempFile, file);
}

function recordDemoOrder(order) {
  if (!isStoredOrder(order)) throw new Error('Cannot save an invalid demo order');
  const record = {
    order_number: order.order_number,
    created_at: typeof order.created_at === 'string' ? order.created_at : new Date().toISOString(),
    demo: true,
    items: order.items.map((item) => ({
      slug: item.slug,
      name: item.name,
      category: item.category,
      category_name: item.category_name,
      colour: item.colour,
      size: item.size,
      quantity: item.quantity,
      unit_price: item.unit_price,
      line_total: item.line_total,
      image: item.image,
    })),
    item_count: order.item_count,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    currency: order.currency,
    currency_symbol: order.currency_symbol,
  };
  const orders = [record, ...readDemoOrders()].slice(0, MAX_SAVED_ORDERS);
  writeDemoOrders(orders);
  return record;
}

function summarizeDemoOrders(orders) {
  const list = Array.isArray(orders) ? orders : [];
  const orderCount = list.length;
  const revenue = list.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
  const itemsSold = list.reduce((sum, order) => sum + (Number(order.item_count) || 0), 0);
  return {
    order_count: orderCount,
    pretend_revenue: revenue,
    items_sold: itemsSold,
    average_order: orderCount ? Math.round(revenue / orderCount) : 0,
    max_saved_orders: MAX_SAVED_ORDERS,
  };
}

module.exports = {
  DEFAULT_ORDERS_FILE,
  MAX_SAVED_ORDERS,
  getOrdersFile,
  readDemoOrders,
  recordDemoOrder,
  summarizeDemoOrders,
};
