import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const temp = await mkdtemp(join(tmpdir(), 'birthday-wish-smoke-'));
const port = 18765;
const base = 'http://127.0.0.1:' + port;
const password = 'SmokeTestPassword_OnlyForCI_2026';
const child = spawn(process.execPath, ['server.mjs'], {
  cwd: root,
  env: { ...process.env, HOST: '127.0.0.1', PORT: String(port), ADMIN_PASSWORD: password,
    DATA_DIR: join(temp, 'data'), UPLOAD_DIR: join(temp, 'uploads'), PUBLIC_URL: base + '/' },
  stdio: 'ignore'
});
const pause = ms => new Promise(resolvePause => setTimeout(resolvePause, ms));
async function request(path, options) { return fetch(base + path, options); }
try {
  let ready = false;
  for (let i = 0; i < 50; i++) {
    try { const r = await request('/api/health'); if (r.ok) { ready = true; break; } } catch {}
    await pause(200);
  }
  if (!ready) throw new Error('Server did not become ready.');
  const home = await request('/');
  if (!home.ok || !(await home.text()).includes('id="stage"')) throw new Error('Public homepage did not load.');
  const hiddenServer = await request('/server.mjs');
  if (hiddenServer.status !== 404) throw new Error('Server source file should not be public.');
  const denied = await request('/api/admin/config');
  if (denied.status !== 401) throw new Error('Admin config should require login.');
  const login = await request('/api/admin/login', {
    method: 'POST', headers: { Origin: base, 'Content-Type': 'application/json' },
    body: JSON.stringify({ password })
  });
  if (!login.ok) throw new Error('Admin login failed: ' + login.status);
  const cookie = (login.headers.get('set-cookie') || '').split(';')[0];
  if (!cookie) throw new Error('Admin session cookie missing.');
  const auth = { Cookie: cookie };
  const configResponse = await request('/api/admin/config', { headers: auth });
  if (!configResponse.ok) throw new Error('Cannot load admin configuration.');
  const config = await configResponse.json();
  config.greeting = '线上后台冒烟测试成功';
  const png = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/G0sAAAAASUVORK5CYII=';
  const upload = await request('/api/admin/upload', {
    method: 'POST', headers: { ...auth, Origin: base, 'Content-Type': 'application/json' },
    body: JSON.stringify({ kind: 'photo', dataUrl: 'data:image/png;base64,' + png })
  });
  if (!upload.ok) throw new Error('Image upload failed: ' + upload.status + ' ' + await upload.text());
  const uploaded = await upload.json();
  config.photos = [uploaded.url];
  const save = await request('/api/admin/config', {
    method: 'PUT', headers: { ...auth, Origin: base, 'Content-Type': 'application/json' },
    body: JSON.stringify(config)
  });
  if (!save.ok) throw new Error('Saving admin config failed.');
  const publicConfig = await request('/birthday-config.js');
  const script = await publicConfig.text();
  if (!script.includes('线上后台冒烟测试成功') || !script.includes(uploaded.url) || !script.includes('BIRTHDAY_SERVER_MODE = true')) {
    throw new Error('Public page config did not update.');
  }
  const image = await request(uploaded.url);
  if (!image.ok || image.headers.get('content-type') !== 'image/png') throw new Error('Uploaded image was not served.');
  const qr = await request('/api/admin/qr.svg', { headers: auth });
  if (!qr.ok || !(await qr.text()).includes('<svg')) throw new Error('QR code generation failed.');
  const adminPage = await request('/admin');
  if (adminPage.status !== 200 && adminPage.status !== 302) throw new Error('Admin page route failed.');
  console.log('PASS: public page, admin authentication, image upload, saved config, public media and QR code.');
} finally {
  child.kill('SIGTERM');
  await pause(200);
  await rm(temp, { recursive: true, force: true });
}
