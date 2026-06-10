'use strict';

require('dotenv').config();

const REQUIRED_VARS = ['PROSPEO_API_KEY', 'BREVO_API_KEY', 'SENDER_EMAIL'];

function validateEnv() {
  const missing = REQUIRED_VARS.filter(
    (key) => !process.env[key] || process.env[key].trim() === ''
  );
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

const config = {
  prospeo: {
    apiKey:  process.env.PROSPEO_API_KEY || '',
    baseUrl: 'https://api.prospeo.io',
    endpoints: {
      enrichPerson: '/enrich-person',
    },
  },

  brevo: {
    apiKey:  process.env.BREVO_API_KEY || '',
    baseUrl: 'https://api.brevo.com/v3',
    endpoints: {
      sendEmail: '/smtp/email',
    },
  },

  sender: {
    email: process.env.SENDER_EMAIL || '',
    name:  process.env.SENDER_NAME  || 'Arun',
  },

  pipeline: {
    requestDelayMs: parseInt(process.env.REQUEST_DELAY_MS || '1200', 10),
    seniorityLevels: (process.env.SENIORITY_LEVELS || 'executive,director')
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean),
  },
};

module.exports = { config, validateEnv };
