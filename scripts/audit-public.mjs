import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import vm from 'node:vm';
const allowed = new Set([".gitignore","README.md","app.js","index.html","birthday-config.js","style.css","editorial-v2.css","romance-v3.css","scrapbook-v4.css","lomo-v5.css","lomo-v6.css","lomo-v7.css","lomo-v8.css","lomo-v9.css","lomo-v10.css","lomo-v13-candle.css","slot-v16.css","map-pixel.css","door-v17.css","slot-body.webp","slot-lever.webp","lomo-ai-hero.webp","lomo-ai-camera.webp","lomo-ai-hills.webp","lomo-single-candle-v14.avif","lomo-cake-unlit-v13.webp","lomo-cake-unlit-v13.avif","door-art-v17.webp","envelope-art-v17.webp","lomo-botanical.svg","lomo-hills.svg","lomo-generated-meadow.webp","photos/README.md","scripts/capture-previews.mjs","scripts/audit-public.mjs",".github/workflows/template-previews.yml",".github/workflows/card-studio-pages.yml","admin.html","admin.js","server.mjs","package.json","deploy.sh","scripts/smoke-server.mjs"]);
for (const path of ["cards.html","cards.css","cards.js","vendor/qrcode.min.js","vendor/qrcode-generator.LICENSE","assets/cards/README.md","assets/cards/navy-minimal.avif","assets/cards/navy-pearl-type.avif","assets/cards/navy-crescent.avif","assets/cards/pink-envelope.avif","assets/cards/pink-rose.avif","scripts/smoke-cards.mjs"]) allowed.add(path);
async function walk(dir=''){let all=[];for(const ent of await readdir(dir||'.',{withFileTypes:true})){const p=join(dir,ent.name).replaceAll('\\','/');if(!dir&&['.git','node_modules'].includes(ent.name))continue;if(ent.isDirectory())all.push(...await walk(p));else if(ent.isFile())all.push(p);else throw Error('Unexpected special file: '+p);}return all;}
const list=await walk();
for(const p of list)if(!allowed.has(p)&&!/^docs\/previews\/(?:desktop|mobile)-0[1-9]\.jpg$/.test(p)&&!/^docs\/previews\/card-studio-(?:desktop|mobile)\.jpg$/.test(p))throw Error('Unexpected file: '+p);
for(const p of allowed)if(!list.includes(p))throw Error('Missing file: '+p);
const src=await readFile('birthday-config.js','utf8');
const expected="// 修改示例，或从网页编辑器导出并替换。不要公开含私人照片的配置。\nwindow.BIRTHDAY_CONFIG = {\n  \"recipient\": \"最特别的你\",\n  \"age\": \"18\",\n  \"greeting\": \"愿你新的一岁，拥有数不尽的小幸运和永远自由的心。\",\n  \"letter\": \"亲爱的你：\\n生日快乐！\\n\\n愿每一个普通的日子，都有值得珍藏的瞬间。\",\n  \"dateLabel\": \"HAPPY BIRTHDAY\",\n  \"lockDate\": \"生日当天\",\n  \"sender\": \"给你写信的人\",\n  \"ticket\": \"YOU ❤️ ME\",\n  \"photos\": [],\n  \"wallpaper\": \"\",\n  \"cakePhoto\": \"\",\n  \"mapImage\": \"\",\n  \"places\": [\n    {\n      \"name\": \"第一站\",\n      \"note\": \"故事从这里开始\",\n      \"x\": 330,\n      \"y\": 410\n    },\n    {\n      \"name\": \"第二站\",\n      \"note\": \"珍藏一张笑脸\",\n      \"x\": 820,\n      \"y\": 360\n    },\n    {\n      \"name\": \"第三站\",\n      \"note\": \"一起看看海\",\n      \"x\": 1100,\n      \"y\": 590\n    },\n    {\n      \"name\": \"第四站\",\n      \"note\": \"记下温柔的风\",\n      \"x\": 550,\n      \"y\": 690\n    },\n    {\n      \"name\": \"第五站\",\n      \"note\": \"留住一段旅程\",\n      \"x\": 710,\n      \"y\": 850\n    },\n    {\n      \"name\": \"第六站\",\n      \"note\": \"还有更多故事\",\n      \"x\": 1190,\n      \"y\": 190\n    }\n  ]\n};\n";
if(src!==expected)throw Error('Personal configuration changed; do not publish this directory');
const sandbox={window:{}};vm.runInNewContext(src,sandbox,{timeout:1000});
const c=sandbox.window.BIRTHDAY_CONFIG;if(c.photos.length||c.wallpaper||c.cakePhoto||c.mapImage)throw Error('Private media present');
for(const p of list){
if(/\.(?:webp|avif|png)$/i.test(p)){const bytes=await readFile(p);if(/Exif|EXIF|XMP |<x:xmpmeta|GPSLatitude|GPSLongitude|http:\/\/ns\.adobe\.com\/xap/i.test(bytes.toString('latin1')))throw Error('Image metadata needs review: '+p);continue;}
if(!/\.(?:js|css|html|svg|md)$/i.test(p)||p.startsWith('scripts/'))continue;
const s=await readFile(p,'utf8');
if(/-----BEGIN [A-Z ]*PRIVATE KEY-----|\bAKIA[A-Z0-9]{16}\b|\bsk-[A-Za-z0-9_-]{20,}|\bgh[pousr]_[A-Za-z0-9]{25,}|\/api\/(?:album|photo|share)\b/i.test(s))throw Error('Review secret/API marker in '+p);
if(p!=='README.md'&&p!=='photos/README.md'&&/https?:\/\/(?!www\.w3\.org)/i.test(s))throw Error('Review network URL in '+p);
}
new vm.Script(await readFile('app.js','utf8'));
console.log('PASS: clean allowlist, untouched example configuration, common secret/metadata checks. Manual visual and history review still required.');
