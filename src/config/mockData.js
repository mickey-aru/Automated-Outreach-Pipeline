'use strict';

// Mock data for services whose real APIs are not yet accessible.
// Replace each entry with a real API call once access is available.

// Ocean.io — lookalike companies per seed domain
const OCEAN_MOCK = {
  'openai.com':     ['anthropic.com', 'cohere.com', 'perplexity.ai'],
  'salesforce.com': ['hubspot.com', 'pipedrive.com', 'freshworks.com'],
  'stripe.com':     ['braintree.com', 'adyen.com', 'paddle.com'],
  'slack.com':      ['notion.so', 'asana.com', 'monday.com'],
  'shopify.com':    ['bigcommerce.com', 'woocommerce.com', 'squarespace.com'],
  'zoom.us':        ['webex.com', 'goto.com', 'whereby.com'],
  'dropbox.com':    ['box.com', 'notion.so', 'evernote.com'],
  default:          ['atlassian.com', 'zendesk.com', 'intercom.com'],
};

// Prospeo — seed executives per domain (input to /enrich-person)
const PROSPEO_MOCK = {
  'anthropic.com': [
    { first_name: 'Dario',   last_name: 'Amodei',  title: 'CEO & Co-Founder' },
    { first_name: 'Daniela', last_name: 'Amodei',  title: 'President & Co-Founder' },
  ],
  'cohere.com': [
    { first_name: 'Aidan', last_name: 'Gomez',  title: 'CEO & Co-Founder' },
    { first_name: 'Nick',  last_name: 'Frosst', title: 'Co-Founder' },
  ],
  'perplexity.ai': [
    { first_name: 'Aravind', last_name: 'Srinivas', title: 'CEO & Co-Founder' },
  ],
  'hubspot.com': [
    { first_name: 'Yamini', last_name: 'Rangan',  title: 'CEO' },
    { first_name: 'Scott',  last_name: 'Brinker', title: 'VP Platform Ecosystem' },
  ],
  'pipedrive.com': [
    { first_name: 'Dominic', last_name: 'Allon', title: 'CEO' },
  ],
  'freshworks.com': [
    { first_name: 'Girish',  last_name: 'Mathrubootham', title: 'Founder & CEO' },
    { first_name: 'Dennis',  last_name: 'Woodside',      title: 'President' },
  ],
  'atlassian.com': [
    { first_name: 'Mike',  last_name: 'Cannon-Brookes', title: 'Co-Founder & CEO' },
    { first_name: 'Scott', last_name: 'Farquhar',       title: 'Co-Founder & CEO' },
  ],
  'zendesk.com': [
    { first_name: 'Tom', last_name: 'Eggemeier', title: 'CEO' },
  ],
  'intercom.com': [
    { first_name: 'Eoghan', last_name: 'McCabe',  title: 'CEO & Co-Founder' },
    { first_name: 'Des',    last_name: 'Traynor', title: 'Co-Founder & Chief Strategy Officer' },
  ],
  'notion.so': [
    { first_name: 'Ivan',  last_name: 'Zhao', title: 'CEO & Co-Founder' },
    { first_name: 'Simon', last_name: 'Last', title: 'Co-Founder & COO' },
  ],
  'asana.com': [
    { first_name: 'Dustin', last_name: 'Moskovitz', title: 'Co-Founder & CEO' },
    { first_name: 'Anne',   last_name: 'Raimondi',  title: 'COO' },
  ],
  'monday.com': [
    { first_name: 'Roy',  last_name: 'Mann',   title: 'Co-Founder & CEO' },
    { first_name: 'Eran', last_name: 'Zinman', title: 'Co-Founder & CEO' },
  ],
  'adyen.com': [
    { first_name: 'Ingo', last_name: 'Uytdehaage', title: 'CEO' },
  ],
  'paddle.com': [
    { first_name: 'Harrison', last_name: 'Rose', title: 'CEO' },
  ],
  'bigcommerce.com': [
    { first_name: 'Travis', last_name: 'Hess', title: 'CEO' },
  ],
  'squarespace.com': [
    { first_name: 'Anthony', last_name: 'Casalena', title: 'Founder & CEO' },
  ],
  'box.com': [
    { first_name: 'Aaron', last_name: 'Levie', title: 'Co-Founder & CEO' },
    { first_name: 'Dylan', last_name: 'Smith', title: 'Co-Founder & CFO' },
  ],
  'webex.com': [
    { first_name: 'Jeetu', last_name: 'Patel', title: 'EVP & Chief Product Officer' },
  ],
  'goto.com': [
    { first_name: 'Paddy', last_name: 'Srinivasan', title: 'CEO' },
  ],
  'whereby.com': [
    { first_name: 'Ingrid', last_name: 'Ødegaard', title: 'Co-Founder & CPO' },
  ],
  'evernote.com': [
    { first_name: 'Federico', last_name: 'Simionato', title: 'CEO' },
  ],
  'braintree.com': [
    { first_name: 'Jose', last_name: 'Rios', title: 'VP & GM' },
  ],
};

module.exports = { OCEAN_MOCK, PROSPEO_MOCK };
