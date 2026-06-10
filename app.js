'use strict';

const { validateEnv }  = require('./src/config/env');
const { runPipeline }  = require('./outreachPipeline');
const { validateDomain } = require('./src/utils/validation');

async function main() {
  const seedDomain = process.argv[2];

  if (!seedDomain) {
    console.error('No domain provided.');
    console.log('\n  Usage:   node app.js <domain>');
    console.log('  Example: node app.js openai.com\n');
    process.exit(1);
  }

  const normalizedDomain = validateDomain(seedDomain);
  if (!normalizedDomain) {
    console.error(`"${seedDomain}" is not a valid domain.`);
    console.log('  Hint: provide a bare domain like "openai.com", not a full URL.\n');
    process.exit(1);
  }

  try {
    validateEnv();
  } catch (err) {
    console.error(err.message);
    console.error('Fill in your API keys in .env before running.');
    process.exit(1);
  }

  console.log();
  console.log('═'.repeat(68));
  console.log(`Outreach Pipeline  ·  Seed: ${normalizedDomain}`);
  console.log('═'.repeat(68));
  console.log();

  await runPipeline(normalizedDomain);
}

main().catch((err) => {
  console.error(`Fatal error: ${err.message}`);
  if (process.env.DEBUG === 'true') console.error(err);
  process.exit(1);
});
