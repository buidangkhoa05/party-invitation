import { useState, type FormEvent } from 'react';
import { buildGuestPath, formatEventTime, validateTenants, type Tenant } from '../utils/tenants';

const field =
  'w-full rounded-lg border border-[#f7cf68]/40 bg-[#320409]/70 px-3 py-2 text-sm text-[#fff5d8] [color-scheme:dark] focus:border-[#ffe287] focus:outline-none';
const button =
  'cursor-pointer rounded-full border border-[#f7cf68]/60 px-4 py-2 text-xs font-medium text-[#fff0c4] hover:bg-[#f7cf68]/15 whitespace-nowrap';

/** Tenant editor. Only shipped with the dev server, which persists to src/data/tenants.json. */
export default function AdminPage() {
  const [tenants, setTenants] = useState<Tenant[] | null>(null);
  const [guests, setGuests] = useState<Record<number, string>>({});
  const [status, setStatus] = useState('');
  const [password, setPassword] = useState('');

  const login = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/__tenants', { headers: { 'X-Admin-Password': encodeURIComponent(password) } });
      if (res.status === 401) return setStatus('Sai mật khẩu.');
      if (!res.ok) throw new Error();
      setStatus('');
      setTenants(await res.json());
    } catch {
      setStatus('Không tải được danh sách tenant.');
    }
  };

  if (!tenants) {
    return (
      <form onSubmit={login} className="mx-auto flex min-h-screen w-full max-w-xs flex-col justify-center gap-3 px-4">
        <label className="text-xs uppercase tracking-wider text-[#fcd97a]">
          Mật khẩu quản trị
          <input
            type="password"
            autoFocus
            className={field}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <button type="submit" className={button}>
          Đăng nhập
        </button>
        <p role="status" className="min-h-5 text-center text-sm text-[#ffb8c5]">
          {status}
        </p>
      </form>
    );
  }

  const update = (index: number, patch: Partial<Tenant>) => {
    setTenants(tenants.map((t, i) => (i === index ? { ...t, ...patch } : t)));
    setStatus('Chưa lưu');
  };

  const save = async (next: Tenant[]) => {
    const checked = validateTenants(next);
    if (checked.ok === false) return setStatus(checked.error);
    const res = await fetch('/__tenants', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'X-Admin-Password': encodeURIComponent(password) },
      body: JSON.stringify(checked.tenants),
    });
    if (!res.ok) return setStatus('Lưu thất bại.');
    setTenants(checked.tenants);
    setStatus('Đã lưu');
  };

  const copy = async (path: string) => {
    await navigator.clipboard.writeText(window.location.origin + path);
    setStatus(`Đã sao chép ${path}`);
  };

  return (
    <main className="mx-auto min-h-screen w-full max-w-2xl px-4 py-8 text-[#fff3d6]">
      <h1 className="font-display text-3xl font-bold text-[#ffe699]">Quản lý thiệp mời</h1>
      <p className="mt-1 text-sm text-[#ffe7b8]/80">Lưu xong, build và deploy lại để khách thấy thay đổi.</p>
      <p role="status" className="my-3 min-h-5 text-sm text-[#ffe37d]">
        {status}
      </p>

      {tenants.map((tenant, i) => {
        const path = buildGuestPath(tenant.slug, guests[i] ?? '');
        return (
          <section key={i} className="mb-4 space-y-3 rounded-xl border border-[#f3c453]/60 bg-[#57080f] p-4">
            <label className="block text-xs uppercase tracking-wider text-[#fcd97a]">
              Mã trên đường dẫn
              <input className={field} value={tenant.slug} onChange={(e) => update(i, { slug: e.target.value })} />
            </label>
            <label className="block text-xs uppercase tracking-wider text-[#fcd97a]">
              Thời gian
              <input
                type="datetime-local"
                className={field}
                value={tenant.datetime}
                onChange={(e) => update(i, { datetime: e.target.value })}
              />
              <span className="normal-case tracking-normal text-[#ffe7b8]/80">{formatEventTime(tenant.datetime)}</span>
            </label>
            <label className="block text-xs uppercase tracking-wider text-[#fcd97a]">
              Địa điểm
              <input className={field} value={tenant.venue} onChange={(e) => update(i, { venue: e.target.value })} />
            </label>

            <div className="flex flex-wrap items-center gap-2 border-t border-[#f7cf68]/25 pt-3">
              <input
                className={`${field} flex-1`}
                placeholder="Tên khách để tạo link riêng"
                maxLength={60}
                value={guests[i] ?? ''}
                onChange={(e) => setGuests({ ...guests, [i]: e.target.value })}
              />
              <button type="button" className={button} onClick={() => copy(path)}>
                Sao chép link
              </button>
              <a className={button} href={path} target="_blank" rel="noreferrer">
                Xem
              </a>
              <button
                type="button"
                className={`${button} !border-[#ff8fa3]/50 !text-[#ffb8c5]`}
                onClick={() => {
                  if (!window.confirm(`Xoá tenant "${tenant.slug}"?`)) return;
                  setTenants(tenants.filter((_, j) => j !== i));
                  setGuests({});
                  setStatus('Chưa lưu');
                }}
              >
                Xoá
              </button>
            </div>
          </section>
        );
      })}

      <div className="flex gap-3">
        <button
          type="button"
          className={button}
          onClick={() => setTenants([...tenants, { slug: '', venue: '', datetime: '2027-01-29T18:00' }])}
        >
          Thêm tenant
        </button>
        <button type="button" className={`${button} !bg-[#d69828] !text-[#2c0905]`} onClick={() => save(tenants)}>
          Lưu
        </button>
      </div>
    </main>
  );
}
