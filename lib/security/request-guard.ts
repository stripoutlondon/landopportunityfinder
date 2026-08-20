import { createHash, createHmac, randomUUID } from "node:crypto";

type Window = { count: number; expiresAt: number };
const windows = new Map<string, Window>();

export function requestCorrelationId(headers: Headers) {
  const supplied = headers.get("x-correlation-id")?.trim();
  return supplied && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(supplied)
    ? supplied
    : randomUUID();
}

export function checkRequestLimit(
  headers: Headers,
  purpose: string,
  options: { limit?: number; windowMs?: number; now?: number } = {},
) {
  const limit = options.limit ?? 120;
  const windowMs = options.windowMs ?? 60_000;
  const now = options.now ?? Date.now();
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address = forwarded || headers.get("x-real-ip")?.trim() || "unknown";
  const material = `${purpose}\n${address}`;
  const pepper = process.env.ATLAS_OPPORTUNITIES_RATE_LIMIT_PEPPER?.trim();
  const key = pepper
    ? createHmac("sha256", pepper).update(material).digest("hex")
    : createHash("sha256").update(material).digest("hex");
  const current = windows.get(key);
  if (!current || current.expiresAt <= now) {
    windows.set(key, { count: 1, expiresAt: now + windowMs });
    prune(now);
    return true;
  }
  current.count += 1;
  return current.count <= limit;
}

export function redactedSecurityLog(input: {
  event: string;
  outcome: "allowed" | "denied" | "failed";
  correlationId: string;
  reason?: string;
}) {
  return JSON.stringify({
    event: input.event,
    outcome: input.outcome,
    correlationId: input.correlationId,
    ...(input.reason ? { reason: input.reason } : {}),
  });
}

export function logSecurity(input: {
  event: string;
  outcome: "allowed" | "denied" | "failed";
  correlationId: string;
  reason?: string;
}) {
  const line = redactedSecurityLog(input);
  if (input.outcome === "allowed") console.info(line);
  else console.warn(line);
}

export function resetRequestLimitsForTest() {
  windows.clear();
}

function prune(now: number) {
  if (windows.size < 1_000) return;
  for (const [key, value] of windows) {
    if (value.expiresAt <= now) windows.delete(key);
  }
}
