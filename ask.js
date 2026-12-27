(() => {
if (location.hash === '#letter') return;
document.head.insertAdjacentHTML('beforeend', `<style>
#ask{position:fixed;inset:0;z-index:10;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:radial-gradient(#ffffff26 2px,transparent 3px) 0 0/46px 46px,#7d2b2b;font-family:'Aref Ruqaa',serif;text-align:center;transition:opacity .8s}
#card{width:min(84vw,340px);background:#f6efdc;color:#4a2b20;border-radius:14px 22px 12px 20px;outline:2px dashed #b8433a;outline-offset:-10px;padding:22px 14px;box-shadow:5px 9px 16px #0007;transform:rotate(-1.5deg)}
#q{font-size:28px;line-height:1.7;min-height:96px;display:flex;align-items:center;justify-content:center}
#btns{display:flex;direction:ltr;justify-content:center;align-items:center;gap:18px;min-height:130px}
#btns button{font:700 1em 'Aref Ruqaa',serif;color:#fff;border:3px solid #3b2a22;border-radius:22px 14px 24px 12px;padding:.25em 1.1em;box-shadow:3px 4px 0 #3b2a22;transition:font-size .3s}
#yes{background:#3f7d4e;font-size:24px}
#no{background:#c0352b;font-size:24px}
.art2{overflow:visible;stroke:#3b2a22;stroke-width:2;stroke-linejoin:round;stroke-linecap:round;filter:url(#wob2) drop-shadow(3px 4px 1px #0005)}
</style>`);

let leaves = '';
for (let i = 0; i < 18; i++) {
  const a = i*20;
  leaves += `<path fill="${i % 2 ? '#3d7054' : '#56905f'}" transform="rotate(${a} 60 60)" d="M60 6q20 8 8 30-18-8-8-30"/>`;
}
const sock = (pos, col) => `<svg class="art2" style="position:absolute;top:0;${pos};width:64px" viewBox="0 0 60 90">
<path fill="none" d="M30 0v14"/><path fill="${col}" d="M18 24h26l-1 36q2 24-22 26Q2 84 8 72l11-10z"/>
<path fill="#f4efe4" d="M14 13h34l-1 14-32 1z"/></svg>`;

const ask = document.createElement('div');
ask.id = 'ask';
ask.innerHTML = `<svg width="0" height="0"><filter id="wob2"><feTurbulence baseFrequency=".04" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></svg>
${sock('left:16px', '#3d7054')}${sock('right:16px', '#c9853a')}
<svg class="art2" width="130" viewBox="0 0 120 120">${leaves}
<g fill="#d63a2f"><circle cx="30" cy="34" r="5"/><circle cx="92" cy="40" r="5"/><circle cx="34" cy="92" r="5"/></g>
<path fill="#e0ac3c" d="M60 100 38 90l3 22zM60 100l22-10-3 22z"/><circle fill="#e0ac3c" cx="60" cy="100" r="6"/></svg>
<div id="card"><div id="q">توته، تحبيني؟ 🥺</div>
<div id="btns"><button id="yes">yes</button><button id="no">no</button></div></div>
<svg class="art2" width="100" viewBox="0 0 100 80">
<path fill="#e9c9a0" d="M20 45 18 10l22 17q10-3 20 0l22-17-2 35q4 30-30 30T20 45"/>
<path fill="#c0352b" d="M28 20Q48-8 72 16l8-4-3 14q-22-10-49-6"/><circle fill="#f4efe4" cx="82" cy="11" r="5"/>
<circle fill="#3b2a22" cx="37" cy="45" r="3"/><circle fill="#3b2a22" cx="63" cy="45" r="3"/>
<path fill="none" d="M44 56q6 6 6 0 0 6 6 0M28 55 6 52m22 9L8 66m64-11 22-3m-22 9 20 5"/></svg>`;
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
$('no').onclick = () => {
  $('q').textContent = msgs[count];
  count++;
  $('yes').style.fontSize = (24 + count*7) + 'px';
  $('no').style.fontSize = (24 - count*3.5) + 'px';
  if (count === msgs.length) $('no').remove();
};
$('yes').onclick = () => {
  $('yes').onclick = null;
  $('q').textContent = 'كنت أعرف 🥰';
  $('cover').click();
  ask.style.opacity = 0;
  setTimeout(() => ask.remove(), 900);
};
})();
