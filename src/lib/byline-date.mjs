// Pure date helpers for Byline.astro. Kept framework-free so they can be unit
// tested with plain Node. An unavailable or malformed date yields null, and the
// caller omits the element entirely (never render "Invalid Date" as text).

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})(?:T[\d:.]+(?:Z|[+-]\d{2}:?\d{2})?)?$/;

/** Returns a valid Date for an ISO-8601 date string, else null. */
export function parseIsoDate(iso) {
  if (typeof iso !== 'string') return null;
  const s = iso.trim();
  const m = ISO_DATE.exec(s);
  if (!m) return null;
  const [, y, mo, d] = m.map(Number);
  const dt = new Date(s.length === 10 ? `${s}T00:00:00Z` : s);
  if (Number.isNaN(dt.getTime())) return null;
  // Reject calendar overflow such as 2026-02-31 (Date would roll it to March).
  const check = new Date(Date.UTC(y, mo - 1, d));
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== mo - 1 || check.getUTCDate() !== d) return null;
  return dt;
}

/** "July 20, 2026" for a valid ISO date, else null. */
export function formatBylineDate(iso) {
  const dt = parseIsoDate(iso);
  if (!dt) return null;
  return dt.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
