'use strict';

/**
 * Sriram Hub — demo admin authentication.
 *
 * Stateless password login for the separate /admin panel:
 * - Password comes from ADMIN_PASSWORD (required in production).
 * - Cookie is an HMAC-signed, HttpOnly, SameSite=Strict token (8 hours).
 * - Local development falls back to a clearly labelled demo password.
 * - No accounts, no customer data and no external auth libraries.
 */

const crypto = require('node:crypto');

const ADMIN_COOKIE = 'sriram_admin_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const DEV_PASSWORD = 'sriram-demo-admin';
const DEV_SESSION_SECRET = 'sriram-hub-local-preview-session-secret';
const ADMIN_REQUIREMENTS = Object.freeze({
  ADMIN_PASSWORD: 8,
  ADMIN_SESSION_SECRET: 16,
});

function isProduction(env = process.env) {
  return env.NODE_ENV === 'production';
}

function credentialCheck(value, minLength) {
  if (typeof value !== 'string' || value.length === 0) return 'missing';
  return value.length >= minLength ? 'ok' : 'too_short';
}

function getAdminConfig(env = process.env) {
  const production = isProduction(env);
  const envPassword = typeof env.ADMIN_PASSWORD === 'string' ? env.ADMIN_PASSWORD : '';
  const envSecret = typeof env.ADMIN_SESSION_SECRET === 'string' ? env.ADMIN_SESSION_SECRET : '';
  const password = envPassword || (production ? '' : DEV_PASSWORD);
  const sessionSecret = envSecret || (production ? '' : DEV_SESSION_SECRET);
  const checks = {
    ADMIN_PASSWORD: credentialCheck(envPassword, ADMIN_REQUIREMENTS.ADMIN_PASSWORD),
    ADMIN_SESSION_SECRET: credentialCheck(envSecret, ADMIN_REQUIREMENTS.ADMIN_SESSION_SECRET),
  };
  const strongEnough =
    !production ||
    (password.length >= ADMIN_REQUIREMENTS.ADMIN_PASSWORD &&
      sessionSecret.length >= ADMIN_REQUIREMENTS.ADMIN_SESSION_SECRET);
  return {
    configured: Boolean(password && sessionSecret && strongEnough),
    production,
    password,
    sessionSecret,
    cookieName: ADMIN_COOKIE,
    ttlMs: SESSION_TTL_MS,
    usingFallback: !production && (!envPassword || !envSecret),
    checks,
  };
}

/**
 * Non-secret setup details safe to return in an admin API error.
 * Never include the configured values or their exact lengths.
 */
function getAdminDiagnostics(config = getAdminConfig()) {
  return {
    configured: config.configured,
    production: config.production,
    usingFallback: config.usingFallback,
    checks: {
      ADMIN_PASSWORD: config.checks.ADMIN_PASSWORD,
      ADMIN_SESSION_SECRET: config.checks.ADMIN_SESSION_SECRET,
    },
    requirements: {
      ADMIN_PASSWORD: { minLength: ADMIN_REQUIREMENTS.ADMIN_PASSWORD },
      ADMIN_SESSION_SECRET: { minLength: ADMIN_REQUIREMENTS.ADMIN_SESSION_SECRET },
    },
  };
}

function describeAdminConfigIssue(config = getAdminConfig()) {
  const problems = [];
  for (const name of ['ADMIN_PASSWORD', 'ADMIN_SESSION_SECRET']) {
    const state = config.checks[name];
    const minLength = ADMIN_REQUIREMENTS[name];
    if (state === 'missing') {
      problems.push(`${name} is not visible to this deployment`);
    } else if (state === 'too_short') {
      problems.push(`${name} is shorter than the required ${minLength} characters`);
    }
  }
  const detail = problems.length > 0 ? problems.join('; ') : 'admin configuration is invalid';
  return `Admin panel is not configured on this deployment: ${detail}. Update ADMIN_PASSWORD (8+ characters) and/or ADMIN_SESSION_SECRET (16+ characters) in the hosting project's environment variables for this deployment target, then redeploy.`;
}

function sha256(value) {
  return crypto.createHash('sha256').update(String(value), 'utf8').digest();
}

function verifyAdminPassword(input, env = process.env) {
  const config = getAdminConfig(env);
  if (!config.configured || typeof input !== 'string' || input.length === 0) return false;
  return crypto.timingSafeEqual(sha256(input), sha256(config.password));
}

function signPayload(payload, secret) {
  return crypto.createHmac('sha256', secret).update(payload).digest('base64url');
}

function createAdminSession(env = process.env, now = Date.now()) {
  const config = getAdminConfig(env);
  if (!config.configured) throw new Error('Admin authentication is not configured');
  const payload = Buffer.from(JSON.stringify({ v: 1, exp: now + config.ttlMs }), 'utf8').toString('base64url');
  const token = `${payload}.${signPayload(payload, config.sessionSecret)}`;
  return { token, maxAgeSeconds: Math.floor(config.ttlMs / 1000) };
}

function verifyAdminSession(token, env = process.env, now = Date.now()) {
  const config = getAdminConfig(env);
  if (!config.configured || typeof token !== 'string') return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, signature] = parts;
  if (!payload || !signature) return false;

  const expected = Buffer.from(signPayload(payload, config.sessionSecret), 'utf8');
  const given = Buffer.from(signature, 'utf8');
  if (given.length !== expected.length || !crypto.timingSafeEqual(given, expected)) return false;

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return Boolean(data) && data.v === 1 && Number.isFinite(data.exp) && data.exp > now;
  } catch {
    return false;
  }
}

function parseCookies(header) {
  const cookies = {};
  if (typeof header !== 'string' || !header) return cookies;
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index < 1) continue;
    const name = part.slice(0, index).trim();
    const rawValue = part.slice(index + 1).trim();
    if (!name) continue;
    try {
      cookies[name] = decodeURIComponent(rawValue);
    } catch {
      cookies[name] = rawValue;
    }
  }
  return cookies;
}

function getAdminSession(req, env = process.env) {
  const config = getAdminConfig(env);
  if (!config.configured) return false;
  const cookies = parseCookies(req.headers.cookie || '');
  return verifyAdminSession(cookies[config.cookieName], env);
}

function adminSessionCookie(token, maxAgeSeconds, env = process.env) {
  const config = getAdminConfig(env);
  const secure = config.production ? '; Secure' : '';
  return `${config.cookieName}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAgeSeconds}${secure}`;
}

function clearAdminSessionCookie(env = process.env) {
  const config = getAdminConfig(env);
  const secure = config.production ? '; Secure' : '';
  return `${config.cookieName}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

module.exports = {
  ADMIN_COOKIE,
  SESSION_TTL_MS,
  DEV_PASSWORD,
  ADMIN_REQUIREMENTS,
  getAdminConfig,
  getAdminDiagnostics,
  describeAdminConfigIssue,
  verifyAdminPassword,
  createAdminSession,
  verifyAdminSession,
  parseCookies,
  getAdminSession,
  adminSessionCookie,
  clearAdminSessionCookie,
};
