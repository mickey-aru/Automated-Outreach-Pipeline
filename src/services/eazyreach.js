'use strict';

// Mock — replace findBusinessEmail() body with real Eazyreach API call when credits are available.

async function findBusinessEmail(linkedinUrl, domain = null) {
  if (!linkedinUrl || typeof linkedinUrl !== 'string') return null;

  await sleep(200 + Math.random() * 300);

  const email = deriveMockEmail(linkedinUrl, domain);

  if (!email) {
    console.warn(`[Eazyreach] Could not derive email from: ${linkedinUrl} (mock)`);
    return null;
  }

  return {
    email,
    confidence: 80 + Math.floor(Math.random() * 16),
    source: 'mock',
  };
}

function deriveMockEmail(linkedinUrl, domain) {
  try {
    const match = linkedinUrl.match(/linkedin\.com\/in\/([^/?#\s]+)/i);
    if (!match) return null;

    const slug      = match[1].toLowerCase();
    const cleanSlug = slug.replace(/-\d{4,}$/, '');

    const NOISE_WORDS = new Set(['mba', 'phd', 'cpa', 'cfa', 'ms', 'bsc']);
    const parts = cleanSlug.split('-').filter((p) => p.length > 0 && !NOISE_WORDS.has(p));

    if (parts.length === 0) return null;

    const targetDomain = domain || 'company.com';

    // Deterministic format so the same URL always produces the same email
    const formatIndex = cleanSlug.charCodeAt(0) % 4;

    const emailBuilders = [
      () => `${parts[0]}.${parts.slice(1).join('.')}@${targetDomain}`,
      () => `${parts.join('')}@${targetDomain}`,
      () => `${parts[0][0]}${parts.slice(1).join('')}@${targetDomain}`,
      () => `${parts[0]}@${targetDomain}`,
    ];

    const builder = parts.length >= 2 ? emailBuilders[formatIndex] : emailBuilders[3];
    return builder();
  } catch {
    return null;
  }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { findBusinessEmail };
