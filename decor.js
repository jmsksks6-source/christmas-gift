(() => {
const page = document.getElementById('page');
page.insertAdjacentHTML('beforeend', `<style>
#env,#letter,#hint{z-index:2}
.d{position:absolute;pointer-events:none;overflow:visible;filter:url(#wob) drop-shadow(3px 4px 1px #0005);stroke:#3b2a22;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
#santa{top:7%;width:190px;animation:fly 14s linear infinite}
@keyframes fly{from{left:-200px;transform:translateY(20px)}50%{transform:translateY(-12px) rotate(-4deg)}to{left:110%;transform:translateY(20px)}}
.arm{animation:wave 1.4s ease-in-out infinite alternate;transform-origin:68px 75px}
@keyframes wave{to{transform:rotate(-22deg)}}
.bulb{animation:blink 1.6s infinite alternate}
@keyframes blink{to{opacity:.35}}
</style>
<svg width="0" height="0"><filter id="wob"><feTurbulence baseFrequency=".04" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></svg>`);

const add = s => page.insertAdjacentHTML('beforeend', s);

// حبل الأضوية
let lights = '';
['#c9453a','#e0ac3c','#5b93a8','#6f9a55','#c9453a','#e0ac3c','#5b93a8','#6f9a55'].forEach((c, i) => {
  const x = 15 + i*47, y = 14 + Math.sin(((x % 120)/120)*Math.PI)*22;
  lights += `<path class="bulb" style="animation-delay:${i*0.3}s" fill="${c}" d="M${x} ${y}q11 12 0 22q-11-9 0-22"/>`;
});
add(`<svg class="d" style="top:0;left:0;width:100%" viewBox="0 0 360 70"><path fill="none" stroke="#1f3b2c" stroke-width="3" d="M0 10Q60 62 120 12T240 12T360 10"/>${lights}</svg>`);

// القمر
add(`<svg class="d" style="top:11%;right:20px;width:56px" viewBox="0 0 60 60"><path fill="#f1dfa6" d="M38 4C10 6 0 40 22 54q18 8 33-7C25 50 16 20 38 4"/></svg>`);

// بابا نويل والغزال
add(`<svg id="santa" class="d" viewBox="0 0 200 80">
<path fill="none" stroke="#e9dfc8" d="M78 48Q110 62 142 42"/>
<path fill="#8a2f2a" d="M10 45q4 24 30 22h30q14-2 14-18-10 10-22 6L28 42z"/>
<path fill="none" d="M14 76h64q12 0 10-10M30 67v9M62 67v9"/>
<ellipse fill="#b8433a" cx="48" cy="38" rx="15" ry="17"/>
<circle fill="#e8b996" cx="52" cy="19" r="9"/>
<path fill="#f4efe4" d="M43 22q2 20 12 18t8-19q-10 7-20 1"/>
<path fill="#b8433a" d="M42 14Q48-6 66 8l-4 7q-8-7-20-1"/><circle fill="#f4efe4" cx="68" cy="10" r="4"/>
<path fill="#c49a6c" d="M20 40q-12-20 6-24t14 20z"/>
<path fill="#9b6b43" d="M140 40q18-8 34 0l4-16 14 2 4 9-12 4-5 17-7 5 6 16h-5l-10-15h-13l-12 15h-5l8-18z"/>
<path fill="none" d="M180 22q-10-14-2-19m-2 9-9-4m18 11q0-14 12-17m-9 9 11 1"/>
<circle fill="#d63a2f" cx="196" cy="33" r="3.5"/><circle fill="#3b2a22" cx="185" cy="29" r="1.5"/></svg>`);

// رجل الثلج
add(`<svg class="d" style="bottom:28px;left:38%;width:86px" viewBox="0 0 100 130">
<circle fill="#f4efe4" cx="50" cy="96" r="30"/><circle fill="#f4efe4" cx="50" cy="55" r="21"/>
<path fill="#2f3a4a" d="M32 37h36l-5-6 1-24-27 2v22z"/>
<path fill="#b8433a" d="M31 68q20 10 39-1l1 9q-8 4-15 4l4 22-12 1-2-23q-9-1-16-4z"/>
<path fill="none" d="M31 82 8 68m8 5-9 3"/>
<path class="arm" fill="none" d="M70 78 94 56m-8 7 10 1"/>
<circle fill="#3b2a22" cx="43" cy="49" r="2.5"/><circle fill="#3b2a22" cx="58" cy="49" r="2.5"/>
<path fill="#dd7b2a" d="M50 54l22 6-21 2z"/>
<circle fill="#3b2a22" cx="50" cy="94" r="3"/><circle fill="#3b2a22" cx="51" cy="108" r="3"/></svg>`);

// غزال واكف
add(`<svg class="d" style="bottom:30px;right:22%;width:80px" viewBox="0 0 100 110">
<path fill="#a8754a" d="M14 62q22-10 42 0l6-30q14-14 27-2l7 14q-4 10-20 6l-6 24-6 6 3 27h-7l-9-25H33l-9 25h-7l5-30q-8-6-8-15"/>
<path fill="none" d="M68 26Q52 14 58 2m1 13L47 9m35 15q2-16 16-20m-11 11 13 2"/>
<circle class="bulb" fill="#e0362c" cx="96" cy="43" r="5"/><circle fill="#3b2a22" cx="79" cy="36" r="2.5"/>
<g fill="#f4efe4" stroke="none"><circle cx="28" cy="68" r="3"/><circle cx="40" cy="65" r="2.5"/><circle cx="34" cy="76" r="2"/></g></svg>`);

// هدايا
const box = (pos, w, a, b) => `<svg class="d" style="${pos}" width="${w}" viewBox="0 0 60 60">
<path fill="${a}" d="M6 24l48-2-2 34-44 1z"/><path fill="${a}" d="M3 15h54l-1 11-52 1z"/>
<path fill="${b}" d="M25 15h10l1 42h-10zM30 15Q10 14 16 4t14 11Q38 0 45 6t-15 9"/></svg>`;
add(box('bottom:14px;left:22px', 52, '#5b93a8', '#f1dfa6'));
add(box('bottom:10px;left:66px', 38, '#b8433a', '#e9dfc8'));
add(box('bottom:14px;right:18px', 56, '#6f9a55', '#c9453a'));
})();
