'use strict';

// Brevo transactional email API v3.
// SENDER_EMAIL must be a verified sender in your Brevo account before sending.

const axios = require('axios');
const { config } = require('../config/env');

const SEND_URL = `${config.brevo.baseUrl}${config.brevo.endpoints.sendEmail}`;

async function sendEmail({ to, name, company, subject, htmlContent }) {
  console.log(`[Brevo] Sending → ${name} <${to}>  (${company})`);

  try {
    const response = await axios.post(SEND_URL, {
      sender: { name: config.sender.name, email: config.sender.email },
      to:     [{ email: to, name }],
      subject,
      htmlContent,
    }, {
      headers: {
        'api-key':      config.brevo.apiKey,
        'Content-Type': 'application/json',
        'Accept':       'application/json',
      },
      timeout: 15000,
    });

    const messageId = response.data?.messageId || '(no message ID)';
    console.log(`[Brevo] Sent to ${to}  —  messageId: ${messageId}`);
    return { success: true, messageId };

  } catch (err) {
    const status = err.response?.status;
    const apiMsg = err.response?.data?.message || err.message;

    const msg = {
      401: `[Brevo] Authentication failed — check BREVO_API_KEY.`,
      403: `[Brevo] ${config.sender.email} is not a verified sender in Brevo.`,
      400: `[Brevo] Bad request for ${to}: ${apiMsg}`,
      429: `[Brevo] Rate limit reached.`,
    }[status] || `[Brevo] Failed to send to ${to}: ${apiMsg}`;

    console.error(msg);
    return { success: false, error: apiMsg };
  }
}

module.exports = { sendEmail };
