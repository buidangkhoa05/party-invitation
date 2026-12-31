import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPersonalizedUrl,
  computeCountdown,
  DEFAULT_INVITATION,
  formatCountdownVi,
  LEFT_COUPLET,
  parseInvitationQuery,
  RIGHT_COUPLET,
  sanitizeInvitationConfig,
} from './invitation';

test('computeCountdown breaks future duration into days, hours, minutes, and seconds', () => {
  const target = '2027-01-29T18:00:00+07:00';
  const targetMs = Date.parse(target);
  const offsetMs = ((29 * 24 + 4) * 60 + 13) * 60 * 1000 + 11 * 1000;
  const parts = computeCountdown(target, targetMs - offsetMs);

  assert.equal(parts.isPast, false);
  assert.equal(parts.days, 29);
  assert.equal(parts.hours, 4);
  assert.equal(parts.minutes, 13);
  assert.equal(parts.seconds, 11);
  assert.equal(formatCountdownVi(parts), 'Còn 29 ngày 4 giờ 13 phút 11 giây');
});

test('computeCountdown marks past target cleanly', () => {
  const parts = computeCountdown('2027-01-29T18:00:00+07:00', Date.parse('2027-01-30T00:00:00+07:00'));
  assert.equal(parts.isPast, true);
  assert.equal(parts.days, 0);
  assert.equal(parts.hours, 0);
  assert.equal(parts.minutes, 0);
  assert.equal(parts.seconds, 0);
  assert.equal(formatCountdownVi(parts), 'Hân hoan đón chào thời khắc tất niên');
});

test('parseInvitationQuery reads Vietnamese guest name and autostart flag', () => {
  const parsed = parseInvitationQuery('?ten=Minh%20Anh&autostart=1');
  assert.equal(parsed.guestName, 'Minh Anh');
  assert.equal(parsed.autostart, true);

  const empty = parseInvitationQuery('');
  assert.equal(empty.guestName, null);
  assert.equal(empty.autostart, false);
});

test('sanitizeInvitationConfig rejects invalid logo URLs and restores defaults', () => {
  const safe = sanitizeInvitationConfig({
    guestName: '  Hoàng Nam  ',
    logoDataUrl: 'javascript:alert(1)',
    targetIso: 'not-a-date',
  });
  assert.equal(safe.guestName, 'Hoàng Nam');
  assert.equal(safe.logoDataUrl, null);
  assert.equal(safe.targetIso, DEFAULT_INVITATION.targetIso);
  assert.equal(safe.eventTitle, DEFAULT_INVITATION.eventTitle);
});

test('buildPersonalizedUrl encodes Vietnamese name safely and strips old query', () => {
  const url = buildPersonalizedUrl('https://example.com/invite?old=1', 'Ngọc Linh');
  assert.equal(url, 'https://example.com/invite?ten=Ng%E1%BB%8Dc+Linh');
  assert.equal(buildPersonalizedUrl('https://example.com/invite?old=1', '   '), 'https://example.com/invite');
});

test('couplets match traditional 7-word symmetry from the sketch', () => {
  assert.equal(LEFT_COUPLET.length, 7);
  assert.equal(RIGHT_COUPLET.length, 7);
  assert.equal(LEFT_COUPLET.join(' '), 'Tết đến sum vầy muôn phúc lộc');
  assert.equal(RIGHT_COUPLET.join(' '), 'Xuân về hòa hợp vạn bình an');
});
