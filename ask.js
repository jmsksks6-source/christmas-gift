(() => {
if (location.hash === '#letter') return;
document.head.insertAdjacentHTML('beforeend', `<style>
#ask{position:fixed;inset:0;z-index:10;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:radial-gradient(#ffffff26 2px,transparent 3px) 0 0/46px 46px,#7d2b2b;font-family:'Aref Ruqaa',serif;text-align:center;transition:opacity .8s}
#card{width:min(84vw,340px);background:#f6efdc;color:#4a2b20;border-radius:14px 22px 12px 20px;outline:2px dashed #b8433a;outline-offset:-10px;padding:22px 14px;box-shadow:5px 9px 16px #0007;transform:rotate(-1.5deg)}
#q{font-size:28px;line-height:1.7;min-height:96px;display:flex;align-items:center;justify-content:center}
#btns{display:flex;direction:ltr;justify-content:center;align-items:center;gap:48px;min-height:130px}
#btns button{font:700 1em 'Aref Ruqaa',serif;color:#fff;border:3px solid #3b2a22;border-radius:22px 14px 24px 12px;padding:.25em 1.1em;box-shadow:3px 4px 0 #3b2a22;transition:transform .15s;touch-action:manipulation}
#yes{background:#3f7d4e;font-size:24px}
#no{background:#c0352b;font-size:24px}
.art2{overflow:visible;stroke:#3b2a22;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;}
</style>`);


const ask = document.createElement('div');
ask.id = 'ask';
ask.innerHTML = `<img src="art/candy.webp?v=41" alt="" style="position:absolute;top:8px;left:12px;width:62px;transform:rotate(-14deg)"><img src="art/ginger.webp?v=41" alt="" style="position:absolute;top:8px;right:12px;width:68px;transform:rotate(12deg)">
<img src="art/holly.webp?v=41" alt="" style="width:min(140px,18vh);filter:drop-shadow(3px 5px 4px #0006)">
<div id="card"><div id="q">توته، تحبيني؟ 🥺</div>
<div id="btns"><button id="yes">yes</button><button id="no">no</button></div></div>
<div id="catbox" style="position:relative;width:150px">
<svg id="catfx" style="position:absolute;inset:0" viewBox="0 0 100 100"></svg>
</div>`;
document.body.appendChild(ask);

const msgs = [
  'متأكدة؟ فكري مرة ثانية 🥺',
  'أعرف إيدج زلگت، مو؟ 😅',
  'أعرفج اخترتي الغلط من الحماس 🙈',
  'يمعودة، گلبي ما يتحمل 💔',
  'خلص، no استسلم وراح 😌 بقى بس yes ❤️'
];
let count = 0;
const $ = id => document.getElementById(id);
const fx = $('catfx');
const tear = (x) => `<path fill="#6ee7ff" d="M${x} 40q7 10 0 18q-7-8 0-18"/>`;
const heart = (x, y) => `<path fill="#ff6b81" d="M${x} ${y}q-10-14 0-16t10 8q0-10 10-8t0 16q-10 10-20 0"/>`;
$('no').onclick = () => {
  if (count >= msgs.length) return;
  $('q').textContent = msgs[count];
  count++;
  $('yes').style.transform = `scale(${1 + count*0.2})`;
  $('no').style.transform = `scale(${1 - count*0.13})`;
  window.catFace?.(count);
  if (count === msgs.length) $('no').remove();
};
$('yes').onclick = () => {
  $('yes').onclick = $('no') && ($('no').onclick = null);
  $('q').textContent = 'كنت أعرف 🥰';
  window.catFace?.('love');
  $('cover')?.click();
  ask.style.pointerEvents = 'none';
  ask.style.transition = 'opacity .45s .35s';
  ask.style.opacity = 0;
  setTimeout(() => ask.remove(), 850);
};
})();
