'use strict';

const inquirer = require('inquirer');

const { getSimilarCompanies }  = require('./src/services/ocean');
const { findContactsByDomain } = require('./src/services/prospeo');
const { findBusinessEmail }    = require('./src/services/eazyreach');
const { sendEmail }            = require('./src/services/brevo');
const { buildOutreachEmail }   = require('./src/utils/emailTemplate');
const { generateReport }       = require('./src/utils/reportGenerator');
const { isValidEmail }         = require('./src/utils/validation');
const { config }               = require('./src/config/env');

async function runPipeline(seedDomain) {
  const stats = {
    seedDomain,
    companiesFound: 0,
    contactsFound:  0,
    emailsFound:    0,
    emailsSent:     0,
    errors:         [],
    contacts:       [],
  };

  // Stage 1 — lookalike companies
  console.log('Stage 1 / 4  ·  Finding lookalike companies (Ocean)');

  const similarDomains = await getSimilarCompanies(seedDomain);
  stats.companiesFound = similarDomains.length;

  if (similarDomains.length === 0) {
    console.warn('No similar companies found. Nothing to do.');
    await generateReport(stats);
    return;
  }

  // Stage 2 — decision-maker contacts
  console.log();
  console.log(`Stage 2 / 4  ·  Finding decision-makers across ${similarDomains.length} domain(s) (Prospeo)`);

  const allContacts = [];

  for (let i = 0; i < similarDomains.length; i++) {
    const contacts = await findContactsByDomain(similarDomains[i]);
    allContacts.push(...contacts);

    if (i < similarDomains.length - 1) await sleep(config.pipeline.requestDelayMs);
  }

  stats.contactsFound = allContacts.length;

  if (allContacts.length === 0) {
    console.warn('No decision-makers found across any of the domains.');
    await generateReport(stats);
    return;
  }

  console.log(`Stage 2 complete: ${allContacts.length} decision-maker(s) found.`);

  // Stage 3 — resolve work emails
  console.log();
  console.log('Stage 3 / 4  ·  Resolving work emails (Eazyreach)');

  const enrichedContacts = [];
  let fromProspeo    = 0;
  let fromEazyreach  = 0;
  let skippedNoEmail = 0;

  for (const contact of allContacts) {
    if (contact.email && isValidEmail(contact.email)) {
      enrichedContacts.push({
        ...contact,
        emailConfidence: contact.emailVerified ? 99 : 85,
        emailSource:     'prospeo',
      });
      fromProspeo++;
      continue;
    }

    if (!contact.linkedinUrl) {
      skippedNoEmail++;
      continue;
    }

    const emailData = await findBusinessEmail(contact.linkedinUrl, contact.companyDomain);

    if (!emailData || !isValidEmail(emailData.email)) {
      skippedNoEmail++;
      continue;
    }

    enrichedContacts.push({
      ...contact,
      email:           emailData.email,
      emailConfidence: emailData.confidence,
      emailSource:     emailData.source,
    });
    fromEazyreach++;
  }

  stats.emailsFound = enrichedContacts.length;

  console.log(
    `Stage 3 complete: ${enrichedContacts.length} email(s) resolved  ` +
    `(${fromProspeo} from Prospeo, ${fromEazyreach} from Eazyreach, ${skippedNoEmail} unresolved).`
  );

  if (enrichedContacts.length === 0) {
    console.warn('No contacts with verified emails. Exiting.');
    await generateReport(stats);
    return;
  }

  // Safety checkpoint — show contacts before sending
  console.log();
  renderSummaryTable(enrichedContacts);

  const { proceed } = await inquirer.prompt([
    {
      type:    'confirm',
      name:    'proceed',
      message: `Send outreach emails to all ${enrichedContacts.length} contact(s) listed above?`,
      default: false,
    },
  ]);

  if (!proceed) {
    console.log('Outreach cancelled by user. No emails were sent.');
    stats.emailsSent = 0;
    await generateReport(stats);
    return;
  }

  // Stage 4 — send emails
  console.log();
  console.log('Stage 4 / 4  ·  Sending outreach emails (Brevo)');

  let sentCount = 0;

  for (const contact of enrichedContacts) {
    const emailPayload = buildOutreachEmail({
      name:    contact.name,
      company: contact.company,
      email:   contact.email,
    });

    const result = await sendEmail(emailPayload);

    if (result.success) {
      sentCount++;
    } else {
      stats.errors.push({ contact: contact.name, email: contact.email, error: result.error });
    }
  }

  stats.emailsSent = sentCount;
  stats.contacts   = enrichedContacts.map((c) => ({
    name:            c.name,
    title:           c.title,
    company:         c.company,
    email:           c.email,
    emailConfidence: c.emailConfidence,
    linkedinUrl:     c.linkedinUrl,
  }));

  console.log();
  console.log('═'.repeat(68));
  console.log(
    `Pipeline complete  ·  ${sentCount} / ${enrichedContacts.length} email(s) sent.` +
    (stats.errors.length > 0 ? `  (${stats.errors.length} failure(s) logged in report)` : '')
  );
  console.log('═'.repeat(68));
  console.log();

  await generateReport(stats);
}

function renderSummaryTable(contacts) {
  const W = { name: 22, title: 26, company: 20, email: 32 };
  const TOTAL_W = W.name + W.title + W.company + W.email + 7;
  const BAR = '═'.repeat(TOTAL_W);

  const pad = (str, len) => String(str || '').slice(0, len).padEnd(len);

  console.log(`\n${BAR}`);
  console.log(` ${pad('NAME', W.name)} ${pad('TITLE', W.title)} ${pad('COMPANY', W.company)} ${pad('EMAIL', W.email)}`);
  console.log(BAR);

  for (const c of contacts) {
    console.log(` ${pad(c.name, W.name)} ${pad(c.title, W.title)} ${pad(c.company, W.company)} ${pad(c.email, W.email)}`);
  }

  console.log(BAR);
  console.log(`\n ${contacts.length} contact(s) queued for outreach.\n`);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

module.exports = { runPipeline };
