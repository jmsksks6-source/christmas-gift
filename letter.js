(() => {
document.head.insertAdjacentHTML('beforeend', '<link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&display=swap" rel="stylesheet">');
const noise = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.7' numOctaves='3'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='.22'/%3E%3C/svg%3E\")";
const css = document.createElement('style');
css.textContent = `
#page{position:fixed;inset:0;z-index:5;overflow:hidden;transform:translateY(-110%);transition:transform 3.2s cubic-bezier(.35,.9,.35,1.04);background:${noise},#33506b;font-family:'Aref Ruqaa',serif}
#page.down{transform:none}
#rope{position:fixed;inset:0;z-index:4;touch-action:none;display:none}
.flake{position:absolute;top:-20px;background:#f7f3ea;border-radius:45% 55% 50% 40%;animation:drop linear infinite;pointer-events:none}
@keyframes drop{to{transform:translate(35px,110vh) rotate(300deg)}}
.art{position:absolute;filter:drop-shadow(3px 4px 2px #0006)}
#env{position:absolute;left:50%;top:34%;width:min(86vw,340px);height:220px;transform:translateX(-50%) rotate(-2deg);background:${noise},#c39a6b;border-radius:3px 6px 4px 5px;box-shadow:4px 9px 14px #0007;transition:opacity 1s,top 1s}
#env.open{opacity:0;top:70%;pointer-events:none}
#flap{position:absolute;top:0;left:0;right:0;height:128px;background:${noise},#b3895a;clip-path:polygon(0 0,100% 0,52% 98%,49% 100%)}
.tape{position:absolute;width:80px;height:26px;background:#d9c58bbb;transform:rotate(-38deg);top:-6px;left:-26px}
#seal{position:absolute;left:50%;top:86px;width:78px;margin-left:-39px}
#line{position:absolute;top:22px;left:0;right:0;border-top:3px dashed #fff4e0}
#sc{position:absolute;top:2px;left:-10px;width:66px;touch-action:none}
#hint{position:absolute;top:24%;width:100%;text-align:center;color:#fff4e0;font-size:24px;transform:rotate(-3deg)}
#letter{position:absolute;left:6%;right:6%;top:6%;bottom:6%;overflow:auto;background:${noise},repeating-linear-gradient(#f6efdc 0 37px,#9db4c855 37px 38px);color:#4a2b20;padding:18px 16px;font-size:20px;line-height:38px;text-align:center;box-shadow:5px 8px 16px #0008;transform:rotate(1deg);opacity:0;visibility:hidden;transition:1.5s .6s}
#letter.show{opacity:1;visibility:visible}
`;
document.head.appendChild(css);

const tree = (pos, w) => `<svg class="art" style="bottom:20px;${pos}" width="${w}" viewBox="0 0 100 140">
<path fill="#6b4226" d="M43 112l13-1 2 29-16-1z"/>
<path fill="#2f5d45" d="M12 118 33 82 47 80 70 84 90 117 55 123z"/>
<path fill="#3d7054" d="M20 88 40 52l22 1 19 34-32 7z"/>
<path fill="#4b8263" d="M29 57 51 8l22 47-23 8z"/>
<path fill="none" stroke="#e9dfc8" stroke-width="1.4" stroke-dasharray="4 4" d="M19 114q33 7 64-1M27 85q23 7 47-1M35 54q17 7 31-1"/>
<circle cx="42" cy="72" r="4.5" fill="#b8433a"/><circle cx="62" cy="102" r="4" fill="#d9a441"/><circle cx="33" cy="106" r="3.5" fill="#b8433a"/></svg>`;

const seal = `<svg id="seal" class="art" viewBox="0 0 100 100">
<path fill="#9e1b1b" d="M48 3q18-3 27 10 20 4 19 25 9 18-5 31 0 21-23 22-14 12-31 3-23 3-26-18Q-2 62 8 47 5 24 24 18q8-15 24-15"/>
<circle cx="50" cy="50" r="33" fill="#8a1414" stroke="#b83232" stroke-width="3"/>
<path fill="none" stroke="#e58a80" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" d="M31 63q-4-10 0-19l2-17 11 9q6-2 13 0l11-10 2 18q4 11-2 20-17 13-37-1M41 50v2M59 50v2M46 60q4 4 8 0M36 58l-14-1M37 63l-12 5M64 58l14-2M63 63l12 5"/></svg>`;

const scissors = `<svg id="sc" class="art" viewBox="0 0 70 44">
<path fill="#cfd3d6" stroke="#555" d="M28 24 68 8q1 6-8 10L30 27zM28 20l40 16q1-6-8-10L30 17z"/>
<g fill="none" stroke="#b8433a" stroke-width="5"><ellipse cx="14" cy="10" rx="10" ry="7" transform="rotate(20 14 10)"/><ellipse cx="14" cy="34" rx="10" ry="7" transform="rotate(-20 14 34)"/><path d="M23 14l8 7M23 30l8-7"/></g>
<circle cx="33" cy="22" r="2.5" fill="#555"/></svg>`;

document.head.insertAdjacentHTML('beforeend', `<style>
#page{transition:transform .3s ease-out}
#rope{z-index:6;transition:opacity .8s}
</style>`);
const page = document.createElement('div');
page.id = 'page';
page.innerHTML = tree('left:-18px', 135) + tree('left:74px', 88) + tree('right:-12px', 150) +
`<svg class="art" style="bottom:0;left:0;width:100%;height:55px" viewBox="0 0 100 20" preserveAspectRatio="none"><path fill="#f4efe4" d="M0 9q12-9 25-3t27 1q14-7 27 0t21-1V20H0z"/></svg>
<div id="hint">قصّي هنا يا توته</div>
<div id="env"><div id="flap"></div><div class="tape"></div>${seal}<div id="line"></div>${scissors}</div>
<div id="letter">
أول شي، كل عام وإنتِ بألف خير وصحة وسعادة 🎄<br>
إن شاء الله تنعاد هاي اللحظة وإحنا سوه،<br>
وتنعاد وإحنا أحلى زوج وزوجة 💍<br><br>
ما أعرف إذا بهاي اللحظة أنا موجود وياج لو لا،<br>
بس اللي أعرفه إني تركتلج هاي الرسالة 💌<br><br>
وأحب أكلج: إنتِ أجمل شخص دخل حياتي،<br>
كسرتي على كل اللي أعرفهم وبرزتي بگلبي 👑<br>
وهذا كله وأنا ما قاومت، تدرين ليش؟<br>
لأني أصلاً فرحان وأحبج ❤️<br><br>
أريدج إنتِ بس، ما أريد غيرج.<br>
غيرج بفلسين عندي، أما إنتِ فتسوين الدنيا وما بيها 🌍<br><br>
ما أدري، هذا قليل بحقج،<br>
والله تستاهلين أكثر وأكثر 🌹<br><br>
وانتظريني، مو تنامين 🌙🐱
</div>`;
for (let i = 0; i < 50; i++) {
  const s = document.createElement('span'), z = 3 + Math.random()*6;
  s.className = 'flake';
  s.style.cssText = `left:${Math.random()*100}vw;width:${z}px;height:${z}px;animation-duration:${7+Math.random()*9}s;animation-delay:${-Math.random()*14}s`;
  page.appendChild(s);
}
document.body.appendChild(page);

// ===== المقص والظرف =====
const $ = id => document.getElementById(id);
const sc = $('sc'), env = $('env');
let cut = false, done = false;
sc.onpointerdown = e => { cut = true; sc.setPointerCapture(e.pointerId); };
sc.onpointerup = sc.onpointercancel = () => cut = false;
sc.onpointermove = e => {
  if (!cut || done) return;
  const r = env.getBoundingClientRect();
  const k = Math.min(Math.max((e.clientX - r.left)/r.width, 0), 1);
  sc.style.left = (k*r.width - 30) + 'px';
  $('line').style.left = (k*100) + '%';
  if (k > 0.93) {
    done = true;
    env.classList.add('open');
    $('letter').classList.add('show');
    $('hint').remove();
  }
};

sc.setAttribute('tabindex', '0');
sc.setAttribute('role', 'button');
sc.setAttribute('aria-label', 'قص الظرف');
sc.onkeydown = e => {
  if (done || (e.key !== 'Enter' && e.key !== ' ')) return;
  e.preventDefault();
  done = true; env.classList.add('open'); $('letter').classList.add('show'); $('hint').remove();
};

// ===== الحبل المرن =====
const cv = document.createElement('canvas');
cv.id = 'rope';
document.body.appendChild(cv);
const g = cv.getContext('2d');
const w = innerWidth, h = innerHeight, N = 18, seg = h*0.28/N;
cv.width = w; cv.height = h;
const pts = Array.from({length:N+1}, (_, i) => ({x:w/2 + i, y:i*seg, px:w/2, py:i*seg}));
let finger = null, appear = 0, opened = false;
cv.onpointerdown = e => {
  const end = pts[N];
  if (Math.hypot(e.clientX - end.x, e.clientY - end.y) < 70) {
    finger = {x:e.clientX, y:e.clientY};
    cv.setPointerCapture(e.pointerId);
  }
};
let pulled = 0;
cv.onpointermove = e => {
  if (!finger || opened) return;
  finger = {x:e.clientX, y:e.clientY};
  const k = Math.min(Math.max((finger.y - h*0.28)/(h*0.52), 0), 1);
  if (k <= pulled) return;
  pulled = k;
  page.style.transform = `translateY(${-100*(1 - k)}%)`;
  if (k === 1) {
    opened = true;
    finger = null;
    page.style.transform = '';
    page.classList.add('down');
    cv.style.opacity = 0;
    setTimeout(() => cv.remove(), 900);
  }
};
cv.onpointerup = cv.onpointercancel = () => finger = null;

document.addEventListener('keydown', e => {
  if (opened || cv.style.display !== 'block' || e.key !== 'Enter') return;
  opened = true;
  page.style.transform = '';
  page.classList.add('down');
  cv.remove();
});

function swing() {
  appear = Math.min(appear + 0.012, 1);
  const top = -h*0.35*(1 - appear);
  for (const p of pts) {
    const vx = (p.x - p.px)*0.97, vy = (p.y - p.py)*0.97;
    p.px = p.x; p.py = p.y;
    p.x += vx; p.y += vy + 0.5;
  }
  for (let n = 0; n < 30; n++) {
    pts[0].x = w/2; pts[0].y = top;
    if (finger) { pts[N].x = finger.x; pts[N].y = finger.y; }
    for (let i = 0; i < N; i++) {
      const a = pts[i], b = pts[i+1];
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      const m = (len - seg)/len*0.5;
      a.x += dx*m; a.y += dy*m; b.x -= dx*m; b.y -= dy*m;
    }
  }
  g.clearRect(0, 0, w, h);
  g.lineCap = g.lineJoin = 'round';
  const path = () => { g.beginPath(); pts.forEach(p => g.lineTo(p.x, p.y)); g.stroke(); };
  g.setLineDash([]); g.strokeStyle = '#8a6a43'; g.lineWidth = 7; path();
  g.setLineDash([3, 8]); g.strokeStyle = '#d8bd8f'; g.lineWidth = 5; path();
  const e = pts[N];
  g.setLineDash([]); g.fillStyle = '#9e1b1b';
  g.beginPath(); g.arc(e.x, e.y + 10, 15, 0, 6.3); g.fill();
  g.fillStyle = '#fff4e0'; g.font = '20px serif'; g.textAlign = 'center';
  if (!finger && appear === 1) g.fillText('اسحبيني', e.x, e.y + 52);
  if (cv.isConnected) requestAnimationFrame(swing);
}

if (location.hash === '#letter') page.classList.add('down');
else {
  const wait = setInterval(() => {
    if (boom === null) return;
    const length = boomS ? boomS.buf.duration - boomS.offset : 6;
    if (ac.currentTime - boom > length + 0.5) {
      clearInterval(wait);
      cv.style.display = 'block';
      swing();
    }
  }, 300);
}
})();
