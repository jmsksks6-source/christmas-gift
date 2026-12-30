(() => {
document.head.insertAdjacentHTML('beforeend', `<style>
#wish{position:fixed;inset:0;z-index:25;display:none;opacity:0;transition:opacity 2s;background:url(bg.jpg) center bottom/cover #06123a;color:#fff4e0;font-family:'Aref Ruqaa',serif;text-align:center}
#wish canvas{position:absolute;inset:0;width:100%;height:100%}
#wbox{position:absolute;left:0;right:0;bottom:6%;padding:0 18px;font-size:26px;line-height:1.8;text-shadow:0 2px 8px #000}
#wbox button{font:21px 'Aref Ruqaa',serif;background:#9e1b1b;color:#fff4e0;border:2px dashed #fff4e0;border-radius:20px 14px 22px 12px;padding:8px 24px;touch-action:none;user-select:none;-webkit-user-select:none}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<div id="wish"><canvas></canvas><div id="wbox"></div></div>');
const root = document.getElementById('wish'), cv = root.querySelector('canvas'), x = cv.getContext('2d');
const box = document.getElementById('wbox');
let W, H, state, since, hold = false, charge = 0, last = 0, played = false;
const flakes = Array.from({ length: 70 }, () => [Math.random(), Math.random(), Math.random() * 2 + 1]);
const size = () => {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
};
addEventListener('resize', size);

function say(html) { box.innerHTML = html; }
function go(s) { state = s; since = performance.now(); }

function star(px, py, R, detail, t) {
  const glow = x.createRadialGradient(px, py, 0, px, py, R * 3 + 10);
  glow.addColorStop(0, 'rgba(255,240,180,.9)');
  glow.addColorStop(1, 'rgba(255,220,130,0)');
  x.fillStyle = glow;
  x.beginPath(); x.arc(px, py, R * 3 + 10, 0, 6.3); x.fill();
  x.save(); x.translate(px, py); x.rotate(Math.sin(t) * .08);
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? R * .48 : R;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });
  x.beginPath(); pts.forEach(p => x.lineTo(...p)); x.closePath();
  x.fillStyle = '#ffd766'; x.fill();
  x.globalAlpha = detail;
  x.lineJoin = 'round'; x.strokeStyle = '#8a5a1f'; x.lineWidth = 2.5; x.stroke();
  x.strokeStyle = '#fff3c4'; x.lineWidth = 1.5;
  pts.forEach(p => { x.beginPath(); x.moveTo(0, 0); x.lineTo(p[0] * .8, p[1] * .8); x.stroke(); });
  x.fillStyle = '#5a3514';
  for (const side of [-1, 1]) { x.beginPath(); x.arc(side * R * .16, -R * .04, R * .045, 0, 6.3); x.fill(); }
  x.strokeStyle = '#5a3514'; x.beginPath(); x.arc(0, R * .06, R * .1, .2, 2.9); x.stroke();
  x.restore();
  x.strokeStyle = 'rgba(255,250,220,.8)'; x.lineWidth = 1;
  const ray = R * (1.7 + .5 * Math.sin(t * 3)) + 6;
  x.beginPath(); x.moveTo(px - ray, py); x.lineTo(px + ray, py); x.moveTo(px, py - ray); x.lineTo(px, py + ray); x.stroke();
}

function draw(now) {
  if (root.style.display !== 'block') return;
  const t = now / 1000, age = (now - since) / 1000, dt = Math.min((now - last) / 1000, .05);
  last = now;
  x.clearRect(0, 0, W, H);
  x.fillStyle = '#ffffffcc';
  for (const f of flakes) {
    f[1] = (f[1] + dt * f[2] * .025) % 1;
    x.beginPath(); x.arc(f[0] * W + Math.sin(t + f[2] * 9) * 8, f[1] * H, f[2], 0, 6.3); x.fill();
  }
  let p = 1;
  if (state === 'come') {
    p = Math.min(age / 8, 1);
    if (p === 1) {
      go('wait');
      say('توته… هاي النجمة جتّي إلج<br>غمضي عيونج وتمنّي أمنية ✨<br><button id="hold">ظلي ضاغطة وإنتِ تتمنين</button>');
      const b = document.getElementById('hold');
      b.onpointerdown = e => { hold = true; b.setPointerCapture(e.pointerId); };
      b.onpointerup = b.onpointercancel = () => hold = false;
      b.oncontextmenu = e => e.preventDefault();
    }
  } else if (state === 'go') p = Math.max(1 - age / 6, 0);
  else if (state === 'far') p = 0;
  const k = p * p * (3 - 2 * p);
  const px = W * (.8 - .3 * k), py = H * (.1 + .24 * k);
  const R = 2 + (Math.min(W * .24, 100) - 2) * k * k;
  star(px, py, R, Math.min(Math.max((k - .4) * 2, 0), 1), t);
  if (state === 'wait') {
    charge = Math.max(0, Math.min(1, charge + (hold ? dt / 3 : -dt)));
    x.strokeStyle = '#fff4e0'; x.lineWidth = 4; x.lineCap = 'round';
    if (charge > 0) { x.beginPath(); x.arc(px, py, R * 1.35, -1.57, -1.57 + charge * 6.283); x.stroke(); }
    if (charge === 1) {
      hold = false; go('go');
      say('أمنيتج صارت ويا النجمة 🤍');
      navigator.vibrate?.(80);
    }
  }
  if (state === 'go' && p === 0) {
    go('far');
    say('شوفيها… بعدها تلمع من بعيد<br>مثل حبي إلج، وين ما تروحين يبقى ❤️<br><button id="wback">رجوع</button>');
    document.getElementById('wback').onclick = () => { root.style.display = 'none'; root.style.opacity = 0; };
  }
  requestAnimationFrame(draw);
}

function start() {
  played = true; charge = 0; hold = false;
  root.style.display = 'block'; size(); say('');
  last = performance.now(); go('come');
  setTimeout(() => root.style.opacity = 1, 50);
  requestAnimationFrame(draw);
}

setInterval(() => {
  if (played) return;
  const all = [...Array(10).keys()].every(i => localStorage.getItem('door' + i));
  const doors = document.getElementById('doors'), qa = document.getElementById('qa');
  if (all && doors?.style.display === "block" && qa.style.display !== "block") window.treeGate?.(start);
}, 1000);
if (location.hash === '#wish') start();
})();
