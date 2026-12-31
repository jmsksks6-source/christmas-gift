(() => {
const test = location.search.includes('test');
const target = new Date('2027-01-01T00:00:00+03:00').getTime();
document.head.insertAdjacentHTML('beforeend', `<link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@400;700&display=swap" rel="stylesheet"><style>
#gate{position:fixed;inset:0;z-index:100000;overflow:auto;text-align:center;color:#4a2b20;font-family:'Aref Ruqaa',serif;background:radial-gradient(#ffffff2e 2px,#0000 3px) 0 0/42px 46px,#21463a;transition:opacity 1s}
#gCard{position:relative;width:min(88vw,360px);margin:6vh auto 20px;padding:18px 10px 20px;background:#f6ecd4;border-radius:14px 24px 12px 20px;outline:2px dashed #b8433a;outline-offset:-9px;box-shadow:6px 10px 18px #0007;transform:rotate(-1deg)}
#gCard h1{font-size:27px;line-height:1.6;margin:30px 6px 4px}
#gCard>img{position:absolute;pointer-events:none;filter:drop-shadow(2px 4px 3px #0005)}
#balls{display:flex;direction:ltr;justify-content:center;gap:12px;margin:8px 0 16px}
.ball{transform-origin:top;animation:gswing 2.6s ease-in-out infinite alternate}
.ball:nth-child(2){animation-delay:-1.3s}
@keyframes gswing{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.ball:before{content:'';display:block;width:2px;height:26px;margin:auto;background:#8a6a43}
.ball b{display:flex;align-items:center;justify-content:center;width:76px;height:76px;border-radius:50%;font-size:32px;color:#fff4e0;background:radial-gradient(circle at 32% 28%,#e8736a,#a11d22 55%,#6b0f16);box-shadow:3px 6px 8px #0005}
.ball:nth-child(2) b{background:radial-gradient(circle at 32% 28%,#7fb58a,#2f6b47 55%,#173d29)}
.ball:nth-child(3) b{background:radial-gradient(circle at 32% 28%,#f4d27a,#b9862b 55%,#77531a)}
.ball small{display:block;font-size:15px}
#gRow{display:flex;direction:ltr;justify-content:center;gap:8px}
#gRow label{font-size:16px}
#gRow input{display:block;width:74px;font:22px 'Aref Ruqaa',serif;text-align:center;padding:5px;background:#fffdf6;border:2px solid #7a4a2a;border-radius:10px 6px 12px 7px}
#gGo{margin-top:14px;font:21px 'Aref Ruqaa',serif;background:#9e1b1b;color:#fff4e0;border:2px dashed #fff4e0;border-radius:20px 14px 22px 12px;padding:5px 30px}
#gGo:disabled{opacity:.45}
#gMsg{min-height:30px;margin:8px 0 0;font-size:19px;color:#9e1b1b}
</style>`);

const sticker = (name, css) => `<img src="art/${name}.webp" alt="" style="${css}">`;
const field = (id, label, max) => `<label>${label}<input id="${id}" inputmode="numeric" maxlength="${max}" autocomplete="off"></label>`;
const ball = (id, label) => `<div class="ball"><b id="${id}">00</b><small>${label}</small></div>`;
document.body.insertAdjacentHTML('afterbegin', `<div id="gate"><div id="gCard">
${sticker('santa', 'width:84px;top:-26px;right:-12px;transform:rotate(9deg)')}
${sticker('cat', 'width:82px;top:-22px;left:-12px;transform:rotate(-9deg)')}
<h1>توته…<br>هديتج بعدها ملفوفة 🎁</h1>
<div id="balls">${ball('gH', 'ساعة')}${ball('gM', 'دقيقة')}${ball('gS', 'ثانية')}</div>
<p style="margin:0 0 8px;font-size:20px">كلمة السر: تاريخ تعارفنه</p>
<div id="gRow">${field('gY', 'السنة', 4)}${field('gMo', 'الشهر', 2)}${field('gD', 'اليوم', 2)}</div>
<button id="gGo">افتحي الهدية</button><p id="gMsg"></p>
<div style="display:flex;justify-content:space-around;align-items:flex-end">
${sticker('tree', 'position:static;height:76px')}${sticker('gifts', 'position:static;height:60px')}${sticker('snowman', 'position:static;height:76px')}</div>
</div></div>`);
document.querySelectorAll('#gCard>div:last-child img').forEach(i => i.style.position = 'static');

const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
const open = () => test || Date.now() >= target;
function tick() {
  const left = Math.max(0, Math.floor((target - Date.now()) / 1000));
  $('gH').textContent = pad(Math.floor(left / 3600));
  $('gM').textContent = pad(Math.floor(left / 60) % 60);
  $('gS').textContent = pad(left % 60);
  $('gGo').disabled = !open();
  if (open() && !$('gMsg').textContent) $('gMsg').textContent = 'حان الوقت ✨';
}
tick();
const timer = setInterval(tick, 500);
const digits = v => Number(v.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).trim());
$('gGo').onclick = () => {
  if (!open()) return;
  if (digits($('gY').value) === 2026 && digits($('gMo').value) === 12 && digits($('gD').value) === 15) {
    clearInterval(timer);
    navigator.vibrate?.(80);
    $('gate').style.opacity = 0;
    setTimeout(() => $('gate').remove(), 1000);
  } else $('gMsg').textContent = 'مو هذا التاريخ… تذكري زين 🥺';
};
})();
