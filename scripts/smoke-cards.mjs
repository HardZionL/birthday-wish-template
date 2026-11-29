import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.avif': 'image/avif'
};
const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1');
    const pathname = decodeURIComponent(url.pathname === '/' ? '/cards.html' : url.pathname);
    const file = resolve(root, '.' + pathname);
    if (!file.startsWith(root + sep)) throw new Error('Invalid path');
    const info = await stat(file);
    if (!info.isFile()) throw new Error('Not a file');
    res.writeHead(200, {
      'Content-Type': mime[extname(file)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
const address = server.address();
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1365, height: 1000 }, acceptDownloads: true });
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await page.goto(`http://127.0.0.1:${address.port}/cards.html`, { waitUntil: 'networkidle' });

  // Unsafe and malformed protocols must never enable export.
  await page.locator('#targetUrl').fill('javascript:alert(1)');
  assert.equal(await page.locator('#downloadButton').isDisabled(), true, 'non-web protocols must be rejected');
  await page.locator('#targetUrl').fill('https://example.org/birthday');
  await page.waitForFunction(() => {
    const canvas = document.querySelector('#cardPreview');
    return canvas?.dataset.rendered === 'true' && canvas?.dataset.hasQr === 'true';
  });

  const probes = {
    'navy-minimal': [350, 835],
    'navy-pearl-type': [360, 975],
    'navy-crescent': [345, 930],
    'pink-envelope': [370, 1050],
    'pink-rose': [350, 995]
  };
  for (const [id, probe] of Object.entries(probes)) {
    await page.locator(`button[data-template="${id}"]`).click();
    await page.waitForFunction((expected) => document.querySelector('#cardPreview')?.dataset.template === expected, id);
    const dimensions = await page.locator('#cardPreview').evaluate((canvas) => [canvas.width, canvas.height]);
    assert.deepEqual(dimensions, [1024, 1536], `${id} preview canvas dimensions`);
    const pixels = await page.locator('#cardPreview').evaluate((canvas, probe) => {
      const data = canvas.getContext('2d').getImageData(probe[0], probe[1], 120, 120).data;
      let dark = 0, light = 0;
      for (let i = 0; i < data.length; i += 4) {
        const luminance = (data[i] * 299 + data[i + 1] * 587 + data[i + 2] * 114) / 1000;
        if (luminance < 90) dark++;
        else if (luminance > 220) light++;
      }
      return { dark, light };
    }, probe);
    assert.ok(pixels.dark > 0 && pixels.light > 0, `${id} QR area contains contrasting modules`);
  }

  await page.locator('#recipient').fill('Someone Special');
  await page.locator('#dateText').fill('YOUR SPECIAL DAY');
  const downloadPromise = page.waitForEvent('download');
  await page.locator('#downloadButton').click();
  const download = await downloadPromise;
  assert.match(download.suggestedFilename(), /^birthday-invitation-pink-rose\.png$/);
  const pngPath = await download.path();
  const png = await readFile(pngPath);
  assert.equal(png.toString('ascii', 1, 4), 'PNG', 'export must be a PNG');
  assert.equal(png.readUInt32BE(16), 1800, 'export width');
  assert.equal(png.readUInt32BE(20), 2700, 'export height');

  // HTTP is allowed for temporary testing but must be clearly warned about.
  await page.locator('#targetUrl').fill('http://example.org/birthday');
  await page.waitForFunction(() => document.querySelector('#statusLine')?.dataset.kind === 'warning');

  await page.locator('#resetButton').click();
  assert.equal(await page.locator('#targetUrl').inputValue(), '', 'reset clears the URL');
  assert.equal(await page.locator('#recipient').inputValue(), '', 'reset clears the recipient');
  assert.equal(await page.locator('#dateText').inputValue(), '', 'reset clears the date');
  assert.equal(await page.locator('#downloadButton').isDisabled(), true, 'reset disables export');

  await page.setViewportSize({ width: 390, height: 844 });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  assert.equal(overflow, false, 'mobile layout must not overflow horizontally');
  assert.deepEqual(pageErrors, [], 'no browser runtime errors');
  console.log('PASS: five card designs, local QR placement, safe URL handling, 1800×2700 PNG export, reset, and mobile layout.');
} finally {
  await browser.close();
  await new Promise((resolveClose, reject) => server.close((error) => error ? reject(error) : resolveClose()));
}
