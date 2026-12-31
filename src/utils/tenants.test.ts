import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGuestPath,
  DEFAULT_MUSIC,
  formatEventTime,
  parseRoute,
  parseYouTubeId,
  tenantInvitation,
  tenantMusic,
  tenantMusicStart,
  validateTenants,
} from './tenants';

const tenant = { slug: 'topicus', venue: 'Nhà hàng Sen', datetime: '2027-01-29T18:00' };

test('parseRoute separates admin, tenant and guest', () => {
  assert.deepEqual(parseRoute('/admin'), { kind: 'admin' });
  assert.deepEqual(parseRoute('/admin/'), { kind: 'admin' });
  assert.deepEqual(parseRoute('/topicus'), { kind: 'invite', slug: 'topicus', guestName: '' });
  assert.deepEqual(parseRoute('/topicus/Minh%20Anh'), { kind: 'invite', slug: 'topicus', guestName: 'Minh Anh' });
  assert.deepEqual(parseRoute('/'), { kind: 'notFound' });
  assert.deepEqual(parseRoute('/a/b/c'), { kind: 'notFound' });
  assert.deepEqual(parseRoute('/topicus/%E0%A4%A'), { kind: 'notFound' });
});

test('buildGuestPath round-trips Vietnamese names, including dots and slashes', () => {
  for (const name of ['Ngọc Linh', 'Mr. A', 'Anh/Chị Lan', '']) {
    assert.deepEqual(parseRoute(buildGuestPath('topicus', name)), { kind: 'invite', slug: 'topicus', guestName: name });
  }
});

test('formatEventTime writes the Vietnamese weekday regardless of machine timezone', () => {
  assert.equal(formatEventTime('2027-01-29T18:00'), '18:00, thứ Sáu 29/01/2027');
  assert.equal(formatEventTime('2027-01-31T09:05'), '09:05, Chủ nhật 31/01/2027');
});

test('tenantInvitation applies time, venue and guest to the default card', () => {
  const card = tenantInvitation(tenant, 'Lan');
  assert.equal(card.venue, 'Nhà hàng Sen');
  assert.equal(card.guestName, 'Lan');
  assert.equal(card.dateTimeDisplay, '18:00, thứ Sáu 29/01/2027');
  assert.equal(card.targetIso, '2027-01-29T18:00:00+07:00');
});

test('validateTenants rejects bad, reserved or duplicate tenants', () => {
  assert.deepEqual(validateTenants([tenant]), { ok: true, tenants: [tenant] });
  for (const bad of [
    [{ ...tenant, slug: 'Có Dấu' }],
    [{ ...tenant, slug: 'admin' }],
    [tenant, tenant],
    [{ ...tenant, venue: '  ' }],
    [{ ...tenant, datetime: 'mai' }],
    'not a list',
  ]) {
    assert.equal(validateTenants(bad).ok, false);
  }
});

test('parseRoute also takes any guest name from ?name=', () => {
  assert.deepEqual(parseRoute('/topicus', '?name=Anh%20Khoa'), { kind: 'invite', slug: 'topicus', guestName: 'Anh Khoa' });
  assert.deepEqual(parseRoute('/topicus/Lan', '?name=Khoa'), { kind: 'invite', slug: 'topicus', guestName: 'Khoa' });
  assert.deepEqual(parseRoute('/topicus/Lan', '?autostart=1'), { kind: 'invite', slug: 'topicus', guestName: 'Lan' });
});

test('tenant logo is optional, falls back to the default and only accepts small raster images', () => {
  const logo = 'data:image/png;base64,iVBORw0KGgo=';
  assert.equal(tenantInvitation(tenant, '').logoDataUrl, null);
  assert.equal(tenantInvitation({ ...tenant, logo }, '').logoDataUrl, logo);
  assert.deepEqual(validateTenants([{ ...tenant, logo }]), { ok: true, tenants: [{ ...tenant, logo }] });
  for (const bad of ['javascript:alert(1)', 'https://x.test/a.png', `data:image/png;base64,${'A'.repeat(300_000)}`, 5]) {
    assert.equal(validateTenants([{ ...tenant, logo: bad }]).ok, false);
  }
});

test('parseYouTubeId accepts YouTube and YouTube Music links only', () => {
  for (const link of [
    'https://music.youtube.com/watch?v=e6RPuBcpsko&si=M5vx2SARgHLaUr9R&drli=1',
    'https://www.youtube.com/watch?v=e6RPuBcpsko',
    'https://youtu.be/e6RPuBcpsko?t=3',
    ' e6RPuBcpsko ',
  ]) {
    assert.equal(parseYouTubeId(link), 'e6RPuBcpsko');
  }
  for (const bad of ['', 'https://evil.test/watch?v=e6RPuBcpsko', 'javascript:alert(1)', 'https://youtu.be/short']) {
    assert.equal(parseYouTubeId(bad), null);
  }
});

test('tenant music is optional, falls back to the default song and is stored as an id', () => {
  const music = 'https://youtu.be/dQw4w9WgXcQ';
  assert.deepEqual(validateTenants([{ ...tenant, music }]), { ok: true, tenants: [{ ...tenant, music: 'dQw4w9WgXcQ' }] });
  assert.equal(validateTenants([{ ...tenant, music: 'nhạc hay' }]).ok, false);
  assert.equal(tenantMusic(tenant), DEFAULT_MUSIC);
  assert.equal(tenantMusic({ ...tenant, music: 'dQw4w9WgXcQ' }), 'dQw4w9WgXcQ');
});

test('music starts at the chorus for the default song and at the configured second otherwise', () => {
  assert.equal(tenantMusicStart(tenant), 52);
  assert.equal(tenantMusicStart({ ...tenant, music: 'dQw4w9WgXcQ' }), 0);
  assert.equal(tenantMusicStart({ ...tenant, musicStart: 0 }), 0);
  assert.deepEqual(validateTenants([{ ...tenant, musicStart: 30 }]), { ok: true, tenants: [{ ...tenant, musicStart: 30 }] });
  for (const musicStart of [-1, 1.5, 99999, '30']) {
    assert.equal(validateTenants([{ ...tenant, musicStart }]).ok, false);
  }
});
