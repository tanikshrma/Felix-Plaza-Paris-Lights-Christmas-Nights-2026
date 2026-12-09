import { NextRequest, NextResponse } from 'next/server';
import {
  validateRegistrationInput,
  type RegistrationInput,
} from '@/lib/validation';

const recentSubmissions = new Map<string, number>();
const ipRequestHistory = new Map<string, number[]>();

const DEDUP_WINDOW_MS = 1000 * 60 * 5; // 5 minutes
const RATE_LIMIT_WINDOW_MS = 1000 * 60 * 10; // 10 minutes
const MAX_REQUESTS_PER_IP = 10;
const MAX_TRACKED_ENTRIES = 5000;
const MAX_BODY_BYTES = 8 * 1024; // 8 KB

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate',
};

function jsonNoStore(payload: unknown, status: number) {
  return NextResponse.json(payload, {
    status,
    headers: NO_STORE_HEADERS,
  });
}

function pruneTrackingMaps(now: number) {
  for (const [key, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DEDUP_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
  if (recentSubmissions.size > MAX_TRACKED_ENTRIES) {
    const excess = recentSubmissions.size - MAX_TRACKED_ENTRIES;
    const keys = recentSubmissions.keys();
    for (let i = 0; i < excess; i++) {
      const nextKey = keys.next().value;
      if (nextKey) recentSubmissions.delete(nextKey);
    }
  }

  for (const [ip, timestamps] of ipRequestHistory.entries()) {
    const fresh = timestamps.filter((ts) => now - ts <= RATE_LIMIT_WINDOW_MS);
    if (fresh.length === 0) {
      ipRequestHistory.delete(ip);
    } else {
      ipRequestHistory.set(ip, fresh);
    }
  }
  if (ipRequestHistory.size > MAX_TRACKED_ENTRIES) {
    const excess = ipRequestHistory.size - MAX_TRACKED_ENTRIES;
    const keys = ipRequestHistory.keys();
    for (let i = 0; i < excess; i++) {
      const nextKey = keys.next().value;
      if (nextKey) ipRequestHistory.delete(nextKey);
    }
  }
}

function getClientIp(req: NextRequest): string {
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 64);
  return 'unknown';
}

function isRateLimited(ip: string, now: number): boolean {
  const existing = (ipRequestHistory.get(ip) ?? []).filter(
    (ts) => now - ts <= RATE_LIMIT_WINDOW_MS
  );
  if (existing.length >= MAX_REQUESTS_PER_IP) {
    ipRequestHistory.set(ip, existing);
    return true;
  }
  existing.push(now);
  ipRequestHistory.set(ip, existing);
  return false;
}

function isSafeHttpsWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password) return false;

    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (!host || !host.includes('.')) return false;

    // Reject localhost, internal hostnames, IPv4 private/link-local/loopback, and IPv6 local ranges
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.startsWith('10.') ||
      host.startsWith('127.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host) ||
      /^100\.(6[4-9]|[7-9]\d|1[0-1]\d|12[0-7])\./.test(host) ||
      host.startsWith('fc') ||
      host.startsWith('fd') ||
      host.startsWith('fe80') ||
      host.startsWith('::ffff:') ||
      /^\d+$/.test(host)
    ) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const now = Date.now();
  pruneTrackingMaps(now);

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp, now)) {
    return jsonNoStore(
      {
        ok: false,
        verified: false,
        code: 'RATE_LIMITED',
        message:
          'Too many registration attempts from your connection. Please wait a few minutes and try again.',
      },
      429
    );
  }

  const contentType = req.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonNoStore(
      {
        ok: false,
        code: 'UNSUPPORTED_MEDIA_TYPE',
        message: 'Requests must use application/json content type.',
      },
      415
    );
  }

  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return jsonNoStore(
      {
        ok: false,
        code: 'INVALID_BODY',
        message: 'Unable to read request body. Please try again.',
      },
      400
    );
  }

  if (Buffer.byteLength(rawText, 'utf8') > MAX_BODY_BYTES) {
    return jsonNoStore(
      {
        ok: false,
        code: 'PAYLOAD_TOO_LARGE',
        message: 'Submitted form data exceeds the maximum allowed size.',
      },
      413
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawText);
  } catch {
    return jsonNoStore(
      {
        ok: false,
        code: 'INVALID_JSON',
        message: 'Invalid request body. Please submit valid form data.',
      },
      400
    );
  }

  if (
    !parsedBody ||
    typeof parsedBody !== 'object' ||
    Array.isArray(parsedBody)
  ) {
    return jsonNoStore(
      {
        ok: false,
        code: 'INVALID_JSON',
        message: 'Invalid request body. Please submit valid form data.',
      },
      400
    );
  }

  const body = parsedBody as RegistrationInput;

  // Reject automated spam bots that fill the hidden honeypot field
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return jsonNoStore(
      {
        ok: false,
        verified: false,
        code: 'INVALID_SUBMISSION',
        message:
          'Unable to process your submission. Please reload the page and try again.',
      },
      400
    );
  }

  const validation = validateRegistrationInput(body);
  if (!validation.valid) {
    return jsonNoStore(
      {
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please correct the highlighted fields and try again.',
        errors: validation.errors,
      },
      400
    );
  }

  const idempotencyKey =
    typeof body.idempotencyKey === 'string' &&
    body.idempotencyKey.trim().length >= 8
      ? body.idempotencyKey.trim().slice(0, 64)
      : null;

  const dedupMobileKey = `mobile:${validation.sanitized.mobile}`;
  const dedupTokenKey = idempotencyKey ? `key:${idempotencyKey}` : null;

  const webhookUrl = process.env.REGISTRATION_API_URL?.trim();
  const webhookToken = process.env.REGISTRATION_API_TOKEN?.trim();

  // Never fabricate a pass confirmation when no live backend endpoint is configured
  if (!webhookUrl) {
    return jsonNoStore(
      {
        ok: false,
        verified: false,
        code: 'BACKEND_NOT_CONFIGURED',
        message:
          'Your registration details are valid, however live pass issuance is awaiting backend storage configuration. No entry pass has been issued yet.',
        missingIntegration: 'REGISTRATION_API_URL',
      },
      503
    );
  }

  if (!isSafeHttpsWebhookUrl(webhookUrl)) {
    return jsonNoStore(
      {
        ok: false,
        verified: false,
        code: 'INVALID_BACKEND_CONFIG',
        message:
          'The configured registration endpoint must be a valid public HTTPS URL. No entry pass has been issued.',
      },
      500
    );
  }

  if (
    recentSubmissions.has(dedupMobileKey) ||
    (dedupTokenKey && recentSubmissions.has(dedupTokenKey))
  ) {
    return jsonNoStore(
      {
        ok: false,
        verified: false,
        code: 'DUPLICATE_SUBMISSION',
        message:
          'A reservation request for this mobile number was just submitted. Please wait a few minutes before submitting again.',
      },
      409
    );
  }

  // Reserve slot during upstream submission to prevent duplicate concurrent requests
  recentSubmissions.set(dedupMobileKey, now);
  if (dedupTokenKey) recentSubmissions.set(dedupTokenKey, now);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };
    if (webhookToken) {
      headers.Authorization = `Bearer ${webhookToken}`;
    }

    const upstreamRes = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      redirect: 'error',
      signal: controller.signal,
      body: JSON.stringify({
        campaign: 'Felix Plaza – Paris Lights & Christmas Nights 2026',
        venue: 'Felix Plaza, Sector 82A, Gurugram',
        submittedAt: new Date(now).toISOString(),
        idempotencyKey,
        attendee: validation.sanitized,
      }),
    });

    if (!upstreamRes.ok) {
      recentSubmissions.delete(dedupMobileKey);
      if (dedupTokenKey) recentSubmissions.delete(dedupTokenKey);

      return jsonNoStore(
        {
          ok: false,
          verified: false,
          code: 'UPSTREAM_ERROR',
          message:
            'We could not verify your registration with the booking server right now. Please try again in a moment.',
        },
        502
      );
    }

    let upstreamData: Record<string, unknown> = {};
    try {
      upstreamData = (await upstreamRes.json()) as Record<string, unknown>;
    } catch {
      upstreamData = {};
    }

    const referenceId =
      typeof upstreamData.referenceId === 'string' &&
      upstreamData.referenceId.trim()
        ? upstreamData.referenceId.trim().slice(0, 64)
        : typeof upstreamData.id === 'string' && upstreamData.id.trim()
          ? upstreamData.id.trim().slice(0, 64)
          : `FP26-${validation.sanitized.mobile.slice(-4)}-${String(now).slice(-4)}`;

    return jsonNoStore(
      {
        ok: true,
        verified: true,
        referenceId,
        registeredAt: new Date(now).toISOString(),
        attendeeName: validation.sanitized.fullName,
        guests: validation.sanitized.guests,
        interestedIn: validation.sanitized.interestedIn,
      },
      201
    );
  } catch {
    recentSubmissions.delete(dedupMobileKey);
    if (dedupTokenKey) recentSubmissions.delete(dedupTokenKey);

    return jsonNoStore(
      {
        ok: false,
        verified: false,
        code: 'UPSTREAM_UNREACHABLE',
        message:
          'Unable to reach the registration storage service. Please check your connection and try again.',
      },
      504
    );
  } finally {
    clearTimeout(timeout);
  }
}
