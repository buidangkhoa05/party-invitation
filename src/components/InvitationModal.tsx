import { useState, useEffect, useRef } from 'react';
import { X, Link2, Check, RotateCcw, Upload, Trash2 } from 'lucide-react';
import {
  buildPersonalizedUrl,
  DEFAULT_INVITATION,
  InvitationConfig,
  isoToDatetimeLocalValue,
} from '../utils/invitation';

interface InvitationModalProps {
  open: boolean;
  config: InvitationConfig;
  onClose: () => void;
  onSave: (next: InvitationConfig) => void;
}

export function InvitationModal({ open, config, onClose, onSave }: InvitationModalProps) {
  const [draft, setDraft] = useState<InvitationConfig>(config);
  const [targetLocal, setTargetLocal] = useState<string>(isoToDatetimeLocalValue(config.targetIso));
  const [copied, setCopied] = useState(false);
  const [logoError, setLogoError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setDraft(config);
      setTargetLocal(isoToDatetimeLocalValue(config.targetIso));
      setCopied(false);
      setLogoError(null);
    }
  }, [open, config]);

  if (!open) return null;

  const personalizedUrl =
    typeof window !== 'undefined'
      ? buildPersonalizedUrl(`${window.location.origin}${window.location.pathname}`, draft.guestName)
      : '';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(personalizedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setLogoError('Vui lòng chọn tệp hình ảnh (PNG, JPG, WebP, SVG).');
      return;
    }
    if (file.size > 1_500_000) {
      setLogoError('Dung lượng ảnh tối đa 1.5 MB.');
      return;
    }
    setLogoError(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setDraft((prev) => ({ ...prev, logoDataUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedDate = new Date(targetLocal);
    const nextIso = Number.isNaN(parsedDate.getTime()) ? draft.targetIso : parsedDate.toISOString();
    onSave({
      ...draft,
      targetIso: nextIso,
    });
    onClose();
  };

  const handleReset = () => {
    setDraft({ ...DEFAULT_INVITATION });
    setTargetLocal(isoToDatetimeLocalValue(DEFAULT_INVITATION.targetIso));
    setLogoError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e0206]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[16px] border-2 border-[#f3c453]/80 bg-gradient-to-b from-[#690b15] to-[#46060d] p-6 text-[#fff3d6] shadow-[0_28px_72px_rgba(0,0,0,0.7)]">
        <div className="mb-5 flex items-center justify-between gap-4 border-b border-[#f7cf68]/30 pb-3.5">
          <div>
            <h2 id="customizer-title" className="font-display text-2xl font-bold text-[#ffe699]">
              Tùy chỉnh thiệp mời
            </h2>
            <p className="mt-0.5 text-xs text-[#ffe7b8]/75">
              Thông tin sẽ được lưu ngay trên trình duyệt của bạn.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng tùy chỉnh"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#f7cf68]/40 text-[#ffe6a3] transition-colors hover:bg-[#f7cf68]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffe699]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div>
            <label htmlFor="cfg-guest" className="mb-1 block text-xs font-medium uppercase tracking-wider text-[#fcd97a]">
              Tên khách mời (Anh/Chị)
            </label>
            <input
              id="cfg-guest"
              type="text"
              maxLength={60}
              value={draft.guestName}
              onChange={(e) => setDraft({ ...draft, guestName: e.target.value })}
              placeholder="Ví dụ: Minh Anh, Gia đình anh Khoa..."
              className="w-full rounded-lg border border-[#f7cf68]/40 bg-[#320409]/70 px-3.5 py-2 text-[#fff5d8] placeholder:text-[#ffe5b4]/35 focus:border-[#ffe287] focus:outline-none focus:ring-1 focus:ring-[#ffe287]"
            />
          </div>

          {/* Share personalized link */}
          <div className="rounded-lg border border-[#f7cf68]/25 bg-[#36050a]/60 p-3">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[#fcd97a]">
                  Đường dẫn mời riêng
                </p>
                <p className="mt-0.5 truncate text-xs text-[#ffe8be]/80" title={personalizedUrl}>
                  {personalizedUrl}
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#f7cf68]/60 bg-[#7c0f1b] px-3 py-1.5 text-xs font-medium text-[#fff0c4] transition-colors hover:bg-[#991423] whitespace-nowrap"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#7ef2a6]" /> : <Link2 className="h-3.5 w-3.5" />}
                {copied ? 'Đã sao chép' : 'Sao chép'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cfg-datetime" className="mb-1 block text-xs font-medium uppercase tracking-wider text-[#fcd97a]">
                Thời gian hiển thị
              </label>
              <input
                id="cfg-datetime"
                type="text"
                maxLength={80}
                value={draft.dateTimeDisplay}
                onChange={(e) => setDraft({ ...draft, dateTimeDisplay: e.target.value })}
                className="w-full rounded-lg border border-[#f7cf68]/40 bg-[#320409]/70 px-3.5 py-2 text-[#fff5d8] focus:border-[#ffe287] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cfg-target" className="mb-1 block text-xs font-medium uppercase tracking-wider text-[#fcd97a]">
                Mốc đếm ngược
              </label>
              <input
                id="cfg-target"
                type="datetime-local"
                value={targetLocal}
                onChange={(e) => setTargetLocal(e.target.value)}
                className="w-full rounded-lg border border-[#f7cf68]/40 bg-[#320409]/70 px-3.5 py-2 text-[#fff5d8] [color-scheme:dark] focus:border-[#ffe287] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cfg-venue" className="mb-1 block text-xs font-medium uppercase tracking-wider text-[#fcd97a]">
              Địa điểm
            </label>
            <input
              id="cfg-venue"
              type="text"
              maxLength={120}
              value={draft.venue}
              onChange={(e) => setDraft({ ...draft, venue: e.target.value })}
              placeholder="Tên nhà hàng, địa chỉ cụ thể..."
              className="w-full rounded-lg border border-[#f7cf68]/40 bg-[#320409]/70 px-3.5 py-2 text-[#fff5d8] focus:border-[#ffe287] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cfg-message" className="mb-1 block text-xs font-medium uppercase tracking-wider text-[#fcd97a]">
              Lời mời
            </label>
            <textarea
              id="cfg-message"
              rows={2}
              maxLength={220}
              value={draft.message}
              onChange={(e) => setDraft({ ...draft, message: e.target.value })}
              className="w-full rounded-lg border border-[#f7cf68]/40 bg-[#320409]/70 px-3.5 py-2 text-[#fff5d8] focus:border-[#ffe287] focus:outline-none resize-none"
            />
          </div>

          {/* Host Logo Upload */}
          <div>
            <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#fcd97a]">
              Biểu trưng / Logo trên thiệp
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="sr-only"
                id="cfg-logo-upload"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#f7cf68]/45 bg-[#3a050b] px-3 py-1.5 text-xs text-[#ffeec2] hover:bg-[#4e0911]"
              >
                <Upload className="h-3.5 w-3.5" />
                Tải logo lên
              </button>
              {draft.logoDataUrl && (
                <button
                  type="button"
                  onClick={() => setDraft({ ...draft, logoDataUrl: null })}
                  className="flex cursor-pointer items-center gap-1 rounded-lg border border-[#ff8fa3]/40 px-3 py-1.5 text-xs text-[#ffb8c5] hover:bg-[#ff8fa3]/10"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Dùng lại ấn Tết
                </button>
              )}
              {logoError && <span className="text-xs text-[#ff9ea8]">{logoError}</span>}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[#f7cf68]/30 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#f7cf68]/35 px-3.5 py-2 text-xs text-[#ffe8be] transition-colors hover:bg-[#f7cf68]/10 whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Mặc định
            </button>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-[#f7cf68]/40 px-4 py-2 text-xs font-medium text-[#ffe8be] hover:bg-[#f7cf68]/10 whitespace-nowrap"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="cursor-pointer rounded-full border border-[#fff2c2] bg-gradient-to-b from-[#f8cf60] to-[#cf8c1d] px-5 py-2 text-xs font-semibold text-[#31060b] shadow-[0_6px_18px_rgba(245,190,65,0.35)] transition-transform hover:scale-[1.02] whitespace-nowrap"
              >
                Lưu thay đổi
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
