'use strict';

// Mock — replace getSimilarCompanies() body with real Ocean.io API call when account is ready.

const { OCEAN_MOCK } = require('../config/mockData');

async function getSimilarCompanies(seedDomain) {
  console.log(`[Ocean] Finding lookalike companies for: ${seedDomain} (mock)`);

  await sleep(300 + Math.random() * 200);

  const results = OCEAN_MOCK[seedDomain] || OCEAN_MOCK['default'];

  console.log(`[Ocean] Found ${results.length} similar companies: ${results.join(', ')}`);

  return results;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { getSimilarCompanies };
