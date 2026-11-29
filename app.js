(function(){'use strict';
const fortunes=[['❤️','一辈子的偏爱','人海茫茫，我总能一眼认出你。'],['💖','心动不止今天','每一次看向你，都像第一次心动。'],['💕','长长久久的喜欢','把往后的日子，一页页写成我们。'],['🥰','独一无二的甜','你笑的时候，平凡日子也发亮。'],['💗','岁岁年年的拥抱','许愿的时候，也把我算进去吧。']];
function markup(){return `<section class="love-slot-v16" aria-label="爱情幸运老虎机"><div class="ls-machine-space"><div class="ls-machine" id="slotMachine"><img class="ls-body" src="./slot-body.webp" alt="玫瑰金 Love Lucky Slot 复古老虎机"><div class="ls-reels">${[0,1,2].map(i=>`<div class="ls-reel" aria-label="滚轮 ${i+1}"><div class="ls-track"><span class="ls-symbol"></span><span class="ls-symbol">${fortunes[i][0]}</span><span class="ls-symbol"></span></div></div>`).join('')}</div><img class="ls-lever-img" src="./slot-lever.webp" alt=""><button class="ls-lever" id="slotLever" type="button" aria-label="拉动摇杆"></button><span class="ls-light" style="left:7.1%"></span><span class="ls-light" style="left:23.1%"></span><span class="ls-light" style="left:65.1%"></span><span class="ls-light" style="left:80.3%"></span><div class="ls-prize"><button class="ls-paper" type="button" tabindex="-1" aria-hidden="true"><small>YOUR LOVE PRIZE ♡</small><strong></strong><span>点击展开情书 ↗</span></button></div></div></div><div class="ls-copy"><div class="ls-kicker">06 / ALWAYS A WINNER</div><h2>再试一次，<br>心动的运气。</h2><p>轻轻拉下摇杆，等三颗相同的幸运符号停下。<br>有一封情书，正藏在你的出奖口里。</p><button id="spinBtn" class="ls-spin" type="button">拉一下摇杆 ♡</button><p class="ls-status" role="status" aria-live="polite">每次心动，都有一份专属奖品。</p><div id="slotResult" class="ls-history" aria-label="已收藏情书"></div></div><dialog class="ls-dialog"><small>MADE WITH LOVE ♡</small><h3></h3><p></p><button class="ls-close" type="button">收好这封信 ♡</button></dialog></section>`}
function mount(root,opts={}){const machine=root.querySelector('.ls-machine'),lever=root.querySelector('.ls-lever'),btn=root.querySelector('.ls-spin'),paper=root.querySelector('.ls-paper'),history=root.querySelector('.ls-history'),status=root.querySelector('.ls-status'),dialog=root.querySelector('.ls-dialog'),reels=[...root.querySelectorAll('.ls-reel')];let busy=false,round=0,latest=null,pointer=null;const timers=new Set();const active=()=>root.isConnected;function later(fn,ms){const id=setTimeout(()=>{timers.delete(id);if(active())fn()},ms);timers.add(id);return id}function open(f){dialog.querySelector('h3').textContent=f[1];dialog.querySelector('p').textContent=f[2];if(!dialog.open)dialog.showModal()}dialog.querySelector('.ls-close').onclick=()=>dialog.close();paper.onclick=()=>{if(latest&&!busy)open(latest)};function draw(reel,i){const children=reel.querySelectorAll('.ls-symbol');children[0].textContent=fortunes[(i+4)%5][0];children[1].textContent=fortunes[i%5][0];children[2].textContent=fortunes[(i+1)%5][0]}
function spin(){if(busy||!active())return;busy=true;btn.disabled=lever.disabled=true;machine.classList.remove('is-winner');machine.classList.add('is-pulling');paper.classList.remove('is-out');paper.tabIndex=-1;paper.setAttribute('aria-hidden','true');status.textContent='幸运正在转动…';btn.textContent='请等一下 ♡';later(()=>machine.classList.remove('is-pulling'),340);let win=round%5;reels.forEach((reel,j)=>{let n=(j+1)%5;reel.classList.add('is-spinning');const interval=setInterval(()=>{if(!active()){clearInterval(interval);return}draw(reel,++n%5)},145);setTimeout(()=>{clearInterval(interval);if(!active())return;reel.classList.remove('is-spinning');draw(reel,win);if(j===2){latest=fortunes[win];round++;machine.classList.add('is-winner');status.textContent='三个相同图案，恭喜中奖！';paper.querySelector('strong').textContent=latest[1];later(()=>{paper.classList.add('is-out');paper.tabIndex=0;paper.setAttribute('aria-hidden','false');const note=document.createElement('button');note.className='ls-note';note.type='button';const label=document.createElement('small');label.textContent='LOVE LETTER · '+String(round).padStart(2,'0');const title=document.createElement('span');title.textContent=latest[1]+' ♡';note.append(label,title);const saved=latest;note.onclick=()=>open(saved);history.prepend(note);later(()=>{busy=false;btn.disabled=lever.disabled=false;btn.textContent='再拉一次 · 收藏更多心动 ♡';opts.onWin?.(saved)},1050)},200)}},1050+j*320)})}
btn.addEventListener('click',spin);lever.addEventListener('click',spin);lever.addEventListener('pointerdown',e=>{if(busy)return;pointer={id:e.pointerId,y:e.clientY};try{lever.setPointerCapture(e.pointerId)}catch{} });lever.addEventListener('pointerup',e=>{if(pointer&&pointer.id===e.pointerId&&e.clientY-pointer.y>12)spin();pointer=null});lever.addEventListener('pointercancel',()=>pointer=null);return {spin}}
window.LoveSlotV16={markup,mount};})();

/* Birthday Scrapbook — standalone local birthday template.
   All included demo text is generic.
   All copy and photos here are clearly replaceable example content. */
