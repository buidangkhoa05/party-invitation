import { DEFAULT_INVITATION, type InvitationConfig } from './invitation';

export interface Tenant {
  slug: string;
  venue: string;
  /** Local event time in Vietnam, "YYYY-MM-DDTHH:mm" */
  datetime: string;
  /** Optional data: URL; the default emblem is used when absent */
  logo?: string;
  /** Optional YouTube video id; the default song is used when absent */
  music?: string;
  /** Optional second to start the song from */
  musicStart?: number;
}

/** Default song: "Mot Nam Moi Binh An" by Son Tung M-TP */
export const DEFAULT_MUSIC = 'e6RPuBcpsko';
/** Where the chorus begins in the default song */
export const DEFAULT_MUSIC_START = 52;

export const tenantMusicStart = (tenant: Tenant) =>
  tenant.musicStart ?? (tenant.music && tenant.music !== DEFAULT_MUSIC ? 0 : DEFAULT_MUSIC_START);

export const tenantMusic = (tenant: Tenant) => tenant.music ?? DEFAULT_MUSIC;

/** Accepts a youtube.com, music.youtube.com or youtu.be link, or a bare video id. */
export function parseYouTubeId(input: string): string | null {
  const text = input.trim();
  const isId = (id: string | null) => (id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null);
  if (isId(text)) return text;
  try {
    const url = new URL(text);
    if (url.protocol !== 'https:') return null;
    if (url.hostname === 'youtu.be') return isId(url.pathname.slice(1));
    if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com'].includes(url.hostname)) {
      return isId(url.searchParams.get('v'));
    }
    return null;
  } catch {
    return null;
  }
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
const LOGO = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/;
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
    logoDataUrl: tenant.logo ?? null,
  };
}

export function validateTenants(raw: unknown): { ok: true; tenants: Tenant[] } | { ok: false; error: string } {
  if (!Array.isArray(raw)) return { ok: false, error: 'Dữ liệu phải là danh sách tenant.' };
  const seen = new Set<string>();
  const tenants: Tenant[] = [];
  for (const item of raw) {
    const { slug, venue, datetime, logo, music, musicStart } = (item ?? {}) as Record<string, unknown>;
    if (typeof slug !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
      return { ok: false, error: 'Mã chỉ gồm chữ thường không dấu, số và dấu gạch nối.' };
    }
    if (slug === 'admin') return { ok: false, error: 'Không được dùng mã "admin".' };
    if (seen.has(slug)) return { ok: false, error: `Mã "${slug}" bị trùng.` };
    if (typeof venue !== 'string' || !venue.trim()) return { ok: false, error: `"${slug}" chưa có địa điểm.` };
    if (typeof datetime !== 'string' || !DATETIME.test(datetime) || Number.isNaN(Date.parse(datetime))) {
      return { ok: false, error: `"${slug}" chưa có thời gian hợp lệ.` };
    }
    if (logo !== undefined && !(typeof logo === 'string' && LOGO.test(logo) && logo.length <= 300_000)) {
      return { ok: false, error: `Logo của "${slug}" không hợp lệ hoặc quá lớn.` };
    }
    const musicId = typeof music === 'string' && music.trim() ? parseYouTubeId(music) : null;
    if (music !== undefined && music !== '' && !musicId) {
      return { ok: false, error: `Link nhạc của "${slug}" không phải link YouTube.` };
    }
    const startOk = musicStart === undefined || (Number.isInteger(musicStart) && +(musicStart as number) >= 0 && +(musicStart as number) <= 3600);
    if (!startOk) return { ok: false, error: `Giây bắt đầu của "${slug}" phải từ 0 đến 3600.` };
    seen.add(slug);
    tenants.push({ slug, venue: venue.trim().slice(0, 120), datetime, ...(logo ? { logo } : {}), ...(musicId ? { music: musicId } : {}),
      ...(musicStart !== undefined ? { musicStart: musicStart as number } : {}) });
  }
  return { ok: true, tenants };
}
