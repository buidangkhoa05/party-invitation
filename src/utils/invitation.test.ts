import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCountdown,
  formatCountdownVi,
  LEFT_COUPLET,
  RIGHT_COUPLET,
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

test('couplets match traditional 7-word symmetry from the sketch', () => {
  assert.equal(LEFT_COUPLET.length, 7);
  assert.equal(RIGHT_COUPLET.length, 7);
  assert.equal(LEFT_COUPLET.join(' '), 'Tết đến sum vầy muôn phúc lộc');
  assert.equal(RIGHT_COUPLET.join(' '), 'Xuân về hòa hợp vạn bình an');
});
