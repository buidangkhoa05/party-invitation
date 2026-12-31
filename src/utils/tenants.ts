import { DEFAULT_INVITATION, type InvitationConfig } from './invitation';

export interface Tenant {
  slug: string;
  venue: string;
  /** Local event time in Vietnam, "YYYY-MM-DDTHH:mm" */
  datetime: string;
}

export type Route =
  | { kind: 'admin' }
  | { kind: 'invite'; slug: string; guestName: string }
  | { kind: 'notFound' };

export function parseRoute(pathname: string, search = ''): Route {
  let parts: string[];
  try {
    parts = pathname.split('/').filter(Boolean).map(decodeURIComponent);
  } catch {
    return { kind: 'notFound' };
  }
  if (parts.length === 1 && parts[0] === 'admin') return { kind: 'admin' };
  if (parts.length < 1 || parts.length > 2 || parts[0] === 'admin') return { kind: 'notFound' };
  const name = new URLSearchParams(search).get('name') || (parts[1] ?? '');
  return { kind: 'invite', slug: parts[0], guestName: name.trim().slice(0, 60) };
}

export function buildGuestPath(slug: string, guestName: string): string {
  const name = guestName.trim().slice(0, 60);
  return name ? `/${slug}/${encodeURIComponent(name)}` : `/${slug}`;
}

const DATETIME = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/;
const WEEKDAYS = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];

export function formatEventTime(datetime: string): string {
  const match = DATETIME.exec(datetime);
  if (!match) return '';
  const [, year, month, day, hour, minute] = match;
  const weekday = WEEKDAYS[new Date(Date.UTC(+year, +month - 1, +day)).getUTCDay()];
  return `${hour}:${minute}, ${weekday} ${day}/${month}/${year}`;
}

export function tenantInvitation(tenant: Tenant, guestName: string): InvitationConfig {
  return {
    ...DEFAULT_INVITATION,
    guestName,
    venue: tenant.venue,
    dateTimeDisplay: formatEventTime(tenant.datetime),
    targetIso: `${tenant.datetime}:00+07:00`,
  };
}

export function validateTenants(raw: unknown): { ok: true; tenants: Tenant[] } | { ok: false; error: string } {
  if (!Array.isArray(raw)) return { ok: false, error: 'Dữ liệu phải là danh sách tenant.' };
  const seen = new Set<string>();
  const tenants: Tenant[] = [];
  for (const item of raw) {
    const { slug, venue, datetime } = (item ?? {}) as Record<string, unknown>;
    if (typeof slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      return { ok: false, error: 'Mã chỉ gồm chữ thường không dấu, số và dấu gạch nối.' };
    }
    if (slug === 'admin') return { ok: false, error: 'Không được dùng mã "admin".' };
    if (seen.has(slug)) return { ok: false, error: `Mã "${slug}" bị trùng.` };
    if (typeof venue !== 'string' || !venue.trim()) return { ok: false, error: `"${slug}" chưa có địa điểm.` };
    if (typeof datetime !== 'string' || !DATETIME.test(datetime) || Number.isNaN(Date.parse(datetime))) {
      return { ok: false, error: `"${slug}" chưa có thời gian hợp lệ.` };
    }
    seen.add(slug);
    tenants.push({ slug, venue: venue.trim().slice(0, 120), datetime });
  }
  return { ok: true, tenants };
}
