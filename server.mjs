import http from 'node:http';
import { readFile, writeFile, mkdir, stat, rename } from 'node:fs/promises';
import { resolve, extname, basename, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto';
import vm from 'node:vm';
import QRCode from 'qrcode';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));
const DATA_DIR = resolve(process.env.DATA_DIR || resolve(ROOT, 'data'));
const UPLOAD_DIR = resolve(process.env.UPLOAD_DIR || resolve(ROOT, 'uploads'));
const CONFIG_FILE = resolve(DATA_DIR, 'config.json');
const PORT = Number(process.env.PORT || 8000);
const HOST = process.env.HOST || '0.0.0.0';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
const COOKIE_SECURE = process.env.COOKIE_SECURE === '1';
const SESSION_MS = 12 * 60 * 60 * 1000;
const MAX_JSON = 16 * 1024 * 1024;
const sessions = new Map();
const attempts = new Map();

if (ADMIN_PASSWORD.length < 12) {
  console.error('请先设置 ADMIN_PASSWORD，长度至少 12 位。');
  process.exit(1);
}
await mkdir(DATA_DIR, { recursive: true });
await mkdir(UPLOAD_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon'
};
async function readDefaultConfig() {
  const source = await readFile(resolve(ROOT, 'birthday-config.js'), 'utf8');
  const sandbox = { window: {} };
  new vm.Script(source, { filename: 'birthday-config.js' }).runInNewContext(sandbox, { timeout: 1000 });
  return sandbox.window.BIRTHDAY_CONFIG || {};
}
function textValue(value, fallback, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : fallback;
}
function validMedia(value) {
  return typeof value === 'string' && (
    /^\/uploads\/[a-zA-Z0-9_-]+\.(?:webp|png|jpe?g|avif)$/i.test(value) ||
    /^\.\/photos\/[a-zA-Z0-9_-]+\.(?:png|jpe?g|webp|gif|avif)$/i.test(value)
  );
}
function sanitizeConfig(input, fallback = {}) {
  const v = input && typeof input === 'object' ? input : {};
  const d = fallback || {};
  return {
    recipient: textValue(v.recipient, d.recipient || '最特别的你', 24) || '最特别的你',
    age: textValue(v.age, d.age || '18', 3),
    greeting: textValue(v.greeting, d.greeting || '', 300),
    letter: textValue(v.letter, d.letter || '', 2000),
    dateLabel: textValue(v.dateLabel, d.dateLabel || 'HAPPY BIRTHDAY', 60),
    lockDate: textValue(v.lockDate, d.lockDate || '生日当天', 60),
    sender: textValue(v.sender, d.sender || '给你写信的人', 40),
    ticket: textValue(v.ticket, d.ticket || 'YOU ❤️ ME', 40),
    photos: Array.isArray(v.photos) ? v.photos.slice(0, 21).filter(validMedia) : (d.photos || []),
    wallpaper: validMedia(v.wallpaper) ? v.wallpaper : '',
    cakePhoto: validMedia(v.cakePhoto) ? v.cakePhoto : '',
    mapImage: validMedia(v.mapImage) ? v.mapImage : '',
    places: Array.isArray(v.places) && v.places.length === 6
      ? v.places.map((p, i) => ({
          name: textValue(p?.name, d.places?.[i]?.name || ('第' + (i + 1) + '站'), 30),
          note: textValue(p?.note, d.places?.[i]?.note || '', 120),
          x: Number.isFinite(Number(p?.x)) ? Math.max(40, Math.min(1408, Number(p.x))) : (d.places?.[i]?.x || 100),
          y: Number.isFinite(Number(p?.y)) ? Math.max(40, Math.min(1046, Number(p.y))) : (d.places?.[i]?.y || 100)
        }))
      : (d.places || [])
  };
}
const DEFAULT_CONFIG = sanitizeConfig(await readDefaultConfig());
async function loadConfig() {
  try { return sanitizeConfig(JSON.parse(await readFile(CONFIG_FILE, 'utf8')), DEFAULT_CONFIG); }
  catch (error) { if (error.code !== 'ENOENT') throw error; return DEFAULT_CONFIG; }
}
async function saveConfig(input) {
  const config = sanitizeConfig(input, DEFAULT_CONFIG);
  const temp = CONFIG_FILE + '.tmp';
  await writeFile(temp, JSON.stringify(config, null, 2), { mode: 0o640 });
  await rename(temp, CONFIG_FILE);
  return config;
}
function send(res, status, body, type = 'application/json; charset=utf-8', headers = {}) {
  res.writeHead(status, {
    'Content-Type': type, 'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer', 'X-Frame-Options': 'DENY',
    'Cache-Control': 'no-store', ...headers
  });
  res.end(body);
}
function json(res, status, value, headers = {}) {
  send(res, status, JSON.stringify(value), 'application/json; charset=utf-8', headers);
}
function readBody(req, limit = MAX_JSON) {
  return new Promise((resolveBody, reject) => {
    const chunks = []; let size = 0, tooLarge = false;
    req.on('data', chunk => {
      size += chunk.length;
      if (size > limit) { tooLarge = true; chunks.length = 0; }
      else if (!tooLarge) chunks.push(chunk);
    });
    req.on('end', () => tooLarge ? reject(Object.assign(new Error('上传内容过大'), { status: 413 })) : resolveBody(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
async function readJson(req, limit = MAX_JSON) {
  try { return JSON.parse((await readBody(req, limit)).toString('utf8')); }
  catch (error) { if (error.status) throw error; throw Object.assign(new Error('请求内容不是有效 JSON'), { status: 400 }); }
}
function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin || !req.headers.host) return false;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}
function cookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) { try { out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim()); } catch {} }
  }
  return out;
}
function sessionToken(req) {
  const token = cookies(req).birthday_admin;
  const expires = token && sessions.get(token);
  if (!expires || expires < Date.now()) { if (token) sessions.delete(token); return ''; }
  return token;
}
function requireAuth(req, res) {
  if (sessionToken(req)) return true;
  json(res, 401, { error: '登录已过期，请重新登录。' });
  return false;
}
function cookieHeader(value, maxAge) {
  return 'birthday_admin=' + value + '; HttpOnly; SameSite=Strict; Path=/; Max-Age=' + maxAge + (COOKIE_SECURE ? '; Secure' : '');
}
function publicUrl(req) {
  if (process.env.PUBLIC_URL) return new URL(process.env.PUBLIC_URL).toString();
  const forwarded = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  return (forwarded === 'https' ? 'https' : 'http') + '://' + req.headers.host + '/';
}
function validImage(dataUrl) {
  const m = /^data:(image\/(?:webp|png|jpeg|avif));base64,([A-Za-z0-9+/]+={0,2})$/i.exec(String(dataUrl || ''));
  if (!m) throw Object.assign(new Error('图片格式不支持，请使用 JPG、PNG、WebP 或 AVIF。'), { status: 400 });
  const buffer = Buffer.from(m[2], 'base64');
  if (!buffer.length || buffer.length > 10 * 1024 * 1024) throw Object.assign(new Error('单张图片压缩后不能超过 10 MiB。'), { status: 413 });
  const mime = m[1].toLowerCase(), sig = buffer.subarray(0, 16);
  const ok = (mime === 'image/png' && sig.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) ||
    (mime === 'image/jpeg' && sig[0] === 0xff && sig[1] === 0xd8) ||
    (mime === 'image/webp' && sig.toString('ascii', 0, 4) === 'RIFF' && sig.toString('ascii', 8, 12) === 'WEBP') ||
    (mime === 'image/avif' && sig.toString('ascii', 4, 12).includes('ftyp'));
  if (!ok) throw Object.assign(new Error('图片内容与文件格式不匹配。'), { status: 400 });
  const ext = mime === 'image/jpeg' ? '.jpg' : mime === 'image/png' ? '.png' : mime === 'image/avif' ? '.avif' : '.webp';
  return { buffer, ext };
}
async function serveStatic(res, pathname) {
  const relative = pathname === '/' ? 'index.html' : pathname.slice(1);
  if (relative.split('/').some(part => !part || part.startsWith('.'))) return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
  if (['data', 'node_modules', 'scripts', '.github'].includes(relative.split('/')[0]) ||
      ['server.mjs', 'deploy.sh', 'package.json', 'package-lock.json', 'README.md'].includes(relative)) {
    return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
  }
  const target = resolve(ROOT, relative);
  if (!target.startsWith(ROOT + sep)) return send(res, 403, 'Forbidden', 'text/plain; charset=utf-8');
  try {
    const info = await stat(target);
    if (!info.isFile()) return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
    const data = await readFile(target);
    const type = MIME[extname(target).toLowerCase()] || 'application/octet-stream';
    const cache = relative.endsWith('.html') || relative === 'admin.js' ? 'no-store' : 'public, max-age=3600';
    return send(res, 200, data, type, { 'Cache-Control': cache });
  } catch { return send(res, 404, 'Not found', 'text/plain; charset=utf-8'); }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
    const pathname = decodeURIComponent(url.pathname);
    if (req.method === 'GET' && pathname === '/api/health') return json(res, 200, { ok: true });
    if (req.method === 'GET' && pathname === '/birthday-config.js') {
      const config = await loadConfig();
      return send(res, 200, 'window.BIRTHDAY_CONFIG = ' + JSON.stringify(config) + '; window.BIRTHDAY_SERVER_MODE = true;', 'text/javascript; charset=utf-8');
    }
    if (req.method === 'GET' && pathname === '/api/admin/session') return json(res, 200, { authenticated: Boolean(sessionToken(req)) });
    if (req.method === 'POST' && pathname === '/api/admin/login') {
      if (!sameOrigin(req)) return json(res, 403, { error: '请求来源校验失败。' });
      const ip = req.socket.remoteAddress || 'unknown';
      const record = attempts.get(ip) || { count: 0, reset: Date.now() + 15 * 60 * 1000 };
      if (record.reset < Date.now()) { record.count = 0; record.reset = Date.now() + 15 * 60 * 1000; }
      if (record.count >= 8) return json(res, 429, { error: '尝试次数过多，请 15 分钟后再试。' });
      const body = await readJson(req, 4096);
      const supplied = Buffer.from(String(body.password || '')), expected = Buffer.from(ADMIN_PASSWORD);
      const ok = supplied.length === expected.length && timingSafeEqual(supplied, expected);
      if (!ok) { record.count++; attempts.set(ip, record); return json(res, 401, { error: '密码不正确。' }); }
      attempts.delete(ip);
      const token = randomBytes(32).toString('hex');
      sessions.set(token, Date.now() + SESSION_MS);
      return json(res, 200, { ok: true }, { 'Set-Cookie': cookieHeader(token, SESSION_MS / 1000) });
    }
    if (req.method === 'POST' && pathname === '/api/admin/logout') {
      if (!sameOrigin(req)) return json(res, 403, { error: '请求来源校验失败。' });
      const token = sessionToken(req); if (token) sessions.delete(token);
      return json(res, 200, { ok: true }, { 'Set-Cookie': cookieHeader('', 0) });
    }
    if (pathname.startsWith('/api/admin/')) {
      if (!requireAuth(req, res)) return;
      if (req.method !== 'GET' && !sameOrigin(req)) return json(res, 403, { error: '请求来源校验失败。' });
      if (req.method === 'GET' && pathname === '/api/admin/config') return json(res, 200, await loadConfig());
      if (req.method === 'PUT' && pathname === '/api/admin/config') return json(res, 200, { ok: true, config: await saveConfig(await readJson(req, 256 * 1024)) });
      if (req.method === 'POST' && pathname === '/api/admin/upload') {
        const body = await readJson(req, MAX_JSON);
        const { buffer, ext } = validImage(body.dataUrl);
        const name = randomUUID() + ext;
        await writeFile(resolve(UPLOAD_DIR, name), buffer, { flag: 'wx', mode: 0o640 });
        return json(res, 201, { ok: true, url: '/uploads/' + name });
      }
      if (req.method === 'GET' && pathname === '/api/admin/public-url') return json(res, 200, { url: publicUrl(req) });
      if (req.method === 'GET' && pathname === '/api/admin/qr.svg') {
        const svg = await QRCode.toString(publicUrl(req), { type: 'svg', errorCorrectionLevel: 'M', margin: 2, width: 320, color: { dark: '#352d30', light: '#fffaf5' } });
        return send(res, 200, svg, 'image/svg+xml; charset=utf-8');
      }
      return json(res, 404, { error: '接口不存在。' });
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'Method not allowed', 'text/plain; charset=utf-8');
    if (pathname === '/admin') { res.writeHead(302, { Location: '/admin.html', 'Cache-Control': 'no-store' }); return res.end(); }
    if (pathname.startsWith('/uploads/')) {
      const name = basename(pathname);
      if (!/^[a-zA-Z0-9_-]+\.(?:webp|png|jpe?g|avif)$/i.test(name)) return send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      try { return send(res, 200, await readFile(resolve(UPLOAD_DIR, name)), MIME[extname(name).toLowerCase()] || 'application/octet-stream', { 'Cache-Control': 'public, max-age=86400' }); }
      catch { return send(res, 404, 'Not found', 'text/plain; charset=utf-8'); }
    }
    return serveStatic(res, pathname);
  } catch (error) {
    console.error(error);
    if (!res.headersSent) json(res, error.status || 500, { error: error.status ? error.message : '服务器内部错误，请查看服务日志。' });
    else res.destroy();
  }
});
server.listen(PORT, HOST, () => console.log('Birthday template listening on http://' + HOST + ':' + PORT));
