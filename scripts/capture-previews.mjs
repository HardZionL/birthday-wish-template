import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, stat, mkdir } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const configSource = await readFile(resolve(root, 'birthday-config.js'), 'utf8');
const expectedConfig = "// 修改示例，或从网页编辑器导出并替换。不要公开含私人照片的配置。\nwindow.BIRTHDAY_CONFIG = {\n  \"recipient\": \"最特别的你\",\n  \"age\": \"18\",\n  \"greeting\": \"愿你新的一岁，拥有数不尽的小幸运和永远自由的心。\",\n  \"letter\": \"亲爱的你：\\n生日快乐！\\n\\n愿每一个普通的日子，都有值得珍藏的瞬间。\",\n  \"dateLabel\": \"HAPPY BIRTHDAY\",\n  \"lockDate\": \"生日当天\",\n  \"sender\": \"给你写信的人\",\n  \"ticket\": \"YOU ❤️ ME\",\n  \"photos\": [],\n  \"wallpaper\": \"\",\n  \"cakePhoto\": \"\",\n  \"mapImage\": \"\",\n  \"places\": [\n    {\n      \"name\": \"第一站\",\n      \"note\": \"故事从这里开始\",\n      \"x\": 330,\n      \"y\": 410\n    },\n    {\n      \"name\": \"第二站\",\n      \"note\": \"珍藏一张笑脸\",\n      \"x\": 820,\n      \"y\": 360\n    },\n    {\n      \"name\": \"第三站\",\n      \"note\": \"一起看看海\",\n      \"x\": 1100,\n      \"y\": 590\n    },\n    {\n      \"name\": \"第四站\",\n      \"note\": \"记下温柔的风\",\n      \"x\": 550,\n      \"y\": 690\n    },\n    {\n      \"name\": \"第五站\",\n      \"note\": \"留住一段旅程\",\n      \"x\": 710,\n      \"y\": 850\n    },\n    {\n      \"name\": \"第六站\",\n      \"note\": \"还有更多故事\",\n      \"x\": 1190,\n      \"y\": 190\n    }\n  ]\n};\n";
if (configSource !== expectedConfig) throw new Error('Refusing to screenshot a modified/private birthday-config.js. Restore the generic example first.');
const context = { window: {} };
vm.runInNewContext(configSource, context, { timeout: 1000 });
const config = context.window.BIRTHDAY_CONFIG;
if (config.photos?.length || config.wallpaper || config.cakePhoto || config.mapImage) throw new Error('Private media found in demo config.');

await mkdir(resolve(root, 'docs/previews'), { recursive:true });
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml', '.webp':'image/webp', '.avif':'image/avif', '.jpg':'image/jpeg' };
const server = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    const target = resolve(root, '.' + pathname);
    if (target !== root && !target.startsWith(root + sep)) { res.writeHead(403).end(); return; }
    const info = await stat(target);
    const file = info.isDirectory() ? resolve(target, 'index.html') : target;
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control':'no-store' });
    res.end(data);
  } catch { res.writeHead(404).end('Not found'); }
});
await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
const address = server.address();
const origin = 'http://127.0.0.1:' + address.port;
const chapters = [
  ['01','拆开礼物'],['02','拍立得'],['03','回忆胶卷'],
  ['04','我们的地图'],['05','幸运彩票'],['06','爱心老虎机'],
  ['07','手机回忆'],['08','便签情书'],['09','门后的惊喜']
];
const browser = await chromium.launch({ headless: true });
const failures = [];
try {
  for (const [device, width, height] of [['desktop',1440,1000],['mobile',390,844]]) {
    const page = await browser.newPage({ viewport:{width,height}, deviceScaleFactor:1, reducedMotion:'reduce', isMobile:device==='mobile', hasTouch:device==='mobile' });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === origin) return route.continue();
      return route.abort();
    });
    page.on('pageerror', error => failures.push(device + ': ' + error.message));
    for (const [number, title] of chapters) {
      const url = origin + '/index.html?scene=' + encodeURIComponent(title);
      const response = await page.goto(url, { waitUntil:'networkidle' });
      if (!response?.ok()) throw new Error('Page failed: ' + url);
      await page.locator('#stage .scene').waitFor({ state:'visible', timeout:15000 });
      await page.evaluate(() => {
        document.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
        return document.fonts.ready;
      });
      await page.waitForFunction(() => {
        const images = Array.from(document.images).filter(img => img.getAttribute('src') || img.getAttribute('srcset'));
        return images.every(img => img.complete && img.naturalWidth > 0);
      }, null, { timeout:20000 });
      await page.waitForTimeout(650);
      const file = 'docs/previews/' + device + '-' + number + '.jpg';
      await page.screenshot({ path:file, type:'jpeg', quality:88, fullPage:true, animations:'disabled', caret:'hide' });
      console.log('Captured full page:', file, '(' + title + ')');
    }
    await page.close();
  }
  // Capture the standalone QR card studio with safe, generic demonstration values.
  // These are rendered locally and never sent to a server.
  for (const [device, width, height] of [['desktop',1440,1000],['mobile',390,844]]) {
    const page = await browser.newPage({
      viewport:{width,height},
      deviceScaleFactor:1,
      reducedMotion:'reduce',
      isMobile:device==='mobile',
      hasTouch:device==='mobile'
    });
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === origin) return route.continue();
      return route.abort();
    });
    page.on('pageerror', error => failures.push('card studio ' + device + ': ' + error.message));
    const response = await page.goto(origin + '/cards.html', { waitUntil:'networkidle' });
    if (!response?.ok()) throw new Error('Card studio page failed on ' + device);
    await page.locator('#targetUrl').fill('https://example.com/birthday');
    await page.locator('#recipient').fill('最特别的你');
    await page.locator('#dateText').fill('生日当天');
    await page.locator('[data-template="pink-rose"]').click();
    await page.waitForFunction(() => {
      const canvas = document.querySelector('#cardPreview');
      return canvas?.dataset.rendered === 'true' && canvas?.dataset.hasQr === 'true';
    }, null, { timeout:15000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(450);
    const file = 'docs/previews/card-studio-' + device + '.jpg';
    await page.screenshot({ path:file, type:'jpeg', quality:90, fullPage:true, animations:'disabled', caret:'hide' });
    console.log('Captured card studio:', file);
    await page.close();
  }
  if (failures.length) throw new Error('Browser runtime errors: ' + failures.join(' | '));
} finally {
  await browser.close();
  await new Promise(resolveClose => server.close(resolveClose));
}
