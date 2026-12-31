export interface InvitationConfig {
  guestName: string;
  eventTitle: string;
  lunarSubtitle: string;
  message: string;
  dateTimeDisplay: string;
  targetIso: string;
  venue: string;
  blessingLine: string;
  logoDataUrl: string | null;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export const STORAGE_KEY = 'tet_2027_invitation_v1';

export const DEFAULT_INVITATION: InvitationConfig = {
  guestName: '',
  eventTitle: 'Tiệc Tất Niên',
  lunarSubtitle: 'Bính Ngọ 2026 · Đón Đinh Mùi 2027',
  message: 'Đến chung vui, ôn lại một năm đã qua và cùng nâng ly đón xuân mới.',
  dateTimeDisplay: '18:00, thứ Sáu 29/01/2027',
  targetIso: '2027-01-29T18:00:00+07:00',
  venue: '[Tên nhà hàng, địa chỉ]',
  blessingLine: 'Rồng phụng sum vầy · Vạn sự như ý',
  logoDataUrl: null,
};

export function computeCountdown(targetIso: string, nowMs: number = Date.now()): CountdownParts {
  const targetMs = Date.parse(targetIso);
  if (Number.isNaN(targetMs)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }

  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isPast: false };
}

export function formatCountdownVi(parts: CountdownParts): string {
  if (parts.isPast) {
    return 'Hân hoan đón chào thời khắc tất niên';
  }
  return `Còn ${parts.days} ngày ${parts.hours} giờ ${parts.minutes} phút ${parts.seconds} giây`;
}

export function parseInvitationQuery(search: string): { guestName: string | null; autostart: boolean } {
  const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
  const rawName = params.get('ten') ?? params.get('guest') ?? '';
  const cleanedName = rawName.trim().slice(0, 60);
  const autostart = params.get('autostart') === '1' || params.get('open') === '1';

  return {
    guestName: cleanedName.length > 0 ? cleanedName : null,
    autostart,
  };
}

export function sanitizeInvitationConfig(
  raw: Partial<InvitationConfig> | null | undefined,
): InvitationConfig {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_INVITATION };
  }

  const safeString = (val: unknown, fallback: string, maxLen: number) => {
    if (typeof val !== 'string') return fallback;
    const trimmed = val.trim();
    return trimmed.slice(0, maxLen);
  };

  const validLogo =
    typeof raw.logoDataUrl === 'string' && raw.logoDataUrl.startsWith('data:image/')
      ? raw.logoDataUrl
      : null;

  return {
    guestName: safeString(raw.guestName, DEFAULT_INVITATION.guestName, 60),
    eventTitle: safeString(raw.eventTitle, DEFAULT_INVITATION.eventTitle, 60) || DEFAULT_INVITATION.eventTitle,
    lunarSubtitle:
      safeString(raw.lunarSubtitle, DEFAULT_INVITATION.lunarSubtitle, 80) || DEFAULT_INVITATION.lunarSubtitle,
    message: safeString(raw.message, DEFAULT_INVITATION.message, 220) || DEFAULT_INVITATION.message,
    dateTimeDisplay:
      safeString(raw.dateTimeDisplay, DEFAULT_INVITATION.dateTimeDisplay, 80) ||
      DEFAULT_INVITATION.dateTimeDisplay,
    targetIso:
      typeof raw.targetIso === 'string' && !Number.isNaN(Date.parse(raw.targetIso))
        ? raw.targetIso
        : DEFAULT_INVITATION.targetIso,
    venue: safeString(raw.venue, DEFAULT_INVITATION.venue, 120) || DEFAULT_INVITATION.venue,
    blessingLine:
      safeString(raw.blessingLine, DEFAULT_INVITATION.blessingLine, 100) || DEFAULT_INVITATION.blessingLine,
    logoDataUrl: validLogo,
  };
}

export function buildPersonalizedUrl(originAndPath: string, guestName: string): string {
  const base = originAndPath.split('?')[0] ?? originAndPath;
  const cleaned = guestName.trim().slice(0, 60);
  if (!cleaned) {
    return base;
  }
  const params = new URLSearchParams({ ten: cleaned });
  return `${base}?${params.toString()}`;
}

export function isoToDatetimeLocalValue(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '2027-01-29T18:00';
  }
  const pad = (n: number) => String(n).padStart(2, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hour = pad(date.getHours());
  const minute = pad(date.getMinutes());
  return `${year}-${month}-${day}T${hour}:${minute}`;
}

export const LEFT_COUPLET = ['Tết', 'đến', 'sum', 'vầy', 'muôn', 'phúc', 'lộc'] as const;
export const RIGHT_COUPLET = ['Xuân', 'về', 'hòa', 'hợp', 'vạn', 'bình', 'an'] as const;
