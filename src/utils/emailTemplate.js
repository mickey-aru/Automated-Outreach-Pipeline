'use strict';

const { config } = require('../config/env');

function buildSubject({ name, company }) {
  return `${getFirstName(name)}, quick question about ${company}`;
}

function buildHtmlBody({ name, company }) {
  const firstName   = getFirstName(name);
  const senderName  = config.sender.name;
  const senderEmail = config.sender.email;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Outreach from ${senderName}</title>
  <style>
    body          { font-family: Georgia, 'Times New Roman', serif; font-size: 16px;
                    color: #1a1a1a; line-height: 1.75; margin: 0; padding: 0;
                    background: #ffffff; }
    .wrapper      { max-width: 580px; margin: 48px auto; padding: 0 24px 48px; }
    p             { margin: 0 0 18px; }
    strong        { font-weight: 700; }
    .highlight    { background: #f0edff; border-left: 3px solid #6a5acd;
                    padding: 12px 16px; margin: 24px 0; border-radius: 0 4px 4px 0; }
    .cta          { display: inline-block; margin-top: 8px; padding: 10px 22px;
                    background: #6a5acd; color: #fff; border-radius: 6px;
                    text-decoration: none; font-size: 15px; font-family: Arial, sans-serif; }
    .signature    { margin-top: 36px; padding-top: 20px; border-top: 1px solid #e0e0e0;
                    font-size: 14px; color: #555; font-family: Arial, sans-serif; }
    .signature strong { color: #1a1a1a; font-size: 15px; }
    a             { color: #6a5acd; }
  </style>
</head>
<body>
  <div class="wrapper">

    <p>Hi ${firstName},</p>

    <p>
      I came across <strong>${company}</strong> and was genuinely impressed by the work
      your team is doing — it's exactly the kind of company we enjoy working with.
    </p>

    <p>
      At <strong>Vocallabs</strong>, we build voice-AI infrastructure that lets companies
      handle customer conversations at scale — without adding headcount. Think of it as
      a tireless front-line team that routes, qualifies, and resolves interactions 24 / 7.
    </p>

    <div class="highlight">
      Clients typically see a <strong>40–60 % drop in response time</strong> and meaningful
      cost savings within the first 90 days.
    </div>

    <p>
      Given what <strong>${company}</strong> is building, I think there's a real opportunity here —
      but I'd rather show you than pitch you.
    </p>

    <p>Would you be open to a <strong>20-minute call</strong> this week or next?</p>

    <p>
      <a class="cta" href="https://calendly.com/vocallabs/intro">Pick a time that works →</a>
    </p>

    <p style="margin-top:24px;">
      Either way, keep building great things.
    </p>

    <div class="signature">
      <strong>${senderName}</strong><br />
      Vocallabs<br />
      <a href="mailto:${senderEmail}">${senderEmail}</a>
    </div>

  </div>
</body>
</html>`;
}

function buildOutreachEmail({ name, company, email }) {
  return {
    to:          email,
    name,
    company,
    subject:     buildSubject({ name, company }),
    htmlContent: buildHtmlBody({ name, company }),
  };
}

function getFirstName(fullName) {
  if (!fullName || fullName === 'Unknown') return 'there';
  return fullName.split(' ')[0];
}

module.exports = { buildOutreachEmail, buildSubject, buildHtmlBody };
