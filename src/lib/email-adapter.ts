import crypto from 'node:crypto';
import {
  escapeHtml,
  formatOptional,
  stripHeaderBreaks,
  type ValidatedEnquiry,
} from './enquiry';

interface RenderedEmail {
  subject: string;
  replyTo: string;
  textBody: string;
  htmlBody: string;
}

interface DeliveryResult {
  ok: boolean;
  status: number;
  error?: string;
}

// Short-lived in-memory dedup map storing ONLY opaque SHA-256 request hashes (no PII/bodies).
const recentHashes = new Map<string, number>();
const DEDUP_WINDOW_MS = 60_000;

function pruneHashes(now: number) {
  for (const [key, exp] of recentHashes.entries()) {
    if (exp <= now) {
      recentHashes.delete(key);
    }
  }
}

export function isDuplicateRecentRequest(payload: ValidatedEnquiry): boolean {
  const now = Date.now();
  pruneHashes(now);

  const hash = crypto
    .createHash('sha256')
    .update(JSON.stringify({ ...payload, startedAt: 0 }))
    .digest('hex');

  if (recentHashes.has(hash)) {
    return true;
  }
  recentHashes.set(hash, now + DEDUP_WINDOW_MS);
  return false;
}

function formatServerTimestamp(): { localLabel: string; utcLabel: string; tz: string } {
  const tz = process.env.ENQUIRY_TIMEZONE?.trim() || 'Asia/Kolkata';
  const now = new Date();
  let localLabel: string;
  try {
    localLabel = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: tz,
    }).format(now);
  } catch {
    localLabel = new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: 'UTC',
    }).format(now);
  }
  const utcLabel = now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
  return { localLabel: `${localLabel} (${tz})`, utcLabel, tz };
}

function buildHtmlRow(label: string, value: string, multiline = false): string {
  const safeValue = escapeHtml(value);
  const rendered = multiline ? safeValue.replace(/\n/g, '<br />') : safeValue;
  return `
    <tr>
      <td style="padding:12px 16px;border-bottom:1px solid #E4EFEF;color:#536575;font-size:13px;font-weight:600;vertical-align:top;width:190px;">
        ${escapeHtml(label)}
      </td>
      <td style="padding:12px 16px;border-bottom:1px solid #E4EFEF;color:#0B1F33;font-size:14px;line-height:1.55;vertical-align:top;">
        ${rendered}
      </td>
    </tr>
  `;
}

export function renderEnquiryEmail(enquiry: ValidatedEnquiry): RenderedEmail {
  const { localLabel, utcLabel } = formatServerTimestamp();
  const isQuote = enquiry.formType === 'quote';
  const subject = isQuote
    ? 'New Project Enquiry – BloomStack'
    : 'New Contact Enquiry – BloomStack';
  const replyTo = stripHeaderBreaks(enquiry.email);

  const rows: { label: string; value: string; multiline?: boolean }[] = isQuote
    ? [
        { label: 'Source form', value: 'Get a Quote (/get-a-quote)' },
        { label: 'Full name', value: enquiry.fullName },
        { label: 'Email address', value: enquiry.email },
        { label: 'Company', value: enquiry.company },
        { label: 'Role', value: formatOptional(enquiry.role) },
        { label: 'Services needed', value: enquiry.services.join(', ') },
        { label: 'Project description', value: enquiry.projectDescription, multiline: true },
        { label: 'Existing website or system', value: formatOptional(enquiry.existingSystem) },
        { label: 'Preferred timeframe', value: enquiry.timeframe },
        { label: 'Budget range', value: formatOptional(enquiry.budgetRange) },
        { label: 'Links or notes', value: formatOptional(enquiry.linksOrNotes), multiline: true },
        { label: 'Submitted (local)', value: localLabel },
        { label: 'Submitted (UTC)', value: utcLabel },
      ]
    : [
        { label: 'Source form', value: 'Contact (/contact)' },
        { label: 'Full name', value: enquiry.fullName },
        { label: 'Email address', value: enquiry.email },
        { label: 'Company', value: formatOptional(enquiry.company) },
        { label: 'Topic', value: enquiry.topic },
        { label: 'Message', value: enquiry.message, multiline: true },
        { label: 'Submitted (local)', value: localLabel },
        { label: 'Submitted (UTC)', value: utcLabel },
      ];

  const textBody = [
    subject,
    '='.repeat(subject.length),
    '',
    ...rows.map((r) => `${r.label}: ${r.value}`),
    '',
    'Reply directly to this email to respond to the sender.',
  ].join('\n');

  const htmlBody = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#F2F8F8;font-family:Inter,Arial,sans-serif;color:#0B1F33;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background-color:#FFFFFF;border:1px solid #D2E0E2;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="background-color:#0B1F33;padding:20px 24px;">
                <p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#82D8CF;font-weight:700;">BloomStack Website</p>
                <h1 style="margin:6px 0 0;font-size:20px;line-height:1.3;color:#FFFFFF;font-weight:700;">${escapeHtml(subject)}</h1>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 8px 16px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                  ${rows.map((r) => buildHtmlRow(r.label, r.value, r.multiline)).join('')}
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 24px;background-color:#F2F8F8;border-top:1px solid #E4EFEF;font-size:12px;color:#536575;">
                Replying to this email will address ${escapeHtml(replyTo)}. No database copy of this submission is stored by the website.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, replyTo, textBody, htmlBody };
}

/**
 * Provider-adapter pattern for zero-database enquiry delivery.
 * Initial provider: Google Apps Script Web App (`MailApp`) via server-to-server proxy.
 * Future migration path: Resend API once BloomStack verifies a custom domain.
 */
export async function sendEnquiryEmail(enquiry: ValidatedEnquiry): Promise<DeliveryResult> {
  const appsScriptUrl = process.env.APPS_SCRIPT_WEB_APP_URL?.trim();
  const sharedSecret = process.env.APPS_SCRIPT_SHARED_SECRET?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();

  if (!appsScriptUrl || !sharedSecret || !toEmail) {
    return {
      ok: false,
      status: 503,
      error:
        'Our enquiry email service is not yet configured. Please check back soon.',
    };
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(appsScriptUrl);
    if (parsedUrl.protocol !== 'https:') {
      throw new Error('Insecure protocol');
    }
  } catch {
    return {
      ok: false,
      status: 503,
      error: 'The enquiry email endpoint is not configured properly.',
    };
  }

  const email = renderEnquiryEmail(enquiry);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12_000);

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        secret: sharedSecret,
        subject: email.subject,
        replyTo: email.replyTo,
        textBody: email.textBody,
        htmlBody: email.htmlBody,
      }),
      signal: controller.signal,
    });

    const rawText = await response.text();
    let parsed: { ok?: boolean; error?: string } | null = null;
    try {
      parsed = JSON.parse(rawText) as { ok?: boolean; error?: string };
    } catch {
      parsed = null;
    }

    if (!response.ok || !parsed || parsed.ok !== true) {
      return {
        ok: false,
        status: 502,
        error:
          'We could not confirm delivery of your request right now. Please try again shortly.',
      };
    }

    return { ok: true, status: 200 };
  } catch (err) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      status: 504,
      error: isAbort
        ? 'The email service took too long to respond. Your message may still have been processed—please wait a moment before retrying.'
        : 'Something went wrong while sending your request. Please try again.',
    };
  } finally {
    clearTimeout(timeout);
  }
}
