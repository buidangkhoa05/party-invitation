import {lazy, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import tenantData from './data/tenants.json';
import './index.css';
import {parseRoute, type Tenant} from './utils/tenants';

// The admin page is left out of production builds.
const AdminPage = import.meta.env.DEV ? lazy(() => import('./components/AdminPage.tsx')) : null;

function Root() {
  const route = parseRoute(window.location.pathname, window.location.search);

  if (route.kind === 'admin' && AdminPage) {
    return (
      <Suspense fallback={null}>
        <AdminPage />
      </Suspense>
    );
  }

  const tenant = route.kind === 'invite' ? (tenantData as Tenant[]).find((t) => t.slug === route.slug) : undefined;
  if (route.kind !== 'invite' || !tenant) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-center">
        <p className="font-display text-2xl text-[#ffe699]">Không tìm thấy thiệp mời</p>
      </main>
    );
  }

  return <App tenant={tenant} guestName={route.guestName} />;
}

createRoot(document.getElementById('root')!).render(<Root />);
