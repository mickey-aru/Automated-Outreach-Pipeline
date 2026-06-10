'use strict';

const fs   = require('fs');
const path = require('path');

const REPORTS_DIR = path.resolve(__dirname, '..', '..', 'reports');

async function generateReport(data) {
  if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
  }

  const safeTs   = new Date().toISOString().replace(/[:.]/g, '-');
  const filename  = `report-${safeTs}.json`;
  const filepath  = path.join(REPORTS_DIR, filename);

  const report = {
    seedDomain:     data.seedDomain     || '',
    companiesFound: data.companiesFound || 0,
    contactsFound:  data.contactsFound  || 0,
    emailsFound:    data.emailsFound    || 0,
    emailsSent:     data.emailsSent     || 0,
    errors:         data.errors         || [],
    contacts:       data.contacts       || [],
    timestamp:      new Date().toISOString(),
  };

  fs.writeFileSync(filepath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`[Report] Saved → reports/${filename}`);

  return filepath;
}

module.exports = { generateReport };
