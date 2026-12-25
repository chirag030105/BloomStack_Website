/**
 * BloomStack — Google Apps Script Email Proxy (No Database / No Sheets / No Drive)
 *
 * Deploy as a Web App executing as the deploying BloomStack Gmail account.
 * Set Script Properties (Project Settings -> Script Properties):
 *   - SHARED_SECRET: High-entropy random string matching APPS_SCRIPT_SHARED_SECRET
 *   - ENQUIRY_TO_EMAIL: BloomStack's dedicated Gmail inbox address
 *
 * This script intentionally does NOT write enquiries to Sheets, Drive, or PropertiesService.
 * Consumer Gmail quota: 100 email recipients/day (rolling 24-hour reset).
 */

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function stripHeaderBreaks(value) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'Invalid request body.' });
    }

    var rawBody = e.postData.contents;
    if (rawBody.length > 60000) {
      return jsonResponse({ ok: false, error: 'Request payload too large.' });
    }

    var data = JSON.parse(rawBody);
    var props = PropertiesService.getScriptProperties();
    var expectedSecret = props.getProperty('SHARED_SECRET');
    var toEmail = props.getProperty('ENQUIRY_TO_EMAIL');

    if (!expectedSecret || !toEmail) {
      return jsonResponse({ ok: false, error: 'Script properties not configured.' });
    }

    if (!data || typeof data.secret !== 'string' || data.secret !== expectedSecret) {
      return jsonResponse({ ok: false, error: 'Unauthorized.' });
    }

    var subject = stripHeaderBreaks(data.subject).slice(0, 140);
    var replyTo = stripHeaderBreaks(data.replyTo).slice(0, 254);
    var textBody = String(data.textBody || '').slice(0, 25000);
    var htmlBody = String(data.htmlBody || '').slice(0, 35000);

    if (!subject || !textBody || !isValidEmail(replyTo)) {
      return jsonResponse({ ok: false, error: 'Missing or invalid email parameters.' });
    }

    if (MailApp.getRemainingDailyQuota() < 1) {
      return jsonResponse({ ok: false, error: 'Daily email quota reached.' });
    }

    MailApp.sendEmail({
      to: toEmail,
      subject: subject,
      body: textBody,
      htmlBody: htmlBody || undefined,
      replyTo: replyTo,
      name: 'BloomStack Website',
    });

    return jsonResponse({ ok: true });
  } catch (err) {
    // Do not log enquiry bodies or personal data.
    return jsonResponse({ ok: false, error: 'Unable to send email at this time.' });
  }
}

function doGet() {
  return jsonResponse({ ok: false, error: 'Method not allowed.' });
}
