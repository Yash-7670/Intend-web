import "server-only";

export const MAX_INQUIRY_BODY_BYTES = 12 * 1024;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const IDEMPOTENCY_WINDOW_MS = 24 * 60 * 60 * 1000;

type RateLimitEntry = { count: number; resetAt: number };

const rateLimitEntries = new Map<string, RateLimitEntry>();
const idempotencyEntries = new Map<string, number>();

export function inquiryJsonResponse(
  body: Record<string, unknown>,
  status: number,
  headers?: Record<string, string>,
) {
  return Response.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}

export function isSameOriginRequest(request: Request) {
  const origin = request.headers.get("origin");
  return Boolean(origin && origin === new URL(request.url).origin);
}

export function isJsonRequest(request: Request) {
  return (
    request.headers
      .get("content-type")
      ?.split(";")[0]
      .trim()
      .toLowerCase() === "application/json"
  );
}

export function requestDeclaresOversizeBody(
  request: Request,
  maxBytes = MAX_INQUIRY_BODY_BYTES,
) {
  const declaredLength = request.headers.get("content-length");
  return Boolean(
    declaredLength &&
      /^\d+$/.test(declaredLength) &&
      Number(declaredLength) > maxBytes,
  );
}

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwardedClient = forwardedFor?.split(",").at(-1)?.trim();
  const candidate =
    forwardedClient || request.headers.get("x-real-ip")?.trim() || "unknown";

  return /^[\da-f:.]{3,45}$/i.test(candidate)
    ? candidate.toLowerCase()
    : "unknown";
}

export function checkInquiryRateLimit(
  request: Request,
  scope: string,
  now = Date.now(),
) {
  for (const [key, entry] of rateLimitEntries) {
    if (entry.resetAt <= now) rateLimitEntries.delete(key);
  }

  const key = `${scope}:${getClientKey(request)}`;
  const existing = rateLimitEntries.get(key);
  if (existing && existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  }

  rateLimitEntries.set(
    key,
    existing
      ? { ...existing, count: existing.count + 1 }
      : { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS },
  );

  return 0;
}

function pruneIdempotencyEntries(now: number) {
  for (const [key, expiresAt] of idempotencyEntries) {
    if (expiresAt <= now) idempotencyEntries.delete(key);
  }
}

export function reserveInquirySubmission(
  scope: string,
  idempotencyKey: string,
  now = Date.now(),
) {
  pruneIdempotencyEntries(now);
  const key = `${scope}:${idempotencyKey}`;
  if (idempotencyEntries.has(key)) return false;

  idempotencyEntries.set(key, now + IDEMPOTENCY_WINDOW_MS);
  return true;
}

export function releaseInquirySubmission(
  scope: string,
  idempotencyKey: string,
) {
  idempotencyEntries.delete(`${scope}:${idempotencyKey}`);
}

export async function readBoundedInquiryBody(
  request: Request,
  maxBytes = MAX_INQUIRY_BODY_BYTES,
) {
  const reader = request.body?.getReader();
  if (!reader) return "";

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      await reader.cancel();
      return null;
    }

    chunks.push(value);
  }

  const bytes = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder().decode(bytes);
}