(function () {
  "use strict";

  const DEFAULT = {
  "recipient": "最特别的你",
  "age": "18",
  "greeting": "愿你新的一岁，拥有数不尽的小幸运和永远自由的心。",
  "letter": "亲爱的你：\n生日快乐！\n\n愿每一个普通的日子，都有值得珍藏的瞬间。",
  "dateLabel": "HAPPY BIRTHDAY",
  "lockDate": "生日当天",
  "sender": "给你写信的人",
  "ticket": "YOU ❤️ ME",
  "photos": [],
  "wallpaper": "",
  "cakePhoto": "",
  "mapImage": "",
  "places": [
    {
      "name": "第一站",
      "note": "故事从这里开始",
      "x": 330,
      "y": 410
    },
    {
      "name": "第二站",
      "note": "珍藏一张笑脸",
      "x": 820,
      "y": 360
    },
    {
      "name": "第三站",
      "note": "一起看看海",
      "x": 1100,
      "y": 590
    },
    {
      "name": "第四站",
      "note": "记下温柔的风",
      "x": 550,
      "y": 690
    },
    {
      "name": "第五站",
      "note": "留住一段旅程",
      "x": 710,
      "y": 850
    },
    {
      "name": "第六站",
      "note": "还有更多故事",
      "x": 1190,
      "y": 190
    }
  ]
};
  const chapters = ["拆开礼物", "拍立得", "回忆胶卷", "我们的地图", "幸运彩票", "爱心老虎机", "手机回忆", "便签情书", "门后的惊喜"];
  const emojis = ["🎂", "🧸", "🌷", "🎈", "🐱", "🎁"];
  const filmCaptions = ["今天的主角", "闪闪发光的日子", "想留住的时刻", "所有的小幸运", "最喜欢的你"];
  const cakeParts = ["贴上热烈的喜欢", "添上一句小偏爱", "把心动藏进纸片", "写下长久的陪伴", "放好生日祝愿"];
  const cakeWishes = [
    "余生漫漫，想与你并肩。",
    "好喜欢你，喜欢得不得了。",
    "心动是你。",
    "是你，就很好。",
    "岁岁年年，都想陪着你。",
    "生日快乐 ♡"
  ];
  // Coordinates use a non-geographic 1448×1086 illustration canvas.
  // The x/y values are user-editable visual anchors
  // used only by the interactive flight layer above the static illustration.
  let locations;
  const MAP_VIEW = { x: 0, y: 0, width: 1448, height: 1086 };
  const stage = document.getElementById("stage");
  const backBtn = document.getElementById("backBtn");
  const nextBtn = document.getElementById("nextBtn");
  const chapterLabel = document.getElementById("chapterLabel");
  const progressDots = document.getElementById("progressDots");
  const toastEl = document.getElementById("toast");
  const dialog = document.getElementById("customizeDialog");
  const form = document.getElementById("customizeForm");
  const soundToggle = document.getElementById("soundToggle");
  let cfg = readConfig(window.BIRTHDAY_CONFIG);
  locations = cfg.places;
  let current = 0;
  let unlocked = new Set();
  let soundOn = false;
  let audioContext = null;
  let toastTimer = null;
  let activeTimer = null;
  let cancelSceneAnimation = function () {};

  function copyDefault(){return JSON.parse(JSON.stringify(DEFAULT));}
  function safeMedia(v){return typeof v==='string' && (/^data:image\/(?:png|jpeg|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/i.test(v)||/^\.\/photos\/[a-zA-Z0-9_-]+\.(?:png|jpe?g|webp|gif|avif)$/i.test(v)||/^\/uploads\/[a-zA-Z0-9_-]+\.(?:png|jpe?g|webp|avif)$/i.test(v))?v:'';}
  function readConfig(input){
    const c=copyDefault(),v=input&&typeof input==='object'?input:{};
    for(const k of ['recipient','age','greeting','letter','dateLabel','lockDate','sender','ticket'])if(typeof v[k]==='string'&&v[k].trim())c[k]=v[k].slice(0,k==='letter'?2000:k==='greeting'?300:80);
    c.photos=Array.isArray(v.photos)?v.photos.slice(0,21).map(safeMedia):[];
    c.wallpaper=safeMedia(v.wallpaper);c.cakePhoto=safeMedia(v.cakePhoto);c.mapImage=safeMedia(v.mapImage);
    if(Array.isArray(v.places)&&v.places.length===6)c.places=c.places.map((p,i)=>{const q=v.places[i]||{};return {name:typeof q.name==='string'?q.name.slice(0,30):p.name,note:typeof q.note==='string'?q.note.slice(0,120):p.note,x:Number.isFinite(q.x)?Math.max(40,Math.min(1408,q.x)):p.x,y:Number.isFinite(q.y)?Math.max(40,Math.min(1046,q.y)):p.y};});
    return c;
  }
  function updateCredit(){document.querySelector('.footer-credit').textContent='HANDMADE WITH ♡ · OUR LITTLE ARCHIVE · '+cfg.dateLabel;}
  function escapeText(value) {
    return String(value).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  // This is a self-contained local demo. It uses generic placeholders until
  // the recipient imports their own images through the local editor.
  const DEMO_MODE = true;

  function scrapbookFurnish(name) {
    const memoryIndex = { slots:4,phone:5,notes:6,door:7 }[name];
    const insetPhoto = memoryIndex === undefined ? "" :
      '<figure class="scrap-scene-print scrap-scene-print--' + name +
      '"><span class="washi-tape"></span><div class="print-image">' +
      photo(memoryIndex) + '</div><figcaption>one little memory / kept forever</figcaption></figure>';
    return '<div class="scrap-ambient" aria-hidden="true">' +
      '<div class="scrap-grid"></div><div class="scrap-torn scrap-torn--a"></div>' +
      '<div class="scrap-torn scrap-torn--b"></div><div class="scrap-pressed-leaf"></div>' +
      '<span class="scrap-ink-stars">✳ &nbsp; ✧</span>' +
      '<svg class="scrap-ink-stroke" viewBox="0 0 360 150"><path d="M5 131 Q63 57 120 84 T222 60 Q277 15 346 42" /></svg>' +
      insetPhoto +
      '<span class="scrap-index">ARCHIVE / ' + String(chapters.indexOf({
        gift:"拆开礼物",photo:"拍立得",film:"回忆胶卷",map:"我们的地图",
        scratch:"幸运彩票",slots:"爱心老虎机",phone:"手机回忆",
        notes:"便签情书",door:"门后的惊喜"
      }[name])+1).padStart(2,"0") + ' — 09</span></div>';
  }
  const lomoHeadlines = {
    photo:["THE BIRTHDAY CAMERA","把每一次心动，冲印成永远。","click to capture a little memory"],
    film:["A ROLL OF FOREVER","那些舍不得忘记的瞬间。","every frame is a love letter"],
    map:["OUR DREAMY JOURNEY","和你去过的地方，都有故事。","a map of the memories we have made"],
    scratch:["LITTLE LUCKY DAYS","三张彩票，藏了三个愿望。","scratch to discover a little surprise"],
    slots:["ALWAYS A WINNER","与你有关的运气，从不落空。","a pocket-sized lucky moment"],
    phone:["LOCKSCREEN MEMORY","等零点到来，给你一条祝福。","a little birthday message at midnight"],
    notes:["BIRTHDAY CAKE & WISH","把爱意，一层一层叠起来。","build a cake and light a candle"],
    door:["A NOTE FOR YOU","有一封信，只想写给你。","a little letter, only for you"]
  };
  const HOME_ICON_ART = {"camera":"<rect x=\"6\" y=\"12\" width=\"36\" height=\"28\" rx=\"5\" fill=\"#faeee2\"/><path d=\"M6 21h36v12H6z\" fill=\"#d8a0a7\" stroke=\"none\"/><path d=\"M13 12v-4h10l3 4\" fill=\"#e4b5aa\"/><circle cx=\"25\" cy=\"26\" r=\"9\" fill=\"#eed6ce\"/><circle cx=\"25\" cy=\"26\" r=\"5\" fill=\"#9c687a\"/><circle cx=\"23\" cy=\"24\" r=\"1.6\" fill=\"#fff8ec\" stroke=\"none\"/><rect x=\"33\" y=\"15\" width=\"5\" height=\"4\" rx=\"1\" fill=\"#fff9ee\"/>","film":"<g transform=\"rotate(-12 24 24)\"><rect x=\"8\" y=\"7\" width=\"32\" height=\"34\" rx=\"3\" fill=\"#e8b8bb\"/><rect x=\"14\" y=\"16\" width=\"20\" height=\"16\" rx=\"1\" fill=\"#fff5e8\"/><path d=\"M15 29l6-7 5 4 4-5 3 8\" fill=\"#c5caba\" stroke=\"none\"/><path d=\"M11 11h3m5 0h3m5 0h3m5 0h2M11 37h3m5 0h3m5 0h3m5 0h2\" stroke=\"#fff8ed\" stroke-width=\"2.5\"/></g>","map":"<path d=\"M5 13l12-4 13 5 13-4v28l-13 4-13-5-12 4z\" fill=\"#f9efde\"/><path d=\"M17 9v28m13-23v28\" stroke=\"#c59c91\"/><path d=\"M7 28q9-12 15-3t17-6\" stroke=\"#d4919c\" stroke-dasharray=\"2 3\"/><path d=\"M30 8c-5-5-11 2 0 10 11-8 5-15 0-10z\" fill=\"#d98c9d\"/>","coupon":"<g transform=\"rotate(-9 24 24)\"><path d=\"M7 14h34v7a4 4 0 0 0 0 8v7H7v-7a4 4 0 0 0 0-8z\" fill=\"#f3d7c8\"/><path d=\"M16 14v22\" stroke-dasharray=\"2 3\"/><path d=\"M29 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\" fill=\"#f7e5af\" stroke=\"#bd956d\"/></g>","slots":"<rect x=\"9\" y=\"6\" width=\"29\" height=\"37\" rx=\"6\" fill=\"#e6a7b4\"/><path d=\"M13 10h21v6H13z\" fill=\"#f8eadb\"/><rect x=\"13\" y=\"20\" width=\"21\" height=\"11\" rx=\"2\" fill=\"#fff5e8\"/><path d=\"M20 20v11m7-11v11M38 21h5v-8\"/><circle cx=\"43\" cy=\"12\" r=\"2.7\" fill=\"#cd7f91\"/><path d=\"M17 23l2 3-2 3-2-3zM24 23l2 3-2 3-2-3zM31 23l2 3-2 3-2-3z\" fill=\"#c46f85\" stroke=\"none\"/><rect x=\"18\" y=\"35\" width=\"11\" height=\"3\" rx=\"1\" fill=\"#a16a7b\"/>","phone":"<rect x=\"13\" y=\"4\" width=\"23\" height=\"40\" rx=\"6\" fill=\"#d8a5a6\"/><rect x=\"16\" y=\"7\" width=\"17\" height=\"34\" rx=\"4\" fill=\"#fff1e7\" stroke=\"none\"/><rect x=\"21\" y=\"8\" width=\"7\" height=\"2.5\" rx=\"1.2\" fill=\"#9b6876\" stroke=\"none\"/><path d=\"M24 20c-6-7-12 2 0 10 12-8 6-17 0-10z\" fill=\"#d78d9e\"/><path d=\"M21 37h7\"/>","letter":"<g transform=\"rotate(-8 24 24)\"><rect x=\"5\" y=\"12\" width=\"38\" height=\"27\" rx=\"3\" fill=\"#f2c6c6\"/><path d=\"M6 14l18 14 18-14M6 37l13-12m23 12L29 25\"/><path d=\"M24 24c-4-5-9 1 0 7 9-6 4-12 0-7z\" fill=\"#cf8699\"/></g>","arrow":"<path d=\"M13 34L34 13M19 13h15v15\" stroke=\"#a16578\" stroke-width=\"3.3\"/>","stars":"<path d=\"M14 5l3 11 11 3-11 3-3 11-3-11-10-3 10-3z\" fill=\"#fff4da\" stroke=\"#d6a47f\"/><path d=\"M36 21l2 7 7 2-7 2-2 7-2-7-7-2 7-2z\" fill=\"#f9d5bc\" stroke=\"#d6a47f\"/>","clock":"<circle cx=\"24\" cy=\"24\" r=\"16\" fill=\"#faeddf\"/><path d=\"M24 11v13l7 5\" stroke=\"#a16578\" stroke-width=\"2.5\"/>"};
  function homeIcon(name) {
    return '<svg class="lomo-mini-art" viewBox="0 0 48 48" fill="none" stroke="#b77c87" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + HOME_ICON_ART[name] + '</svg>';
  }
  function flightArt() {
    return '<path class="journey-plane-art" d="M-45 -5 L-10 -5 L-28 -34 L-17 -37 L14 -7 L35 -7 Q47 -7 48 0 Q47 7 35 7 L14 7 L-17 37 L-28 34 L-10 5 L-34 5 L-42 16 L-48 14 L-43 0 L-48 -14 L-42 -16 Z"/>';
  }
  function lomoBanner(name) {
    const copy = lomoHeadlines[name];
    if (!copy) return "";
    return '<header class="lomo-chapter-banner" aria-label="' + escapeText(copy[0]) + '">' +
      '<div class="lomo-banner-image">' + photo(0) + '</div>' +
      '<div class="lomo-banner-film" aria-hidden="true"></div>' +
      '<div class="lomo-banner-vignette" aria-hidden="true"></div>' +
      '<div class="lomo-banner-words"><span class="lomo-banner-kicker">LOMO DREAM DIARY <b>✶</b> ' + escapeText(cfg.dateLabel) + '</span>' +
      '<h1>' + escapeText(copy[0]) + '</h1><p>' + escapeText(copy[2]) + ' ♡</p></div>' +
      '<span class="lomo-banner-note" aria-hidden="true">Happy<br>Birthday ♡</span></header>';
  }
  function screen(name, content, full) {
    return '<section class="scene scene--' + name +
      ' scene--scrapbook scene--lomo' + (full ? " scene--full" : "") +
      '">' + scrapbookFurnish(name) + lomoBanner(name) + content + "</section>";
  }
  function photo(i, css, emoji) {
    const url = cfg.photos[i];
    if (url) return '<img class="memory-photo" src="' + escapeText(url) +
      '" alt="自定义的回忆照片 ' + (i + 1) + '" decoding="async" />';
    if (i === 0) return '<img class="memory-photo lomo-art-hero" src="./lomo-ai-hero.webp" alt="复古花田封面示例插画" loading="eager" decoding="async" />';
    return '<span class="lomo-image-slot ' + (css || "photo-placeholder") +
      '" role="img" aria-label="待上传第 ' + (i + 1) + ' 张私人照片">' +
      '<span class="lomo-slot-mark" aria-hidden="true">✧</span><small>MEMORY / ' + String(i + 1).padStart(2, "0") + '</small><span>等待你的照片 ♡</span></span>';
  }
  function renderMemoryCard(i) {
    const location = locations[i];
    return '<article class="map-postcard" data-postcard="' + i + '" aria-label="' + escapeText(location.name) + '的照片组">' +
      '<div class="postcard-head"><span class="postcard-date">TRAVEL DIARY · ' + String(i + 1).padStart(2, "0") + '</span><strong>' + escapeText(location.name) + '</strong><span>' + escapeText(location.note) + '</span></div>' +
      '<div class="postcard-photo-row">' + [0, 1, 2].map(function (j) { return '<figure class="postcard-polaroid">' + photo(3 + i * 3 + j, "memory-placeholder", j === 0 ? location.icon : emojis[(i + j) % emojis.length]) + '</figure>'; }).join("") + '</div></article>';
  }

  function redHeart(index) {
    return '<svg class="heart-icon" viewBox="0 0 100 90" role="img" aria-label="红色爱心" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="heartGlaze-' + index + '" x1="0" y1="0" x2=".2" y2="1"><stop stop-color="#ff8c98"/><stop offset=".42" stop-color="#ef354d"/><stop offset="1" stop-color="#a90028"/></linearGradient></defs>' +
      '<path d="M50 83C33 67 8 47 8 28 8 11 20 5 32 5c11 0 17 6 18 14C55 7 64 5 74 5c14 0 22 10 22 24 0 19-24 41-46 54Z" fill="url(#heartGlaze-' + index + ')" stroke="#a50b2c" stroke-width="3"/>' +
      '<path d="M16 26c2-9 9-13 17-12" fill="none" stroke="#ffd5dc" stroke-width="5" stroke-linecap="round" opacity=".85"/></svg>';
  }
  function header(kicker, title, description) {
    return '<div class="scene-copy"><span class="eyebrow">' + kicker + '</span><h2 class="section-title">' + title + '</h2><p class="copy">' + description + "</p>";
  }
  function complete() {
    if (unlocked.has(current)) return;
    unlocked.add(current);
    nextBtn.disabled = false;
    if (current === chapters.length - 1) nextBtn.textContent = "从头再来 ↺";
    chime();
  }
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2200);
  }
  function chime() {
    if (!soundOn) return;
    try {
      audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === "suspended") audioContext.resume();
      [523.25, 659.25, 783.99].forEach(function (frequency, index) {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = audioContext.currentTime + index * .09;
        osc.type = "sine";
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(.0001, start);
        gain.gain.exponentialRampToValueAtTime(.095, start + .02);
        gain.gain.exponentialRampToValueAtTime(.0001, start + .38);
        osc.connect(gain).connect(audioContext.destination);
        osc.start(start);
        osc.stop(start + .39);
      });
    } catch (err) {
      soundOn = false;
      soundToggle.querySelector(".sound-indicator").textContent = "OFF";
    }
  }
  function confetti(count) {
    const scene = stage.querySelector(".scene");
    if (!scene) return;
    // Celebration is a separate absolute overlay, never a grid/flex child
    // of the scene. Adding/removing particles must not change page height.
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    // Keep the original last-child layout selectors pointing at content.
    scene.prepend(layer);
    for (let i = 0; i < (count || 24); i++) {
      const bit = document.createElement("span");
      bit.className = "confetti";
      bit.style.left = (5 + Math.random() * 90) + "%";
      bit.style.animationDelay = Math.random() * .7 + "s";
      bit.style.animationDuration = (1.8 + Math.random() * 1.5) + "s";
      bit.style.backgroundColor = ["#d34370", "#e7b94d", "#2f6e88", "#698c70"][i % 4];
      layer.appendChild(bit);
    }
    setTimeout(function () { layer.remove(); }, 4200);
  }
  function newScene(index) {
    if (index < 0 || index >= chapters.length) return;
    cancelSceneAnimation();
    cancelSceneAnimation = function () {};
    current = index;
    clearTimeout(activeTimer);
    stage.innerHTML = renderScene();
    chapterLabel.textContent = "CHAPTER " + String(current + 1).padStart(2, "0") + " / " + String(chapters.length).padStart(2, "0") + "  ·  " + chapters[current];
    progressDots.innerHTML = chapters.map(function (name, i) {
      return '<span class="progress-dot ' + (i === current ? "is-current" : i < current ? "is-past" : "") + '" title="' + name + '" aria-label="' + name + '"></span>';
    }).join("");
    backBtn.disabled = current === 0;
    nextBtn.disabled = !unlocked.has(current);
    nextBtn.textContent = current === chapters.length - 1 ? "从头再来 ↺" : "下一站 →";
    attachInteractions();
    document.querySelectorAll("[data-lomo-nav]").forEach(function(btn){
      const at = Number(btn.dataset.lomoNav);
      btn.setAttribute("aria-current", at === current ? "page" : "false");
      btn.classList.toggle("is-active", at === current);
    });
    stage.focus({ preventScroll: true });
  }
  function goNext() {
    if (!unlocked.has(current)) return showToast("先完成这一页的小任务吧 ♡");
    if (current === chapters.length - 1) return restart();
    newScene(current + 1);
  }
  function restart() {
    unlocked = new Set();
    newScene(0);
  }
  function renderScene() {
    switch (current) {
      case 0: return screen("gift",
        '<div class="lomo-home">' +
        '<section class="lomo-home-hero" aria-label="Lomo Dream Diary 生日首页">' +
        '<div class="lomo-home-image">' + photo(0) + '</div>' +
        '<div class="lomo-home-filter" aria-hidden="true"></div>' +
        '<div class="lomo-film-sprocket" aria-hidden="true"></div>' +
        '<div class="lomo-hero-inner"><span class="lomo-hero-kicker">A BIRTHDAY SCRAPBOOK &nbsp; / &nbsp; ' + escapeText(cfg.dateLabel) + '</span>' +
        '<h1>Lomo<br><em>Dream Diary</em></h1><p>给 '+escapeText(cfg.recipient)+' · '+escapeText(cfg.age)+' 岁的生日纪念册 ♡</p>' +
        '<button id="unwrapBtn" type="button" class="lomo-paper-button">Open the Diary <span aria-hidden="true">' + homeIcon("arrow") + '</span></button></div>' +
        '<span class="lomo-hero-handwritten">Happy<br>Birthday ♡</span><span class="lomo-hero-stars" aria-hidden="true">' + homeIcon("stars") + '</span></section>' +
        '<div class="lomo-home-chapters"><button class="lomo-home-camera-object" data-lomo-jump="1" type="button" aria-label="进入拍立得相机章节"><img src="./lomo-ai-camera.webp" alt="GPT生成的奶油色复古拍立得和正在显影的相片" loading="eager" decoding="async"><span aria-hidden="true">✦ click to capture</span></button><section class="lomo-cover-intro"><span class="lomo-small-label">01 / THE LITTLE CAMERA</span><h2>The Birthday <em>Camera</em></h2><p>按下快门，把今天的温柔都珍藏起来。</p><span class="lomo-ink-arrow" aria-hidden="true">↝</span></section>' +
        '<div class="lomo-home-photo-teaser" aria-label="重叠相纸与电影胶片">' + [1,2,3].map(function(i){return '<figure class="lomo-teaser-print"><span class="lomo-home-tape"></span><div class="lomo-teaser-image">'+photo(i)+'</div><figcaption>'+['a little flower ♡','our summer','to more'][i-1]+'</figcaption></figure>';}).join('') + '</div>' +
        '<section class="lomo-cover-journey"><span class="lomo-small-label">02 / OUR DREAMY JOURNEY</span><h2>那些走过的路，<br><em>都是我们的故事。</em></h2><div class="lomo-dotted-route" aria-hidden="true">✧ · · · ♡ · · · ✧</div></section>' +
        '<div class="lomo-home-polaroids"><figure><span class="lomo-home-tape"></span>' + photo(2) + '<figcaption>01. First Meet</figcaption></figure><figure><span class="lomo-home-tape"></span>' + photo(3) + '<figcaption>02. Little Escapes</figcaption></figure><figure><span class="lomo-home-tape"></span>' + photo(4) + '<figcaption>03. To More</figcaption></figure></div>' +
        '<div class="lomo-feature-list">' +
        [['camera','拍立得','把此刻冲印成永远',1],['film','回忆胶卷','每一帧都舍不得忘',2],['map','旅行地图','收藏六座城市的浪漫',3],['coupon','幸运券','三份永不失效的心愿',4],['slots','爱心老虎机','拉动摇杆，收藏专属情话',5],['phone','午夜锁屏','等一条零点的祝福',6],['letter','写给你的信','藏在门后的真心话',8]].map(function(item) {
          return '<button class="lomo-feature-link" type="button" data-lomo-jump="' + item[3] + '">' +
            '<span class="lomo-feature-icon" aria-hidden="true">' + homeIcon(item[0]) + '</span>' +
            '<span><strong>' + item[1] + '</strong><small>' + item[2] + '</small></span>' +
            '<span class="lomo-feature-go" aria-hidden="true">' + homeIcon("arrow") + '</span></button>';
        }).join('') + '</div>' +
        '<div class="lomo-home-lock-and-letter"><button class="lomo-lock-postcard" type="button" data-lomo-jump="6"><span>' + homeIcon("clock") + '</span><strong>12:00</strong><small>Happy Birthday ♡</small></button><div class="lomo-lock-copy"><span class="lomo-small-label">07 / LOCKSCREEN MEMORY</span><h3>一条只属于你的零点祝福</h3><p>轻轻向上滑动，就会看到悄悄藏起来的心意。</p><span class="lomo-ink-arrow">↗</span></div><button class="lomo-little-letter" type="button" data-lomo-jump="8"><span class="lomo-small-label">A NOTE FOR YOU ♡</span><strong>给最特别的你，<br>写一封小小的情书。</strong><i>✿</i><span class="lomo-letter-arrow">open it →</span></button></div>' +
        '<div class="lomo-home-gift"><div class="lomo-home-gift-copy"><span>AN ENVELOPE OF LITTLE THINGS</span><strong>先拆开这一份礼物 ♡</strong><p>' + escapeText(cfg.greeting) + '</p></div>' +
        '<div class="gift-zone"><div id="giftBox" class="gift-box" tabindex="0" role="button" aria-label="点击拆开生日礼物">' +
        '<div class="gift-under"><span class="gift-heart">♥</span><span>for ' + escapeText(cfg.recipient) + '</span><small>一张只属于你的惊喜卡片</small></div>' +
        '<div class="gift-flap gift-flap--left"></div><div class="gift-flap gift-flap--right"></div><div class="gift-waistband"><span>just for you · with all my love</span></div>' +
        '<div class="gift-bow" aria-hidden="true"><span class="bow-loop bow-loop--left"></span><span class="bow-loop bow-loop--right"></span><span class="bow-knot"></span><span class="bow-tail bow-tail--left"></span><span class="bow-tail bow-tail--right"></span></div>' +
        '<span class="gift-tag">PULL TO OPEN ♡</span></div></div></div>' +
        '<div class="lomo-home-foot">OUR LITTLE STORY / MADE OF SMALL AND WONDERFUL THINGS ♡</div></div></div>');
      case 1: return screen("photo",
        '<div class="photo-editorial-copy"><span class="eyebrow">02 / A PHOTOGRAPH, JUST FOR YOU</span>' +
        '<h2 class="section-title">Some moments<br><em>feel like forever.</em></h2>' +
        '<p class="copy">有一些日子，轻轻按一下快门，就永远住进记忆里。</p>' +
        '<button class="camera camera--photoreal" id="cameraBtn" aria-label="按下拍立得相机快门" type="button"><img src="./lomo-ai-camera.webp" alt="奶油色复古拍立得示意图" /><span class="camera-shutter-target"></span></button>' +
        '<p class="scene-hint">click the little camera · 等照片慢慢显影</p><div id="flashBurst" class="flash-burst"></div></div>' +
        '<div class="photo-moodboard">' +
        '<div class="moodboard-kraft"></div><div class="moodboard-ripped-paper"></div>' +
        '<figure class="moodboard-underprint"><div class="print-image">' + photo(1) + '</div></figure>' +
        '<div class="polaroid-stack"><figure class="polaroid polaroid--back"><span class="washi-tape"></span><div class="photo-image">' + photo(2) + '</div><figcaption class="photo-caption">sweet little things</figcaption></figure>' +
        '<figure class="polaroid polaroid-main" id="polaroid"><span class="washi-tape"></span><div class="photo-image is-undeveloped" id="photoWell">' + photo(0) + '</div>' +
        '<figcaption class="photo-caption">the day you became my favorite ♡</figcaption>' +
        '<div class="polaroid-decoration"><span class="sticker-party-hat">◢<b>✶</b></span><span class="sticker-spark">✷</span></div></figure></div>' +
        '<span class="moodboard-script">Happy<br>Birthday</span><span class="moodboard-flower" aria-hidden="true">✿</span>' +
        '<span class="moodboard-caption">NO. 02  /  ' + escapeText(cfg.dateLabel) + '</span></div>');
      case 2:
        return screen("film",
          '<div class="film-top"><div><span class="eyebrow">03 / THE FILM ROLL</span><h2 class="section-title">慢慢放映，<em>我们的故事。</em></h2></div><span class="stamp">KEEP THE MOMENTS</span></div>' +
          '<div id="filmWrap" class="film-track-wrap" aria-label="正在缓慢自动放映的回忆胶卷"><div class="film-track">' +
          filmCaptions.map(function (caption, i) {
            return '<div class="film-frame">' + photo(i % 3, "film-placeholder", emojis[i % emojis.length]) + '<small>' + caption + '</small></div>';
          }).join("") + '<div class="film-frame film-end">THE END <b>♡</b><small>故事，还会继续……</small></div></div></div>' +
          '<div class="film-controls"><p class="scene-hint" id="filmHint">胶卷会自己缓缓播放，请耐心看完这一卷 ♡</p><div class="film-play-controls"><button id="filmPlayback" class="film-pill" type="button">Ⅱ 暂停放映</button><button id="filmReplay" class="film-pill film-pill--ghost" type="button">↺ 重播</button></div></div>', true);
      case 3:
        return screen("map", '<div class="map-head"><div><span class="eyebrow">04 / OUR LITTLE TRAVEL ATLAS</span><h2 class="section-title">翻开地图，找寻去过的地方。</h2></div><div class="stamp">POSTCARDS & MEMORIES</div></div>' +
           '<div class="map-layout"><div class="map-board map-board--focus" id="mapBoard">' +
          '<svg class="map-atlas-svg" viewBox="0 0 1448 1086" preserveAspectRatio="xMidYMid meet" aria-label="自定义旅行回忆航线"><rect width="1448" height="1086" fill="#fff5ed"/>' +
          (cfg.mapImage ? '<image href="' + escapeText(cfg.mapImage) + '" width="1448" height="1086" preserveAspectRatio="xMidYMid meet"/>' : '<defs><pattern id="memoryGrid" width="90" height="90" patternUnits="userSpaceOnUse"><circle cx="45" cy="45" r="2.4" fill="#e6bfc2"/></pattern></defs><rect width="1448" height="1086" fill="url(#memoryGrid)"/><text x="724" y="1000" text-anchor="middle" fill="#b88087" font-size="30" letter-spacing="6">YOUR MEMORY BOARD ♡</text>') +
          '<g id="mapRouteLines"></g><g id="flightPlane" class="flight-plane" visibility="hidden">' + flightArt() + '</g></svg>' +
          locations.map(function (l, i) { return '<button class="map-pin" style="left:' + ((l.x - MAP_VIEW.x) / MAP_VIEW.width * 100).toFixed(2) + '%;top:' + ((l.y - MAP_VIEW.y) / MAP_VIEW.height * 100).toFixed(2) + '%" data-pin="' + i + '" type="button" aria-label="打开' + escapeText(l.name) + '回忆"><span class="pin-dot" aria-hidden="true">♥</span><span class="pin-caption" aria-hidden="true">' + escapeText(l.name) + '</span></button>'; }).join("") +
          '<div class="map-postcard-overlay" id="mapPostcardOverlay" aria-hidden="true"><button class="postcard-close" id="closePostcard" type="button" aria-label="收起照片，继续选下一座城市">× 收起照片</button>' + locations.map(function (l, i) { return renderMemoryCard(i); }).join("") + '</div>' +
          '<div class="map-finale" id="mapFinale" aria-hidden="true"><div class="boarding-ticket"><div class="boarding-main"><span class="ticket-airline">♡ OUR SPECIAL FLIGHT</span><strong>MEMORY AIR</strong><div class="airport-pair"><span>' + escapeText(cfg.ticket) + '</span><span class="ticket-plane">✈</span><span>LOVE</span></div><div class="ticket-footer"><small>FLIGHT MEMORY · GATE 02 · ' + escapeText(cfg.dateLabel) + '</small><span class="ticket-barcode" aria-hidden="true"></span></div></div><div class="boarding-stub"><b>' + escapeText(cfg.age) + '</b><small>BOARDING<br>PASS · ∞A</small></div></div><svg class="heart-flight-svg" viewBox="0 0 1448 1086" preserveAspectRatio="xMidYMid meet"><defs><mask id="heartFlightMask"><path id="heartFlightReveal" d="M720.6 864.6 C505.1 677.9 229 518.8 296.3 318.2 C343.5 145.3 599.4 110.7 720.6 332 C848.6 124.5 1118 131.4 1178.6 325.1 C1252.7 560.3 942.9 774.7 720.6 864.6" fill="none" stroke="white" stroke-width="36" stroke-linecap="round"/></mask></defs><path class="heart-flight-dashes" d="M720.6 864.6 C505.1 677.9 229 518.8 296.3 318.2 C343.5 145.3 599.4 110.7 720.6 332 C848.6 124.5 1118 131.4 1178.6 325.1 C1252.7 560.3 942.9 774.7 720.6 864.6" fill="none" stroke="#f0788e" stroke-width="17" stroke-linecap="round" stroke-dasharray="24 16" mask="url(#heartFlightMask)"/><g id="heartFlightPlane" visibility="hidden">' + flightArt() + '</g></svg><div class="heart-flight-message">下一站，<br>我们的未来 ♡</div></div></div>' +
          '<div class="map-detail"><p class="map-detail-kicker">POSTCARD COLLECTION / ' + locations.length + ' PLACES</p><p class="map-status" id="mapStatus">点击任何城市 · 飞机抵达后展开照片 · 已收藏 0 / 6</p></div></div>' +
          '<div class="lomo-map-ticket-teaser"><div class="lomo-ticket-stamp">✈ &nbsp; OUR JOURNEY TICKET</div><strong>To More Together ♡</strong><span>始发站 · 我们的故事 / 终点站 · 我们的未来</span><small>当六个地点都点亮，真正的纪念机票会出现</small></div>' +
           '<div class="city-picker" aria-label="选择要打开的城市">' + locations.map(function (l, i) { return '<button class="city-chip" data-city="' + i + '" type="button"><span>♡</span>' + escapeText(l.name) + '</button>'; }).join("") + '</div>', true);
      case 4:
        return screen("scratch",
          '<div class="scratch-editorial-head"><span class="eyebrow">05 / TICKETS TO FOREVER</span><h2 class="section-title">三张小小的幸运券，<br><em>都写着你。</em></h2><p class="copy">拆开一张属于我们的好运，沿着银色刮层，轻轻揭开下一句喜欢。</p></div>' +
          '<div class="scratch-tickets" aria-label="三张独立的生日刮刮乐优惠券">' +
          [
            { heading: "万年偏爱券", prize: "偏爱有你，永不失效", symbol: "♥" },
            { heading: "无限抱抱券", prize: "想抱就抱，不限次数", symbol: "✿" },
            { heading: "永久陪伴券", prize: "晴天雨天，都一起走", symbol: "★" }
          ].map(function (coupon, i) {
            return '<article class="scratch-ticket-zone scratch-cell" data-cell="' + i + '">' +
              '<div class="coupon-top"><span>LOVE COUPON · 0' + (i + 1) + '</span><span class="coupon-mark">✧</span></div>' +
              '<h3 class="coupon-heading">' + coupon.heading + '</h3>' +
              '<div class="coupon-scratch-surface"><div class="prize"><b>' + coupon.symbol + '</b><strong>' + coupon.prize + '</strong><small>永久有效 ♡</small></div>' +
              '<canvas class="scratch-canvas" data-scratch="' + i + '" tabindex="0" role="button" aria-label="刮开' + coupon.heading + '，按回车也可以揭开"></canvas></div>' +
              '<div class="coupon-bottom"><span>' + escapeText(cfg.dateLabel) + '</span><span>FOR YOU  /  ∞</span></div></article>';
          }).join("") + '</div>' +
          '<div class="scratch-bottom-line"><p class="scene-hint">轻轻刮开每一张，纸屑般的幸运会慢慢出现。</p><button class="scratch-video-reveal" id="scratchAll" type="button">✦ 一键揭晓全部</button></div>' +
          '<div class="coupon-win-stamp win-banner" id="winBanner" role="status">三张全中 · 爱意永久有效 ♡</div>', true);
      case 5:
        return screen("slots", window.LoveSlotV16.markup(), true);
      case 6: {
        const wallpaper = escapeText(cfg.wallpaper || "./lomo-ai-hills.webp");
        const phoneTemplate = "<div class=\"v8-iphone-device\" data-iphone=\"__KIND__\" tabindex=\"0\" aria-label=\"iPhone 锁屏 __TIME__\">\n  <div class=\"v8-iphone-screen\">\n    <div class=\"v8-iphone-wallpaper\" style=\"background-image:url(&quot;__WALLPAPER__&quot;)\"></div>\n    <div class=\"v8-iphone-dim\"></div>\n    <div class=\"v10-ios-sun-glow\" aria-hidden=\"true\"></div>\n    <div class=\"v8-iphone-status\"><span class=\"v8-status-clock\">__TIME__</span><span class=\"v8-system-cluster\" aria-label=\"手机信号、Wi-Fi、电量\"><span class=\"v8-bars\"><i></i><i></i><i></i><i></i></span><svg viewBox=\"0 0 24 18\" class=\"v8-wifi\" aria-hidden=\"true\"><path d=\"M2 6Q12-2 22 6M6 10q6-5 12 0M10 14q2-2 4 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"16\" r=\"1.4\" fill=\"currentColor\"/></svg><span class=\"v8-battery\"><b>80</b></span></span></div>\n    <div class=\"v8-dynamic-island\" aria-hidden=\"true\"><i></i></div>\n    <div class=\"v8-lock-icon\"><svg viewBox=\"0 0 24 28\" aria-hidden=\"true\"><path d=\"M6 12V8a6 6 0 0 1 12 0v4M5 12h14v12H5z\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"2.5\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"18\" r=\"1.7\" fill=\"currentColor\"/></svg></div>\n    <div class=\"v8-lock-date\">__BIRTHDAY_DATE__</div><div class=\"v8-lock-time\">__TIME__</div>\n    <div class=\"v8-lock-notification\"><span class=\"v8-notify-icon\">♥</span><span><b>__SENDER__的生日祝福</b><small>生日快乐！愿你所愿皆成真 ♡</small></span><em>现在</em></div>\n    <div class=\"v8-ios-bottom\"><span class=\"v8-ios-tool\" aria-label=\"手电筒\"><svg viewBox=\"0 0 24 24\"><path d=\"M7 2h10l-2 7H9zM9 11h6v4l-2 2v5h-2v-5l-2-2z\" fill=\"currentColor\"/></svg></span><span class=\"v8-ios-tool\" aria-label=\"相机\"><svg viewBox=\"0 0 24 24\"><path d=\"M4 7h4l2-2h4l2 2h4v12H4z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"13\" r=\"3\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/></svg></span></div>\n    <span class=\"v8-iphone-swipe-caption\">向上轻扫以解锁</span><div class=\"v8-home-indicator\"></div>\n    <div class=\"v8-unlock-reveal\" aria-hidden=\"true\"><span>__LOVE_KICKER__</span><strong>__LOVE_TITLE__</strong><p>__LOVE_BODY__</p></div>\n  </div>\n</div>";
        const iphone = function(time,kind){
          const words = kind === "before" ? ["ONE SECOND TO GO","偏偏是你","在今天结束前，还想再说一次：遇见你，是我最喜欢的巧合。"] : ["HAPPY BIRTHDAY","岁岁相伴","新的一岁，愿你自由快乐。我还想陪你看很多很多次日落。"];
          return phoneTemplate.replaceAll("__TIME__",time).replaceAll("__KIND__",kind).replaceAll("__WALLPAPER__",wallpaper).replaceAll("__BIRTHDAY_DATE__",escapeText(cfg.lockDate)).replaceAll("__SENDER__",escapeText(cfg.sender)).replace("__LOVE_KICKER__",words[0]).replace("__LOVE_TITLE__",words[1]).replace("__LOVE_BODY__",words[2]);
        };
        return screen("phone", 
          '<div class="v8-lock-page" id="v8LockPage" data-moment="before">' +
          '<div class="v8-lock-title"><span class="v8-fancy-lock">♙</span><span>LOMO DREAM DIARY</span><h2>Lockscreen Memory</h2><p>A SPECIAL BIRTHDAY MOMENT</p></div>' +
          '<div class="v10-lock-stamp" aria-hidden="true">POSTCARD · ' + escapeText(cfg.dateLabel) + '</div><div class="v8-lock-grid">' +
            '<aside class="v8-lock-story"><span class="eyebrow">07 / LOCKSCREEN MEMORY</span><h3>Lockscreen<br><em>Memory ♡</em></h3><p>从 23:59 到 00:00，<br>生日到来的那一秒，<br>总该有一份为你准备的惊喜。</p><div class="v8-lock-selector"><button id="v8MomentBefore" data-select-moment="before" class="is-active" type="button">☾ <small>生日倒数</small><b>23:59</b></button><button id="v8MomentAfter" data-select-moment="after" type="button">♥ <small>生日时刻</small><b>00:00</b></button></div><button id="v8PlayMidnight" class="v8-primary" type="button">▶ &nbsp;播放锁屏瞬间 ♡</button><small id="v8MidnightStatus" role="status">选择时刻，或播放午夜切换动画</small></aside>' +
            '<div class="v8-lock-devices"><div class="v8-lock-flower-tag">✿ &nbsp; THE MOMENT WE KEEP &nbsp; ✿</div>'+iphone("23:59","before")+'<span class="v8-phone-arrow" aria-hidden="true">⟶</span>'+iphone("00:00","after")+'<div class="v10-lock-frame-caption" aria-hidden="true"><span>23:59</span><span>· · · ♥ · · ·</span><span>00:00</span></div><div class="v8-device-caption">THE BIRTHDAY LOCKSCREEN &nbsp; · &nbsp; JUST FOR YOU</div></div>' +
            '<aside class="v8-lock-letter"><span class="eyebrow">01 / OUR LITTLE MOMENT</span><h3>锁屏里的生日惊喜</h3><p>当时间来到零点，一条来自 ' + escapeText(cfg.sender) + ' 的生日祝福会轻轻浮现。</p><div class="v8-lock-snapshot">'+photo(2)+'</div><span class="eyebrow">02 / A NOTE FOR YOU</span><h3>一秒钟的喜欢</h3><p>从倒数的一分钟，到零点的第一秒，我都想把温柔留给你。</p><button id="unlockPhone" type="button" class="v8-outline">↑ &nbsp; 上滑解锁这份祝福</button><p class="v8-lock-hint" id="phoneHint">也可以在两只手机屏幕上向上滑动。</p></aside>' +
          '</div></div>', true);
      }
      case 7: {
        const cakeSrc="./lomo-single-candle-v14.avif";
        const personalCake=cfg.cakePhoto ? '<figure class="v14-personal-cake"><img src="'+escapeText(cfg.cakePhoto)+'" alt="你的专属生日照片" loading="lazy"/><figcaption>你的专属生日照片 ♡</figcaption></figure>' : "";
        return screen("notes",
          '<div class="v13-cake-page v8-cake-page" id="lomoCakeAtelier">' +
          '<header class="v13-cake-header"><span class="v13-kicker">08 / A BIRTHDAY CAKE & WISH</span><h2>生日快乐，<em>今天为你点亮烛光。</em></h2><p>一份亲手准备的甜，一束小小的光，和很多很多的喜欢。</p></header>' +
          '<div class="v13-cake-layout">' +
          '<section class="v13-cake-dedication" aria-label="生日祝福"><span class="v13-kicker">ONE LITTLE WISH · ♡</span><h3>把今天的<br>温柔都给你。</h3><p>蛋糕已经准备好了。<br>不用再挑选材料，<br>只要亲手点亮蜡烛。</p><div class="v13-cake-handwriting">made with love<br>for you ♡</div>'+personalCake+'</section>' +
          '<section class="v13-cake-center" aria-label="一根可点燃的生日蜡烛"><span class="v13-photo-topline">✧ THE SWEETEST MOMENT ✧</span>' +
            '<div class="v13-cake-photo-frame" id="lomoCakeScene">' +
              '<img id="v13CakePhoto" class="v13-cake-photo" src="'+cakeSrc+'" alt="花朵、草莓、蓝莓、粉色丝带与一根尚未点亮蜡烛的生日蛋糕" loading="eager" decoding="async"/>' +
              '<div class="v13-flames" id="lomoCandleCluster" aria-hidden="true">'+'<i class="v13-flame" data-flame="0"></i>'+'</div>' +
              '<span id="v13CandleTarget" class="v13-candle-target" aria-hidden="true"></span>' +
            '</div>' +
            '<div id="v13CakeLoveNote" class="v13-cake-love-note" role="status" aria-live="polite"><small id="v13CakeLoveLabel">A LITTLE WISH IS WAITING</small><span id="v13CakeLoveText">把火柴拖向蜡烛，生日的心愿就会亮起来 ♡</span></div>' +
          '</section>' +
          '<aside class="v13-cake-ritual" aria-label="点燃蜡烛的互动"><span class="v13-kicker">01 / LIGHT THE CANDLE</span><h3>点亮这份心愿</h3><p>点击火柴，或按住拖到蜡烛顶端。<br>轻轻点亮这一束烛光。</p>' +
            '<div class="v13-matchbox"><div class="v13-matchbox-art"><span>THE LITTLE FLAME</span><i>✿</i><small>one match, all my love</small></div><button type="button" id="lomoCakeMatch" class="v13-match-drag" aria-label="拖动火柴到蜡烛顶端，点燃一根蜡烛"><i class="v13-match-tip"></i><i class="v13-match-stick"></i></button></div>' +
            '<p id="lomoMatchHint" class="v13-match-hint" role="status">点击火柴，或拖到蜡烛顶端 ♡</p><small class="v13-cake-accessible">点击火柴也能点燃；键盘可按 Enter。</small>' +
          '</aside></div><footer class="v13-cake-foot">✿ &nbsp; HAPPY BIRTHDAY &nbsp; · &nbsp; HANDMADE WITH LOVE &nbsp; ♡</footer>' +
          '</div>', true);
      }
      case 8:
        return screen("door",
          '<div class="door-illustration"><span class="eyebrow">A SPECIAL SURPRISE · 09</span><h2 class="section-title door-heading">有一份惊喜，<br>藏在门的另一边。</h2><div class="door-art-stage"><figure class="door-memory-print"><span class="washi-tape"></span><div class="print-image">' + photo(7) + '</div><figcaption>one little memory / kept forever</figcaption></figure><button class="door-frame" id="doorFrame" type="button" aria-label="点击门板打开惊喜"><img class="door-original" src="./door-art-v17.webp" alt="粉色珍珠蝴蝶结与玫瑰金拱门" draggable="false"><span class="door-glow" aria-hidden="true"></span><span class="door-panel" aria-hidden="true"></span></button></div><button id="openDoor" class="action action--pink" type="button">轻轻推开这扇门 ♡</button><p class="door-text" id="doorText">门后藏着礼物，还有一封只写给你的信。</p></div>' +
          '<div class="letter-shell" id="letterShell" aria-hidden="true"><div class="sealed-envelope" id="sealedEnvelope" aria-hidden="true"><img class="envelope-original" src="./envelope-art-v17.webp" alt="珍珠爱心封缄的粉色缎带信封" draggable="false"></div>' +
          '<div class="letter-paper" id="letterPaper" aria-hidden="true"><span class="letter-kicker">A LETTER TO MY FAVORITE PERSON ♡</span><h2>写给 ' + escapeText(cfg.recipient) + ' 的一封信：</h2><p>' + escapeText(cfg.letter) + '</p><p class="signature">永远站在你这边的人 ♡</p><span class="letter-deco" aria-hidden="true">✧ · ♡ · ✧</span></div></div>');
      default: return "";
    }
  }
  function attachInteractions() {
    switch (current) {
      case 0: setupGift(); break;
      case 1: setupCamera(); break;
      case 2: setupFilm(); break;
      case 3: setupMap(); break;
      case 4: setupScratch(); break;
      case 5: setupSlots(); break;
      case 6: setupPhone(); break;
      case 7: setupNotes(); break;
      case 8: setupDoor(); break;
    }
  }
  function setupGift() {
    let downX = null;
    const box = document.getElementById("giftBox");
    function unwrap() {
      if (box.classList.contains("is-open")) return;
      const home=document.querySelector('.lomo-home');
      if(home)home.classList.add('is-unwrapping');
      box.classList.add("is-open");
      const button = document.getElementById("unwrapBtn");
      button.textContent = "礼物正在拆开… ♡";
      button.disabled = true;
      activeTimer = setTimeout(function () {
        if (current !== 0) return;
        button.textContent = "礼物拆开啦！ ♥";
        complete();
        confetti(18);
      }, 950);
    }
    box.addEventListener("pointerdown", function (event) { downX = event.clientX; box.setPointerCapture(event.pointerId); });
    box.addEventListener("pointerup", function (event) { if (downX !== null && (Math.abs(event.clientX - downX) > 35 || event.pointerType === "mouse" && Math.abs(event.clientX - downX) < 4)) unwrap(); downX = null; });
    box.addEventListener("click", unwrap);
    box.addEventListener("keydown", function (event) { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); unwrap(); } });
    document.getElementById("unwrapBtn").addEventListener("click", unwrap);
  }
  function setupCamera() {
    function snap() {
      const well = document.getElementById("photoWell");
      if (!well.classList.contains("is-undeveloped")) return;
      document.getElementById("flashBurst").classList.add("is-flashing");
      well.classList.remove("is-undeveloped");
      document.getElementById("polaroid").classList.add("is-developed");
      complete();
      showToast("咔嚓！照片洗出来啦 ✨");
    }
    document.getElementById("cameraBtn").addEventListener("click", snap);
  }
  function setupFilm() {
    const wrap = document.getElementById("filmWrap");
    const hint = document.getElementById("filmHint");
    const playback = document.getElementById("filmPlayback");
    const replay = document.getElementById("filmReplay");
    const duration = 14500;
    let raf = 0;
    let paused = false;
    let progress = 0;
    let lastFrame = null;
    const maxScroll = Math.max(0, wrap.scrollWidth - wrap.clientWidth);
    function renderPosition() {
      wrap.scrollLeft = maxScroll * progress;
      if (progress >= 1) {
        playback.textContent = "✓ 放映结束";
        playback.disabled = true;
        hint.textContent = "慢慢看完了这一卷，故事还会继续 ♡";
        complete();
      } else {
        hint.textContent = "自动放映中 · " + Math.floor(progress * 100) + "%";
      }
    }
    function tick(time) {
      if (paused) return;
      if (lastFrame === null) lastFrame = time;
      const elapsed = Math.min(time - lastFrame, 64);
      lastFrame = time;
      progress = Math.min(1, progress + elapsed / duration);
      renderPosition();
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    function start() { lastFrame = null; raf = requestAnimationFrame(tick); }
    playback.addEventListener("click", function () {
      if (progress >= 1) return;
      paused = !paused;
      playback.textContent = paused ? "▶ 继续放映" : "Ⅱ 暂停放映";
      if (paused) cancelAnimationFrame(raf); else start();
    });
    replay.addEventListener("click", function () {
      cancelAnimationFrame(raf);
      progress = 0;
      paused = false;
      playback.disabled = false;
      playback.textContent = "Ⅱ 暂停放映";
      renderPosition();
      start();
    });
    cancelSceneAnimation = function () { cancelAnimationFrame(raf); };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      progress = 1;
      renderPosition();
    } else {
      activeTimer = setTimeout(start, 450);
    }
  }
  function setupMap() {
    const pins = Array.from(document.querySelectorAll(".map-pin"));
    const mapBoard = document.getElementById("mapBoard");
    const mapSvg = mapBoard.querySelector(".map-atlas-svg");
    const chips = Array.from(document.querySelectorAll(".city-chip"));
    const plane = document.getElementById("flightPlane");
    const status = document.getElementById("mapStatus");
    const routes = document.getElementById("mapRouteLines");
    const overlay = document.getElementById("mapPostcardOverlay");
    const finale = document.getElementById("mapFinale");
    let lastStop = null;
    const visited = new Set();
    let flying = false;
    let modalOpen = false;
    let finaleStarted = false;
    let raf = 0;
    let revealTimer = 0;
    let flightSequence = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The image and overlay share one 1448×1086 coordinate frame. Transform
    // artwork-space anchors through the SVG viewport so pins stay aligned responsively.
    function alignPinsToMap() {
      const matrix = mapSvg.getScreenCTM();
      if (!matrix) return;
      const board = mapBoard.getBoundingClientRect();
      pins.forEach(function (pin, index) {
        const spot = new DOMPoint(locations[index].x, locations[index].y).matrixTransform(matrix);
        pin.style.left = (spot.x - board.left - mapBoard.clientLeft).toFixed(1) + "px";
        pin.style.top = (spot.y - board.top - mapBoard.clientTop).toFixed(1) + "px";
      });
    }
    alignPinsToMap();
    window.addEventListener("resize", alignPinsToMap, { passive: true });
    function showPostcard(id) {
      overlay.setAttribute("aria-hidden", "false");
      overlay.classList.add("is-open");
      overlay.querySelectorAll(".map-postcard").forEach(function (card) { card.classList.toggle("is-visible", Number(card.dataset.postcard) === id); });
      modalOpen = true;
      status.textContent = locations[id].name + " · 翻开三张照片，再收起继续旅行 ♡";
    }
    function arrive(id) {
      visited.add(id);
      pins[id].classList.add("is-visited");
      chips[id].classList.add("is-visited");
      pins.forEach(function (pin, i) { pin.classList.toggle("is-current", i === id); });
      chips.forEach(function (chip, i) { chip.classList.toggle("is-current", i === id); });
      lastStop = id;
      flying = false;
      plane.setAttribute("visibility", "hidden");
      showPostcard(id);
    }
    function showHeartFinale() {
      if (finaleStarted) return;
      finaleStarted = true;
      finale.classList.add("is-active");
      finale.setAttribute("aria-hidden", "false");
      pins.forEach(function (pin) { pin.disabled = true; });
      chips.forEach(function (chip) { chip.disabled = true; });
      status.textContent = "六站集齐 · 你的专属登机牌已到达 · 正在画出爱心航线…";
      revealTimer = setTimeout(function () {
        if (current !== 3) return;
        finale.classList.add("is-flying-heart");
        const reveal = document.getElementById("heartFlightReveal");
        const heartPlane = document.getElementById("heartFlightPlane");
        const len = reveal.getTotalLength();
        reveal.style.strokeDasharray = String(len);
        reveal.style.strokeDashoffset = String(len);
        heartPlane.setAttribute("visibility", "visible");
        let start = null;
        function tick(time) {
          if (start === null) start = time;
          const t = reduceMotion ? 1 : Math.min(1, (time - start) / 4250);
          const eased = t * t * (3 - 2 * t);
          const point = reveal.getPointAtLength(len * eased);
          const ahead = reveal.getPointAtLength(Math.min(len, len * eased + 1));
          const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI;
          heartPlane.setAttribute("transform", "translate(" + point.x + "," + point.y + ") rotate(" + angle + ")");
          reveal.style.strokeDashoffset = String(len * (1 - eased));
          if (t < 1) raf = requestAnimationFrame(tick);
          else {
            heartPlane.setAttribute("visibility", "hidden");
            finale.classList.add("is-finished");
            status.textContent = "下一站，我们的未来 ♡";
            complete();
            confetti(20);
          }
        }
        raf = requestAnimationFrame(tick);
      }, reduceMotion ? 0 : 1900);
    }
    document.getElementById("closePostcard").addEventListener("click", function () {
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      overlay.querySelectorAll(".map-postcard").forEach(function (card) { card.classList.remove("is-visible"); });
      modalOpen = false;
      status.textContent = "已收藏 " + visited.size + " / " + locations.length + " 座城市 · 任意选择下一站";
      if (visited.size === locations.length) showHeartFinale();
    });
    function flyTo(id) {
      // The first selected city has no real previous stop: do not draw a fake route.
      if (lastStop === null) { arrive(id); return; }
      if (id === lastStop) { arrive(id); return; }
      const a = locations[lastStop];
      const b = locations[id];
      const dx = b.x - a.x, dy = b.y - a.y;
      const bend = Math.max(16,Math.min(82,Math.hypot(dx,dy)*.075));
      const cx = (a.x+b.x)/2 + (dy >= 0 ? bend : -bend);
      const cy = (a.y+b.y)/2 - (dx >= 0 ? bend : -bend);
      const NS = "http://www.w3.org/2000/svg";
      const pathData = "M"+a.x+" "+a.y+" Q"+cx.toFixed(1)+" "+cy.toFixed(1)+" "+b.x+" "+b.y;
      const flightLayer = document.createElementNS(NS,"g");
      flightLayer.setAttribute("class","flight-route-group");
      const maskId = "flight-route-mask-" + (++flightSequence);
      const mask = document.createElementNS(NS,"mask");
      mask.setAttribute("id", maskId);
      mask.setAttribute("maskUnits", "userSpaceOnUse");
      mask.setAttribute("x", String(MAP_VIEW.x));
      mask.setAttribute("y", String(MAP_VIEW.y));
      mask.setAttribute("width", String(MAP_VIEW.width));
      mask.setAttribute("height", String(MAP_VIEW.height));
      const revealPath = document.createElementNS(NS,"path");
      revealPath.setAttribute("d", pathData);
      revealPath.setAttribute("fill", "none");
      revealPath.setAttribute("stroke", "white");
      revealPath.setAttribute("stroke-width", "36");
      revealPath.setAttribute("stroke-linecap", "round");
      mask.appendChild(revealPath);
      flightLayer.appendChild(mask);
      const path = document.createElementNS(NS,"path");
      path.setAttribute("class","flight-route");
      path.setAttribute("d", pathData);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke-dasharray", "24 16");
      path.setAttribute("mask", "url(#" + maskId + ")");
      flightLayer.appendChild(path);
      routes.appendChild(flightLayer);
      if (routes.children.length > 6) routes.firstElementChild.remove();
      const length = path.getTotalLength();
      revealPath.style.strokeDasharray = String(length);
      revealPath.style.strokeDashoffset = String(length);
      plane.setAttribute("visibility","visible");
      const duration = 1850;
      let start = null;
      flying = true;
      status.textContent = "✈ 飞向" + locations[id].name + " · 飞机正在沿航线前进…";
      function tick(time) {
        if (start === null) start = time;
        const t = reduceMotion ? 1 : Math.min(1, (time - start) / duration);
        const eased = t * t * (3 - 2 * t);
        const point = path.getPointAtLength(length * eased);
        const nextPoint = path.getPointAtLength(Math.max(0,Math.min(length, length * eased + (eased < .98 ? 2 : -2))));
        const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x) * 180 / Math.PI + (eased >= .98 ? 180 : 0);
        plane.setAttribute("transform", "translate(" + point.x.toFixed(2) + " " + point.y.toFixed(2) + ") rotate(" + angle.toFixed(1) + ")");
        revealPath.style.strokeDashoffset = String(length * (1 - eased));
        if (t < 1) raf = requestAnimationFrame(tick);
        else arrive(id);
      }
      raf = requestAnimationFrame(tick);
    }
    function choose(id) {
      if (flying || modalOpen || finaleStarted) return;
      flyTo(id);
    }
    pins.forEach(function (pin) { pin.addEventListener("click", function () { choose(Number(pin.dataset.pin)); }); });
    chips.forEach(function (chip) { chip.addEventListener("click", function () { choose(Number(chip.dataset.city)); }); });
    cancelSceneAnimation = function () { cancelAnimationFrame(raf); clearTimeout(revealTimer); window.removeEventListener("resize", alignPinsToMap); };
  }
  function setupScratch() {
    const cells = Array.from(document.querySelectorAll(".scratch-cell"));
    let scratched = new Set();
    function reveal(index) {
      if (scratched.has(index)) return;
      scratched.add(index);
      const clearedCanvas = cells[index].querySelector("canvas");
      clearedCanvas.getContext("2d").clearRect(0, 0, clearedCanvas.width, clearedCanvas.height);
      cells[index].classList.add("is-cleared");
      if (scratched.size === 3) {
        document.getElementById("winBanner").classList.add("is-visible");
        complete();
        confetti(23);
      }
    }
    cells.forEach(function (cell, index) {
      const canvas = cell.querySelector("canvas");
      const width = Math.max(canvas.clientWidth, 1), height = Math.max(canvas.clientHeight, 1);
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.scale(scale, scale);
      const foil = ctx.createLinearGradient(0, 0, width, height);
      foil.addColorStop(0, "#56565d");
      foil.addColorStop(.26, "#606069");
      foil.addColorStop(.56, "#5a5b64");
      foil.addColorStop(.83, "#62636c");
      foil.addColorStop(1, "#54555e");
      ctx.fillStyle = foil;
      ctx.fillRect(0, 0, width, height);
      ctx.save();
      ctx.globalAlpha = .05;
      ctx.strokeStyle = "#a1a0a4";
      for (let x = -height; x < width + height; x += 12) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + height, height); ctx.stroke();
      }
      ctx.restore();
      ctx.fillStyle = "#e9e6e8";
      ctx.font = "bold 11px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("SCRATCH", width / 2, height / 2 - 7);
      ctx.fillText("刮开看看", width / 2, height / 2 + 12);
      let isDown = false, last = null;
      function point(ev) { const r = canvas.getBoundingClientRect(); return { x: (ev.clientX - r.left) * width / r.width, y: (ev.clientY - r.top) * height / r.height }; }
      function scrape(ev) {
        if (!isDown || scratched.has(index)) return;
        ev.preventDefault();
        const p = point(ev);
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 25;
        ctx.beginPath();
        ctx.moveTo(last ? last.x : p.x, last ? last.y : p.y);
        ctx.lineTo(p.x, p.y); ctx.stroke();
        ctx.beginPath(); ctx.arc(p.x, p.y, 12.5, 0, Math.PI * 2); ctx.fill();
        last = p;
      }
      canvas.addEventListener("pointerdown", function (ev) { isDown = true; last = null; canvas.setPointerCapture(ev.pointerId); scrape(ev); });
      canvas.addEventListener("pointermove", scrape);
      canvas.addEventListener("pointerup", function () {
        isDown = false;
        if (scratched.has(index)) return;
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let cleared = 0;
        for (let i = 3; i < data.length; i += 16) { if (data[i] < 85) cleared++; }
        if (cleared > (data.length / 16) * .38) reveal(index);
      });
      canvas.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); reveal(index); } });
    });
    document.getElementById("scratchAll").addEventListener("click", function () { cells.forEach(function (cell, i) { reveal(i); }); });
  }
  function setupSlots() {
    window.LoveSlotV16.mount(document.querySelector(".love-slot-v16"), {onWin:function(){if(current===5){complete();confetti(14);}}});
  }

  function setupPhone() {
    const page = document.getElementById("v8LockPage");
    const before = document.getElementById("v8MomentBefore");
    const after = document.getElementById("v8MomentAfter");
    const play = document.getElementById("v8PlayMidnight");
    const unlockBtn = document.getElementById("unlockPhone");
    const status = document.getElementById("v8MidnightStatus");
    let locked = true;
    let seq = 0;
    function choose(moment) {
      if(!page) return;
      page.dataset.moment=moment;
      before.classList.toggle("is-active",moment==="before");
      after.classList.toggle("is-active",moment==="after");
      status.textContent=moment==="after"?"00:00 · "+cfg.sender+"的生日祝福已经抵达 ♡":"23:59 · 最后一秒，还藏着一份惊喜";
    }
    function playMidnight(){
      const ticket=++seq; choose("before");
      page.classList.remove("is-midnight-switching");
      void page.offsetWidth;
      page.classList.add("is-midnight-switching");
      play.disabled=true;
      status.textContent="23:59 · 生日倒数中…";
      activeTimer=setTimeout(function(){
        if(ticket!==seq||current!==6)return;
        choose("after");
        play.disabled=false;
        play.textContent="↻ &nbsp;再看一次零点 ♡";
        chime();
      },2500);
    }
    function unlock(){
      ++seq;
      choose("after");
      if(!locked)return;
      locked=false;
      page.classList.add("is-unlocked");
      unlockBtn.textContent="♡ &nbsp;解锁成功";
      document.getElementById("phoneHint").textContent="从今天起，继续把我们的日子收藏起来。";
      complete();
    }
    before.addEventListener("click",function(){++seq;choose("before");play.disabled=false;});
    after.addEventListener("click",function(){++seq;choose("after");play.disabled=false;});
    play.addEventListener("click",playMidnight);
    unlockBtn.addEventListener("click",unlock);
    page.querySelectorAll(".v8-iphone-device").forEach(function(phone){
      let pointerY=null;
      phone.addEventListener("pointerdown",function(ev){pointerY=ev.clientY;});
      phone.addEventListener("pointerup",function(ev){if(pointerY!==null&&pointerY-ev.clientY>30)unlock();pointerY=null;});
      phone.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();unlock();}});
    });
    choose("before");
    if(!window.matchMedia("(prefers-reduced-motion:reduce)").matches) {
      activeTimer=setTimeout(function(){if(current===6)playMidnight();},4500);
    }
  }
  function setupNotes() {
    const page=document.getElementById("lomoCakeAtelier");
    const photo=document.getElementById("v13CakePhoto");
    const match=document.getElementById("lomoCakeMatch");
    const target=document.getElementById("v13CandleTarget");
    const hint=document.getElementById("lomoMatchHint");
    const note=document.getElementById("v13CakeLoveNote");
    const label=document.getElementById("v13CakeLoveLabel");
    const message=document.getElementById("v13CakeLoveText");
    let pointer=null,lit=false,dragged=false;
    // The ritual uses a fixed photographed wick; custom cake photos remain separate.
    function resetMatch(){
      match.classList.remove("is-dragging","is-near");
      match.style.removeProperty("--match-x");
      match.style.removeProperty("--match-y");
      pointer=null;
    }
    function lightCandles(){
      if(lit)return;
      lit=true;
      resetMatch();
      page.classList.add("is-lit");
      match.disabled=true;
      match.setAttribute("aria-label","生日蜡烛已经点亮");
      hint.textContent="生日快乐！为你点亮了这一束烛光 ♡";
      label.textContent="HAPPY BIRTHDAY · FOR YOU";
      message.textContent="愿你新的一岁，眼里总有光，身边总有爱。所有的幸运，都向你奔来。♡";
      note.classList.add("is-written");
      confetti(18);
      chime();
      complete();
    }
    function inside(x,y){
      const r=target.getBoundingClientRect();
      return x>=r.left-12&&x<=r.right+12&&y>=r.top-14&&y<=r.bottom+14;
    }
    match.addEventListener("pointerdown",function(ev){
      if(lit||(ev.pointerType==="mouse"&&ev.button!==0))return;
      ev.preventDefault();
      pointer={id:ev.pointerId,x:ev.clientX,y:ev.clientY};
      dragged=false;
      match.classList.add("is-dragging");
      match.setPointerCapture(ev.pointerId);
    });
    match.addEventListener("pointermove",function(ev){
      if(!pointer||ev.pointerId!==pointer.id||lit)return;
      const dx=ev.clientX-pointer.x,dy=ev.clientY-pointer.y;
      if(Math.hypot(dx,dy)>6)dragged=true;
      match.style.setProperty("--match-x",dx+"px");
      match.style.setProperty("--match-y",dy+"px");
      match.classList.toggle("is-near",dragged&&inside(ev.clientX,ev.clientY));
    });
    match.addEventListener("pointerup",function(ev){
      if(!pointer||ev.pointerId!==pointer.id)return;
      const success=dragged&&inside(ev.clientX,ev.clientY);
      resetMatch();
      if(success||!dragged)lightCandles();
    });
    match.addEventListener("pointercancel",resetMatch);
    match.addEventListener("lostpointercapture",function(){if(!lit)resetMatch();});
    match.addEventListener("click",function(){if(!dragged)lightCandles();});
    match.addEventListener("keydown",function(ev){
      if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();lightCandles();}
    });
    photo.addEventListener("error",function(){
      match.disabled=true;
      hint.textContent="蛋糕图片加载异常，请刷新后重试。";
    });
  }
  function setupDoor() {
    const frame = document.getElementById("doorFrame");
    const openButton = document.getElementById("openDoor");
    const scene = stage.querySelector(".scene--door");
    const shell = document.getElementById("letterShell");
    function open() {
      if (frame.classList.contains("is-open")) return;
      frame.classList.add("is-open");
      scene.classList.add("is-door-opening");
      document.getElementById("doorText").textContent = "门慢慢推开，一封信正向你飞来…";
      openButton.textContent = "惊喜正在到来… ♡";
      openButton.disabled = true;
      frame.setAttribute("aria-label", "惊喜之门已经打开");
      activeTimer = setTimeout(function () {
        if (current !== 8) return;
        shell.setAttribute("aria-hidden", "false");
        scene.classList.add("is-envelope-arriving");
        activeTimer = setTimeout(function () {
          if (current !== 8) return;
          scene.classList.add("is-letter-open");
          document.getElementById("letterPaper").setAttribute("aria-hidden", "false");
          document.getElementById("doorText").textContent = "嘘，真正的礼物就在门后。快去看看！";
          confetti(26);
          activeTimer = setTimeout(function () {
            if (current !== 8) return;
            openButton.textContent = "生日快乐，永远！ ♡";
            complete();
          }, 1350);
        }, 2200);
      }, 950);
    }
    frame.addEventListener("click", open);
    openButton.addEventListener("click", open);
  }
  function updateForm() {
    form.elements.recipient.value = cfg.recipient;
    form.elements.age.value = cfg.age;
    form.elements.greeting.value = cfg.greeting;
    form.elements.letter.value = cfg.letter;
    for(const k of ["dateLabel","lockDate","sender","ticket"])form.elements[k].value=cfg[k];
    form.elements.places.value=cfg.places.map(p=>p.name+" | "+p.note+" | "+p.x+" | "+p.y).join("\n");
    document.getElementById("mapRemove").checked=false;
    renderMapEditor(cfg.mapImage);
  }
  function visitChapter(index) {
    if (!Number.isInteger(index) || index < 0 || index >= chapters.length) return;
    // Public dummy-data preview allows visual review of every page;
    // the real birthday story still only advances after each activity.
    if (!DEMO_MODE && index > 0 && !unlocked.has(index - 1) && index !== current) {
      showToast("先完成前面的生日小任务，就能解锁这一页 ♡");
      return;
    }
    newScene(index);
    if (typeof window.scrollTo === "function") window.scrollTo({top:0,behavior:"instant"});
  }
  document.addEventListener("click", function(event) {
    const target = event.target.closest("[data-lomo-nav], [data-lomo-jump]");
    if (!target) return;
    event.preventDefault();
    visitChapter(Number(target.dataset.lomoNav ?? target.dataset.lomoJump));
    const nav = document.getElementById("lomoNav");
    if (nav) nav.classList.remove("is-open");
    const toggle = document.getElementById("lomoMenuToggle");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  });
  const menuToggle = document.getElementById("lomoMenuToggle");
  if (menuToggle) menuToggle.addEventListener("click", function() {
    const nav = document.getElementById("lomoNav");
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nextBtn.addEventListener("click", goNext);
  backBtn.addEventListener("click", function () { newScene(current - 1); });
  document.getElementById("restart").addEventListener("click", function (ev) { ev.preventDefault(); restart(); });
  soundToggle.addEventListener("click", function () {
    soundOn = !soundOn;
    soundToggle.querySelector(".sound-indicator").textContent = soundOn ? "ON" : "OFF";
    soundToggle.setAttribute("aria-label", soundOn ? "关闭音效" : "打开音效");
    if (soundOn) chime();
  });
  document.getElementById("customizeToggle").addEventListener("click", function () { form.reset(); ++mapReadSequence; updateForm(); dialog.showModal(); });
  document.getElementById("closeCustomize").addEventListener("click", function () { dialog.close(); });
  document.getElementById("restoreDefaults").addEventListener("click",function(){++mapReadSequence;cfg=copyDefault();locations=cfg.places;form.reset();updateForm();updateCredit();restart();showToast("已恢复示例；导出的文件不会自动删除");});
  let mapDraftImage="",mapReadSequence=0;
  function readPlaces(){
    const lines=form.elements.places.value.trim().split(/\r?\n/);
    if(lines.length!==6)throw Error("请填写恰好六行，每行 地点 | 备注 | X | Y");
    return cfg.places.map((p,i)=>{const [name,note,x,y]=lines[i].split("|");return {...p,name:(name||"").trim()||p.name,note:(note||"").trim()||p.note,x:x&&x.trim()&&Number.isFinite(Number(x))?Math.max(40,Math.min(1408,Number(x))):p.x,y:y&&y.trim()&&Number.isFinite(Number(y))?Math.max(40,Math.min(1046,Number(y))):p.y};});
  }
  function drawMapPins(){
    const overlay=document.getElementById("mapEditorPins");overlay.replaceChildren();
    let places;try{places=readPlaces();}catch{return;}
    places.forEach((p,i)=>{const dot=document.createElement("span");dot.textContent=String(i+1);dot.style.left=(100*p.x/1448)+"%";dot.style.top=(100*p.y/1086)+"%";overlay.append(dot);});
  }
  function renderMapEditor(value){
    mapDraftImage=value||"";const img=document.getElementById("mapEditorImg");
    if(mapDraftImage){img.src=mapDraftImage;img.hidden=false;}else{img.removeAttribute("src");img.hidden=true;}
    drawMapPins();
  }
  document.getElementById("mapInput").addEventListener("change",async function(){
    const seq=++mapReadSequence;
    try{const f=this.files[0];if(f){const data=await imageData(f);if(seq===mapReadSequence){document.getElementById("mapRemove").checked=false;renderMapEditor(data);}}}
    catch(e){alert("无法导入地图："+e.message);this.value="";}
  });
  document.getElementById("mapRemove").addEventListener("change",function(){++mapReadSequence;document.getElementById("mapInput").value="";renderMapEditor(this.checked?"":cfg.mapImage);});
  form.elements.places.addEventListener("input",drawMapPins);
  document.getElementById("mapEditor").addEventListener("click",function(e){
    let places;try{places=readPlaces();}catch(err){alert(err.message);return;}
    const box=this.getBoundingClientRect(),i=Number(document.getElementById("mapPinSelect").value);
    places[i].x=Math.max(40,Math.min(1408,Math.round((e.clientX-box.left)*1448/box.width)));
    places[i].y=Math.max(40,Math.min(1046,Math.round((e.clientY-box.top)*1086/box.height)));
    form.elements.places.value=places.map(p=>p.name+" | "+p.note+" | "+p.x+" | "+p.y).join("\n");drawMapPins();
  });
  async function imageData(file){
    if(!file||file.size>50*1024*1024)throw Error("单张照片须小于 50 MiB");
    const url=URL.createObjectURL(file);
    try{const img=new Image();img.src=url;await img.decode();const scale=Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));const canvas=document.createElement("canvas");canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);return canvas.toDataURL("image/webp",0.9);}finally{URL.revokeObjectURL(url);}
  }
  async function saveForm(exportFile){
    const save=form.querySelector('[type="submit"]'),exp=document.getElementById("exportConfig");save.disabled=exp.disabled=true;
    try{
      const draft=JSON.parse(JSON.stringify(cfg));
      for(const k of ["recipient","age","greeting","letter","dateLabel","lockDate","sender","ticket"])draft[k]=form.elements[k].value.trim()||DEFAULT[k];
      draft.places=readPlaces();
      const mapFile=document.getElementById("mapInput").files[0];
      draft.mapImage=document.getElementById("mapRemove").checked?"":mapFile?await imageData(mapFile):mapDraftImage;
      const files=Array.from(document.getElementById("photosInput").files).slice(0,21);
      if(files.length){draft.photos=[];for(const file of files)draft.photos.push(await imageData(file));}
      for(const [id,k] of [["wallpaperInput","wallpaper"],["cakeInput","cakePhoto"]]){const file=document.getElementById(id).files[0];if(file)draft[k]=await imageData(file);}
      cfg=readConfig(draft);locations=cfg.places;updateCredit();
      for(const id of ["photosInput","wallpaperInput","cakeInput","mapInput"])document.getElementById(id).value="";
      if(exportFile){const data="window.BIRTHDAY_CONFIG = "+JSON.stringify(cfg,null,2)+";\n";const url=URL.createObjectURL(new Blob([data],{type:"text/javascript;charset=utf-8"}));const a=document.createElement("a");a.href=url;a.download="birthday-config.js";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);}
      dialog.close();restart();showToast(exportFile?"已请求下载配置，替换同目录文件后可长期保存 ♡":"已换上你的故事；如需长期保存，请打开编辑并导出配置 ♡");
    }catch(e){showToast("无法保存："+e.message);alert("无法保存："+e.message);}finally{save.disabled=exp.disabled=false;}
  }
  form.addEventListener("submit",function(ev){ev.preventDefault();saveForm(false);});
  document.getElementById("exportConfig").addEventListener("click",function(){if(form.reportValidity())saveForm(true);});
  document.addEventListener("keydown", function (ev) {
    if (dialog.open) return;
    if (ev.key === "ArrowLeft" && current > 0 && ev.target.tagName !== "INPUT") newScene(current - 1);
    if (ev.key === "ArrowRight" && unlocked.has(current) && ev.target.id !== "filmWrap") goNext();
  });
  updateCredit();
  const requested = new URLSearchParams(location.search).get("scene");
  const previewIndex = chapters.findIndex(function (name) { return name === requested; });
  if (previewIndex >= 0) { for (let i = 0; i < previewIndex; i++) unlocked.add(i); newScene(previewIndex); }
  else newScene(0);
  document.getElementById('customizeToggle').hidden = Boolean(window.BIRTHDAY_SERVER_MODE);

})();
