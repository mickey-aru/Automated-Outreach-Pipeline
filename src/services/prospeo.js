'use strict';

// Prospeo /enrich-person API (POST).
// Phase A (seed names) is mock — replace with a company-search API when available.
// Phase B (enrichment) is the real Prospeo call.

const axios = require('axios');
const { config } = require('../config/env');
const { PROSPEO_MOCK } = require('../config/mockData');

const BASE_URL = config.prospeo.baseUrl;
const ENDPOINT = '/enrich-person';

async function findContactsByDomain(domain) {
  const seeds = PROSPEO_MOCK[domain];

  if (!seeds || seeds.length === 0) {
    console.warn(`[Prospeo] No seed executives configured for ${domain} — skipping.`);
    return [];
  }

  const contacts = [];

  for (let i = 0; i < seeds.length; i++) {
    const seed = seeds[i];

    const label = `${seed.first_name} ${seed.last_name}`;
    let enriched = null;
    try {
      enriched = await requestEnrichPerson(seed.first_name, seed.last_name, domain);
    } catch (err) {
      const status    = err.response?.status;
      const errorCode = err.response?.data?.error_code;
      if (status === 400 && errorCode === 'NO_MATCH') {
        console.warn(`[Prospeo] ${label} not found — skipping.`);
      } else if (status === 401) {
        console.error('[Prospeo] Authentication failed — check PROSPEO_API_KEY.');
      } else {
        const apiMsg = err.response?.data?.error_code || err.response?.data?.error_toast || err.message;
        console.error(`[Prospeo] Failed to enrich "${label}": ${apiMsg}`);
      }
    }

    if (enriched) contacts.push(normalizeContact(enriched, seed));

    if (i < seeds.length - 1) await sleep(config.pipeline.requestDelayMs);
  }

  console.log(`[Prospeo] ${domain}: ${contacts.length}/${seeds.length} executive(s) enriched.`);

  return contacts;
}

async function requestEnrichPerson(firstName, lastName, companyWebsite) {
  const response = await axios.post(
    `${BASE_URL}${ENDPOINT}`,
    {
      only_verified_email: false,
      enrich_mobile:       false,
      data: {
        first_name:      firstName,
        last_name:       lastName,
        company_website: companyWebsite,
      },
    },
    {
      headers: {
        'X-KEY':        config.prospeo.apiKey,
        'Content-Type': 'application/json',
        'Accept':       'application/json',
      },
      timeout: 30000,
    }
  );

  return response.data;
}

function normalizeContact(raw, seed) {
  const p = raw.person  || {};
  const c = raw.company || {};

  const currentJob    = (p.job_history || []).find((j) => j.current === true);
  const title         = currentJob?.title || p.current_job_title || seed.title || 'Unknown';
  const emailObj      = p.email || {};
  const emailValue    = emailObj.revealed && emailObj.email ? emailObj.email : null;
  const emailVerified = emailObj.status === 'VERIFIED';

  return {
    name:          p.full_name || `${seed.first_name} ${seed.last_name}`,
    title,
    linkedinUrl:   p.linkedin_url || null,
    company:       c.name         || '',
    companyDomain: c.domain       || '',
    email:         emailValue,
    emailVerified,
  };
}


function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { findContactsByDomain };
