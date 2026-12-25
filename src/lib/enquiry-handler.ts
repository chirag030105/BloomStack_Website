import { NextRequest, NextResponse } from 'next/server';
import {
  contactEnquirySchema,
  quoteEnquirySchema,
  type ValidatedEnquiry,
} from './enquiry';
import { isDuplicateRecentRequest, sendEnquiryEmail } from './email-adapter';

const MAX_BODY_BYTES = 45_000;
const MIN_FILL_MS = 1_500;

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // Non-browser/server probes handled by schema/secret checks

  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();
    if (requestHost && originHost === requestHost) {
      return true;
    }

    const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (configuredSiteUrl) {
      const configuredHost = new URL(configuredSiteUrl).host.toLowerCase();
      if (originHost === configuredHost) {
        return true;
      }
    }

    if (process.env.NODE_ENV !== 'production') {
      if (originHost.startsWith('localhost:') || originHost.startsWith('127.0.0.1:')) {
        return true;
      }
    }
    return false;
  } catch {
    return false;
  }
}

export async function handleEnquiryPost(
  request: NextRequest,
  expectedType: 'contact' | 'quote'
): Promise<NextResponse> {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { ok: false, error: 'Origin not permitted.' },
      { status: 403 }
    );
  }

  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json(
      { ok: false, error: 'Unsupported content type. Please submit JSON.' },
      { status: 415 }
    );
  }

  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Submission is too large. Please shorten your message.' },
      { status: 413 }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not read request body.' },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Submission is too large. Please shorten your message.' },
      { status: 413 }
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  if (typeof parsedJson !== 'object' || parsedJson === null) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  const candidate = { ...(parsedJson as Record<string, unknown>), formType: expectedType };
  const schema = expectedType === 'contact' ? contactEnquirySchema : quoteEnquirySchema;
  const result = schema.safeParse(candidate);

  if (!result.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of result.error.issues) {
      const key = String(issue.path[0] || 'form');
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const enquiry: ValidatedEnquiry = result.data;

  // Honeypot check — reject transparently with an honest error
  if (enquiry.website && enquiry.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Your submission could not be accepted. Please try again.' },
      { status: 400 }
    );
  }

  // Minimum fill-time check (automated spam protection)
  const elapsed = Date.now() - enquiry.startedAt;
  if (elapsed < MIN_FILL_MS || elapsed > 24 * 60 * 60 * 1000) {
    return NextResponse.json(
      { ok: false, error: 'Please wait a moment before submitting the form and try again.' },
      { status: 400 }
    );
  }

  // Short-lived opaque hash dedup check against accidental double-submits
  if (isDuplicateRecentRequest(enquiry)) {
    return NextResponse.json(
      { ok: false, error: 'This request was just submitted. Please wait a moment before retrying.' },
      { status: 429 }
    );
  }

  const delivery = await sendEnquiryEmail(enquiry);

  if (!delivery.ok) {
    return NextResponse.json(
      { ok: false, error: delivery.error || 'Could not send enquiry.' },
      { status: delivery.status }
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}

export function handleUnsupportedMethod(): NextResponse {
  return NextResponse.json(
    { ok: false, error: 'Method not allowed.' },
    { status: 405, headers: { Allow: 'POST' } }
  );
}
