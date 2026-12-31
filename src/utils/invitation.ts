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

export const LEFT_COUPLET = ['Tết', 'đến', 'sum', 'vầy', 'muôn', 'phúc', 'lộc'] as const;
export const RIGHT_COUPLET = ['Xuân', 'về', 'hòa', 'hợp', 'vạn', 'bình', 'an'] as const;
