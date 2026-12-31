import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import { isAdminPassword } from './admin-auth';
import { validateTenants } from './src/utils/tenants';

/** Dev-server only: lets the /admin page read and save src/data/tenants.json. */
export function tenantsPlugin(): Plugin {
  const file = path.resolve(__dirname, 'src/data/tenants.json');
  return {
    name: 'tenants-admin-api',
    apply: 'serve',
    // Saving must not reload the admin page; the next page load still reads the new file.
    handleHotUpdate(ctx) {
      if (path.resolve(ctx.file) === file) return [];
    },
    configureServer(server) {
      server.middlewares.use('/__tenants', (req, res) => {
        const reply = (status: number, body: string) => {
          res.statusCode = status;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(body);
        };
        if (!isAdminPassword(req.headers['x-admin-password'])) {
          return reply(401, JSON.stringify({ error: 'Sai mật khẩu.' }));
        }
        if (req.method === 'GET') return reply(200, fs.readFileSync(file, 'utf8'));
        if (req.method !== 'PUT' || !req.headers['content-type']?.startsWith('application/json')) {
          return reply(405, JSON.stringify({ error: 'Không hỗ trợ.' }));
        }
        const chunks: Buffer[] = [];
        req.on('data', (chunk: Buffer) => chunks.push(chunk));
        req.on('end', () => {
          let raw: unknown;
          try {
            raw = JSON.parse(Buffer.concat(chunks).toString('utf8'));
          } catch {
            return reply(400, JSON.stringify({ error: 'JSON không hợp lệ.' }));
          }
          const result = validateTenants(raw);
          if (result.ok === false) return reply(400, JSON.stringify({ error: result.error }));
          fs.writeFileSync(file, JSON.stringify(result.tenants, null, 2) + '\n');
          reply(200, JSON.stringify(result.tenants));
        });
      });
    },
  };
}
