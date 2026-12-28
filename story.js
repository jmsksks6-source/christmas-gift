// لمسات القصة الورقية: ظرف، ورق، مشغل قديم، ومقاسات الشاشات
(() => {
document.head.insertAdjacentHTML('beforeend', `<style>
body #env{top:calc(var(--top) + 36px);perspective:700px;transition:opacity 1s 1.1s,top 1s 1.1s}
body #env.open{top:70%}
body #flap{transform-origin:top;transition:transform 1s ease-in-out;filter:drop-shadow(0 4px 3px #0005)}
body #env.open #flap{transform:rotateX(175deg)}
#env.open #seal,#env.open #line,#env.open #sc,#env.open .tape{opacity:0;transition:opacity .4s}
#env::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(32deg,#0000 49.6%,#6b422655 50%,#0000 50.6%) left/50% 100% no-repeat,linear-gradient(-32deg,#0000 49.6%,#6b422655 50%,#0000 50.6%) right/50% 100% no-repeat}
body #hint{top:var(--top)}
body #letter{top:var(--top);bottom:max(14px,env(safe-area-inset-bottom));left:max(14px,calc(50% - 230px));right:max(14px,calc(50% - 230px));padding:0 18px 56px;font:21px/38px 'Amiri',serif;direction:rtl;overscroll-behavior:contain;border-radius:2px 14px 3px 10px;border-inline-start:3px double #b8433a;transform:translateY(40px);transition:opacity .8s .9s,transform .8s .9s,visibility 0s .9s}
body #letter.show{transform:none}
.flake{z-index:1}
#fade,#more{position:absolute;z-index:3;pointer-events:none;opacity:0;transition:opacity .4s;left:max(19px,calc(50% - 225px));right:max(19px,calc(50% - 225px));bottom:max(17px,env(safe-area-inset-bottom))}
#fade{height:84px;background:linear-gradient(#f6efdc00,#f6efdc 85%)}
#more{width:max-content;max-width:88%;margin:0 auto 6px;padding:6px 16px;background:#9e1b1b;color:#fff4e0;font:18px 'Aref Ruqaa',serif;border-radius:18px 12px 20px 10px;box-shadow:2px 4px 8px #0006;animation:nudge 1.1s ease-in-out infinite alternate}
@keyframes nudge{to{transform:translateY(-6px)}}
#fade.on,#more.on{opacity:1}
body #deck{width:max-content;margin:auto;padding:5px 7px;background:repeating-linear-gradient(93deg,#7a4a2a 0 7px,#6b3f23 7px 12px);border-radius:14px 18px 12px 16px;box-shadow:inset 0 0 0 2px #d8bd8f66,4px 7px 12px #0007}
body #tv{border-color:#3b2416}
body #disc{box-shadow:0 0 0 4px #b9a27a,3px 6px 10px #0009}
#label{position:relative}
#label::after{content:'';position:absolute;left:50%;top:50%;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:#e9dfc8}
#arm::before{content:'';position:absolute;top:-6px;left:-5px;width:16px;height:16px;border-radius:50%;background:#b9a27a}
#arm::after{content:'';position:absolute;bottom:-8px;left:-3px;width:12px;height:16px;border-radius:3px;background:#3b2416}
body #note{margin:4px 14px 0;height:20px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;direction:rtl}
#card{animation:hang 1.6s ease-out}
@keyframes hang{0%{transform:translateY(-40px) rotate(-7deg);opacity:0}55%{transform:rotate(1.5deg);opacity:1}100%{transform:rotate(-1.5deg)}}
#turnme{display:none;position:fixed;inset:0;z-index:30;background:#33506b;color:#fff4e0;font:26px 'Aref Ruqaa',serif;align-items:center;justify-content:center}
body #deck{gap:4px;padding:5px 2px}
@media (max-width:359px){body #turn{width:92px;height:92px}body #label{width:48px;height:48px}body #arm{height:48px}body #songs button{width:42px;height:42px}}
@media (max-height:680px){#ask svg[width="130"]{width:84px}#catbox{width:130px!important}body #q{min-height:60px}}
@media (orientation:landscape) and (max-height:500px){#turnme{display:flex}}
@media (prefers-reduced-motion:reduce){#santa,.flake,#tail,#more,#card,.bulb,.arm{animation:none!important}#santa{left:20px}body #page{transition-duration:.3s}}
</style>`);
const page = document.getElementById('page');
const letter = document.getElementById('letter');
const player = document.getElementById('player');
page.insertAdjacentHTML('beforeend', '<div id="fade"></div><div id="more">كمّلي القراءة، بعد أكو كلام إلك ↓</div>');
const fade = document.getElementById('fade'), more = document.getElementById('more');
let scrolled = false;
function update() {
  const open = letter.classList.contains('show');
  const rest = letter.scrollHeight - letter.clientHeight - letter.scrollTop > 60;
  fade.classList.toggle('on', open && rest);
  more.classList.toggle('on', open && rest && !scrolled);
}
letter.tabIndex = 0;
letter.setAttribute('aria-label', 'الرسالة');
letter.addEventListener('scroll', () => { if (letter.scrollTop > 20) scrolled = true; update(); }, { passive: true });
new MutationObserver(() => setTimeout(update, 1800)).observe(letter, { attributes: true, attributeFilter: ['class'] });
const place = () => { page.style.setProperty('--top', player.offsetTop + player.offsetHeight + 8 + 'px'); update(); };
new ResizeObserver(place).observe(player);
addEventListener('resize', place);
document.fonts?.ready.then(place);
place();
document.body.insertAdjacentHTML('beforeend', '<div id="turnme">دوّري الموبايل بالطول 🎄</div>');
})();
