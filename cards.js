(function () {
  'use strict';

  const templates = {
    'navy-minimal': {
      title: '深蓝鎏金 · 极简底版',
      image: './assets/cards/navy-minimal.avif',
      qr: { x: 322, y: 804, size: 380, inset: 21 },
      date: { x: 512, y: 691, maxWidth: 560, font: 36, spacing: 10, color: '#ead5b4' },
      recipient: { x: 512, y: 752, maxWidth: 520, font: 20, color: '#d9c5a6' },
      qrColor: '#243148', qrBackground: '#f1e8db'
    },
    'navy-pearl-type': {
      title: '深蓝母贝 · 虹彩字体',
      image: './assets/cards/navy-pearl-type.avif',
      qr: { x: 330, y: 946, size: 364, inset: 20 },
      date: { x: 512, y: 862, maxWidth: 610, font: 35, spacing: 9, color: '#e7cda6' },
      recipient: { x: 512, y: 925, maxWidth: 570, font: 17, color: '#d8c4a5' },
      qrColor: '#253249', qrBackground: '#f3eee7'
    },
    'navy-crescent': {
      title: '贝母月牙 · 深蓝星月',
      image: './assets/cards/navy-crescent.avif',
      qr: { x: 313, y: 899, size: 398, inset: 22 },
      date: { x: 512, y: 811, maxWidth: 420, font: 34, spacing: 8, color: '#ead2aa' },
      recipient: { x: 512, y: 875, maxWidth: 380, font: 16, color: '#d8c3a3' },
      qrColor: '#263249', qrBackground: '#ede2d8'
    },
    'pink-envelope': {
      title: '贝母封印 · 粉色信封',
      image: './assets/cards/pink-envelope.avif',
      qr: { x: 344, y: 1022, size: 336, inset: 19 },
      date: { x: 512, y: 951, maxWidth: 420, font: 32, spacing: 7, color: '#805d45' },
      recipient: { x: 512, y: 1005, maxWidth: 390, font: 16, color: '#87664e' },
      qrColor: '#654b3c', qrBackground: '#f5e8e1'
    },
    'pink-rose': {
      title: '贝母玫瑰 · 玫瑰枝影',
      image: './assets/cards/pink-rose.avif',
      qr: { x: 320, y: 965, size: 382, inset: 21 },
      date: { x: 512, y: 911, maxWidth: 430, font: 34, spacing: 8, color: '#76513b' },
      recipient: { x: 512, y: 955, maxWidth: 420, font: 15, color: '#8a6851' },
      qrColor: '#674b3b', qrBackground: '#f7e2d4'
    }
  };

  const $ = (id) => document.getElementById(id);
  const preview = $('cardPreview');
  const ctx = preview.getContext('2d');
  const targetUrl = $('targetUrl');
  const recipientInput = $('recipient');
  const dateInput = $('dateText');
  const downloadButton = $('downloadButton');
  const statusLine = $('statusLine');
  const templateButtons = Array.from(document.querySelectorAll('[data-template]'));
  const imageCache = new Map();
  let selectedTemplate = 'navy-minimal';
  let previewToken = 0;

  function setStatus(message, kind) {
    statusLine.textContent = message;
    statusLine.dataset.kind = kind || 'info';
  }

  function loadImage(src) {
    if (imageCache.has(src)) return imageCache.get(src);
    const promise = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('贺卡素材加载失败：' + src));
      image.src = src;
    });
    imageCache.set(src, promise);
    return promise;
  }

  function safeTargetUrl(value) {
    const raw = String(value || '').trim();
    if (!raw) return { ok: false, message: '请先填写祝福网页链接。' };
    try {
      const url = new URL(raw);
      if (!['https:', 'http:'].includes(url.protocol)) return { ok: false, message: '链接必须使用 HTTP 或 HTTPS 协议。' };
      if (url.username || url.password) return { ok: false, message: '链接中不能包含账号或密码。' };
      return { ok: true, value: url.href };
    } catch {
      return { ok: false, message: '链接格式不正确，请检查后重试。' };
    }
  }

  function makeDateLabel(value) {
    return String(value || '').trim().slice(0, 28).toUpperCase();
  }

  function drawCenteredSpacedText(context, text, config, scale) {
    if (!text) return;
    context.save();
    context.fillStyle = config.color;
    context.textBaseline = 'alphabetic';
    context.font = `${config.font * scale}px Georgia, "Times New Roman", "Songti SC", serif`;
    const chars = Array.from(text);
    const spacing = config.spacing * scale;
    const widths = chars.map((char) => context.measureText(char).width);
    const total = widths.reduce((sum, width) => sum + width, 0) + spacing * Math.max(0, chars.length - 1);
    const maxWidth = config.maxWidth * scale;
    const fit = Math.min(1, maxWidth / Math.max(total, 1));
    context.translate(config.x * scale, config.y * scale);
    context.scale(fit, 1);
    let cursor = -total / 2;
    context.textAlign = 'left';
    chars.forEach((char, index) => {
      context.fillText(char, cursor, 0);
      cursor += widths[index] + spacing;
    });
    context.restore();
  }

  function drawRecipient(context, value, config, scale) {
    const text = String(value || '').trim().slice(0, 24);
    if (!text) return;
    context.save();
    context.fillStyle = config.color;
    context.textAlign = 'center';
    context.textBaseline = 'alphabetic';
    context.font = `${config.font * scale}px Georgia, "Times New Roman", "Songti SC", "SimSun", serif`;
    context.fillText(text, config.x * scale, config.y * scale, config.maxWidth * scale);
    context.restore();
  }

  function qrSvgData(url, color, background) {
    if (typeof window.QRCode !== 'function') throw new Error('本地二维码组件未加载，请刷新页面重试。');
    return window.QRCode({
      msg: url,
      dim: 640,
      pad: 4,
      ecl: 'H',
      ecb: 0,
      pal: [color, background],
      str: 1
    });
  }

  function loadSvgImage(svgText) {
    return new Promise((resolve, reject) => {
      const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const objectUrl = URL.createObjectURL(blob);
      const image = new Image();
      image.onload = () => { URL.revokeObjectURL(objectUrl); resolve(image); };
      image.onerror = () => { URL.revokeObjectURL(objectUrl); reject(new Error('二维码绘制失败，请检查链接内容。')); };
      image.src = objectUrl;
    });
  }

  async function paintCard(canvas, scale, token) {
    const template = templates[selectedTemplate];
    const image = await loadImage(template.image);
    if (token !== undefined && token !== previewToken) return false;

    const width = Math.round(1024 * scale);
    const height = Math.round(1536 * scale);
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, width, height);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, 0, 0, width, height);

    const link = safeTargetUrl(targetUrl.value);
    if (link.ok) {
      const svg = qrSvgData(link.value, template.qrColor, template.qrBackground);
      const qrImage = await loadSvgImage(svg);
      if (token !== undefined && token !== previewToken) return false;
      const qr = template.qr;
      const size = (qr.size - qr.inset * 2) * scale;
      context.drawImage(qrImage, (qr.x + qr.inset) * scale, (qr.y + qr.inset) * scale, size, size);
    }

    drawCenteredSpacedText(context, makeDateLabel(dateInput.value), template.date, scale);
    drawRecipient(context, recipientInput.value, template.recipient, scale);
    canvas.dataset.rendered = 'true';
    canvas.dataset.template = selectedTemplate;
    canvas.dataset.hasQr = String(link.ok);
    return true;
  }

  async function refreshPreview() {
    const token = ++previewToken;
    downloadButton.disabled = !safeTargetUrl(targetUrl.value).ok;
    const link = safeTargetUrl(targetUrl.value);
    if (!link.ok) setStatus(link.message, targetUrl.value.trim() ? 'error' : 'info');
    else if (new URL(link.value).protocol === 'http:') setStatus('二维码已生成。建议使用 HTTPS 链接，收件人访问更安全。', 'warning');
    else setStatus('二维码已在本机生成，可以下载高清贺卡。', 'success');
    try {
      await paintCard(preview, 1, token);
    } catch (error) {
      setStatus(error.message || '预览生成失败。', 'error');
      downloadButton.disabled = true;
    }
  }

  function selectTemplate(id) {
    if (!templates[id]) return;
    selectedTemplate = id;
    templateButtons.forEach((button) => {
      const active = button.dataset.template === id;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    refreshPreview();
  }

  async function downloadCard() {
    const link = safeTargetUrl(targetUrl.value);
    if (!link.ok) {
      setStatus(link.message, 'error');
      targetUrl.focus();
      return;
    }
    downloadButton.disabled = true;
    setStatus('正在绘制 1800 × 2700 高清 PNG…', 'info');
    try {
      const output = document.createElement('canvas');
      await paintCard(output, 1800 / 1024);
      const blob = await new Promise((resolve, reject) => {
        output.toBlob((value) => value ? resolve(value) : reject(new Error('图片导出失败，请重试。')), 'image/png');
      });
      const objectUrl = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = objectUrl;
      anchor.download = `birthday-invitation-${selectedTemplate}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
      setStatus('高清贺卡已生成并开始下载。二维码只包含你填写的网页链接。', 'success');
    } catch (error) {
      setStatus(error.message || '导出失败，请重试。', 'error');
    } finally {
      downloadButton.disabled = !safeTargetUrl(targetUrl.value).ok;
    }
  }

  templateButtons.forEach((button) => button.addEventListener('click', () => selectTemplate(button.dataset.template)));
  [targetUrl, recipientInput, dateInput].forEach((input) => input.addEventListener('input', refreshPreview));
  downloadButton.addEventListener('click', downloadCard);
  $('resetButton').addEventListener('click', () => {
    $('cardForm').reset();
    refreshPreview();
  });

  // Load the first card immediately; all QR creation stays inside this browser.
  refreshPreview();
})();
