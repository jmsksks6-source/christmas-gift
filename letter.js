(() => {
const css = document.createElement('style');
css.textContent = `
#page{position:fixed;inset:0;z-index:5;overflow:hidden;transform:translateY(-105%);transition:transform 2s cubic-bezier(.3,1.1,.4,1);background:linear-gradient(#0d2447,#3d6b99 70%,#e8f2ff)}
#page.down{transform:none}
.flake{position:absolute;top:-20px;color:#fff;animation:drop linear infinite;pointer-events:none}
@keyframes drop{to{transform:translate(30px,110vh)}}
.tree{position:absolute;bottom:0}
#env{position:absolute;left:50%;top:38%;width:min(86vw,340px);height:220px;transform:translateX(-50%);background:#f6e7c8;border-radius:8px;box-shadow:0 12px 30px #0007;transition:opacity 1s,top 1s}
#env.open{opacity:0;top:70%;pointer-events:none}
#flap{position:absolute;top:0;left:0;right:0;height:125px;background:#ead3a4;clip-path:polygon(0 0,100% 0,50% 100%)}
#seal{position:absolute;left:50%;top:88px;width:70px;height:70px;margin-left:-35px}
#line{position:absolute;top:18px;left:0;right:0;border-top:3px dashed #b3261e}
#sc{position:absolute;top:-3px;left:-8px;font-size:40px;touch-action:none;user-select:none;filter:drop-shadow(0 0 6px #fff)}
#hint{position:absolute;top:30%;width:100%;text-align:center;color:#fff;font:18px sans-serif}
#letter{position:absolute;left:5%;right:5%;top:5%;bottom:5%;overflow:auto;background:#fffaf0;color:#4a1f1f;border:3px double #b3261e;border-radius:12px;padding:16px;font:19px/2 sans-serif;text-align:center;opacity:0;visibility:hidden;transition:1.5s .6s}
#letter.show{opacity:1;visibility:visible}
`;
document.head.appendChild(css);

const tree = (pos, w) => `<svg class="tree" style="${pos}" width="${w}" viewBox="0 0 100 140">
<path fill="#14532d" d="M50 5 75 45H62L86 82H70L96 122H4L30 82H14L38 45H25Z"/>
<path fill="#fff" d="M50 5 62 25 50 20 38 25Z"/><rect x="43" y="122" width="14" height="18" fill="#5b3a1e"/>
<circle cx="40" cy="60" r="4" fill="#e63946"/><circle cx="62" cy="90" r="4" fill="#ffd166"/><circle cx="35" cy="105" r="4" fill="#6ee7ff"/></svg>`;

const cat = `<svg id="seal" viewBox="0 0 100 100">
<circle cx="50" cy="50" r="47" fill="#a4161a" stroke="#7a0f12" stroke-width="6" stroke-dasharray="14 5"/>
<path fill="#ffd9d9" d="M26 52 27 24 41 35Q50 32 59 35L73 24 74 52Q74 76 50 76T26 52"/>
<circle cx="40" cy="52" r="4" fill="#4a0d0f"/><circle cx="60" cy="52" r="4" fill="#4a0d0f"/>
<path d="M46 62Q50 66 54 62M18 58l16 3M82 58l-16 3" stroke="#4a0d0f" stroke-width="2" fill="none"/></svg>`;

const page = document.createElement('div');
page.id = 'page';
page.innerHTML = tree('left:-15px', 130) + tree('left:80px', 85) + tree('right:-10px', 140) +
`<div id="hint">اسحبي المقص ✂️</div>
<div id="env"><div id="flap"></div>${cat}<div id="line"></div><div id="sc">✂️</div></div>
<div id="letter">
🎄✨<br>
أول شي، كل عام وإنتِ بألف خير وصحة وسعادة.<br>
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
for (let i = 0; i < 60; i++) {
  const s = document.createElement('span');
  s.className = 'flake';
  s.textContent = '❄';
  s.style.cssText = `left:${Math.random()*100}vw;font-size:${6+Math.random()*12}px;animation-duration:${6+Math.random()*8}s;animation-delay:${-Math.random()*12}s`;
  page.appendChild(s);
}
document.body.appendChild(page);

const $ = id => document.getElementById(id);
const sc = $('sc'), env = $('env');
let drag = false, done = false;
sc.onpointerdown = e => { drag = true; sc.setPointerCapture(e.pointerId); };
sc.onpointerup = sc.onpointercancel = () => drag = false;
sc.onpointermove = e => {
  if (!drag || done) return;
  const r = env.getBoundingClientRect();
  const k = Math.min(Math.max((e.clientX - r.left)/r.width, 0), 1);
  sc.style.left = (k*r.width - 20) + 'px';
  $('line').style.left = (k*100) + '%';
  if (k > 0.93) {
    done = true;
    env.classList.add('open');
    $('letter').classList.add('show');
    $('hint').remove();
  }
};

if (location.hash === '#letter') page.classList.add('down');
const wait = setInterval(() => {
  if (boom !== null && ac.currentTime - boom > 7) {
    page.classList.add('down');
    clearInterval(wait);
  }
}, 300);
})();
