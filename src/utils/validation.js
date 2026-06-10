'use strict';

// bare domain: no protocol, no path, at least one dot
const DOMAIN_RE = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;

/**
 * Normalizes and validates a domain string.
 * Strips protocol, www, path, and query. Returns null if invalid.
 *
 * validateDomain('https://www.openai.com/about') → 'openai.com'
 */
function validateDomain(input) {
  if (!input || typeof input !== 'string') return null;

  let d = input.trim().toLowerCase()
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '');

  d = d.split('/')[0].split('?')[0].split('#')[0];

  return DOMAIN_RE.test(d) ? d : null;
}

function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

module.exports = { validateDomain, isValidEmail };
