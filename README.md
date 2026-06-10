# Outreach Pipeline

Automated cold-outreach CLI. Give it a seed domain — it finds lookalike companies, sources decision-makers, resolves work emails, and sends personalized outreach.

## How it works

```
Stage 1  Ocean (mock)      seed domain → similar company domains
Stage 2  Prospeo (real)    domains → decision-maker contacts
Stage 3  Eazyreach (mock)  LinkedIn URLs → work emails
Stage 4  Brevo (real)      contacts → outreach emails sent
```

A summary table is shown before Stage 4 with a confirmation prompt — no emails fire without approval.

## Setup

```bash
npm install
```

Fill in `.env`:

| Variable | Required | Description |
|---|---|---|
| `PROSPEO_API_KEY` | ✅ | Prospeo API key |
| `BREVO_API_KEY` | ✅ | Brevo API key |
| `SENDER_EMAIL` | ✅ | Verified sender address in your Brevo account |
| `SENDER_NAME` | — | Display name (default: `Arun`) |
| `REQUEST_DELAY_MS` | — | Delay between Prospeo calls in ms (default: `1200`) |
| `DEBUG` | — | Set `true` to print raw API error bodies |

## Usage

```bash
node app.js openai.com
```

A JSON report is saved to `reports/` after every run.

## Folder structure

```
outreach-pipeline/
├── app.js                    Entry point
├── outreachPipeline.js       Pipeline orchestrator
├── .env                      Environment variables
│
└── src/
    ├── config/
    │   ├── env.js            Loads and validates config
    │   └── mockData.js       Mock data for Ocean and Prospeo
    │
    ├── services/
    │   ├── ocean.js          Lookalike company discovery (mock)
    │   ├── prospeo.js        Decision-maker enrichment (real API)
    │   ├── eazyreach.js      LinkedIn → work email resolver (mock)
    │   └── brevo.js          Email sender (real API)
    │
    └── utils/
        ├── emailTemplate.js  HTML email builder
        ├── reportGenerator.js  Writes JSON report to reports/
        └── validation.js     Domain and email validators
```

## Replacing mock services

**Ocean** — swap the body of `getSimilarCompanies()` in `src/services/ocean.js`, add `OCEAN_API_KEY` to `.env`.

**Eazyreach** — swap the body of `findBusinessEmail()` in `src/services/eazyreach.js`, add `EAZYREACH_API_KEY` to `.env`.
