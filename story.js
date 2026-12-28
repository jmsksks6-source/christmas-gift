// لمسات القصة الورقية: ظرف، ورق، مشغل قديم، ومقاسات الشاشات
(() => {
document.head.insertAdjacentHTML('beforeend', `<style>
body #env{top:362px;perspective:700px;transition:opacity 1s 1.1s,top 1s 1.1s}
body #env.open{top:70%}
body #flap{transform-origin:top;transition:transform 1s ease-in-out;filter:drop-shadow(0 4px 3px #0005)}
body #env.open #flap{transform:rotateX(175deg)}
#env.open #seal,#env.open #line,#env.open #sc,#env.open .tape{opacity:0;transition:opacity .4s}
#env::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(32deg,#0000 49.6%,#6b422655 50%,#0000 50.6%) left/50% 100% no-repeat,linear-gradient(-32deg,#0000 49.6%,#6b422655 50%,#0000 50.6%) right/50% 100% no-repeat}
body #hint{top:322px}
body #letter{top:322px;bottom:30px;border-radius:2px 14px 3px 10px;border-inline-start:3px double #b8433a;transform:translateY(60px) rotate(2deg);transition:opacity 1.2s 1.3s,transform 1.2s 1.3s,visibility 0s 1.3s}
body #letter.show{transform:rotate(.8deg)}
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
@media (max-width:359px){body #turn{width:92px;height:92px}body #label{width:48px;height:48px}body #arm{height:48px}body #songs button{width:42px;height:42px}}
@media (max-height:680px){#ask svg[width="130"]{width:84px}#catbox{width:130px!important}body #q{min-height:60px}}
@media (orientation:landscape) and (max-height:500px){#turnme{display:flex}}
@media (prefers-reduced-motion:reduce){#santa,.flake,#tail,#card,.bulb,.arm{animation:none!important}#santa{left:20px}body #page{transition-duration:.3s}}
</style>`);
document.body.insertAdjacentHTML('beforeend', '<div id="turnme">دوّري الموبايل بالطول 🎄</div>');
})();
