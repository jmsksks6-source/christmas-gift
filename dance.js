(() => {
if (location.hash === '#letter') return;
document.head.insertAdjacentHTML('beforeend', `<style>
#dance{position:fixed;inset:0;z-index:12;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2vh;background:radial-gradient(#31584a,#132a22 80%);color:#f6efdc;font-family:'Aref Ruqaa',serif;text-align:center;transition:opacity .6s;touch-action:manipulation}
#dance svg{overflow:visible;fill:none;stroke:#f6efdc;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
#ask1{font-size:30px;line-height:1.8;padding:0 20px;min-height:110px;display:flex;align-items:center}
#hand{width:min(88vw,340px);border:0;background:none;padding:0;cursor:pointer;animation:offer 2s ease-in-out infinite alternate}
@keyframes offer{to{transform:translateY(-10px)}}
#hers{opacity:0;transform:translate(-70px,-90px);transition:.9s}
.join #hers{opacity:1;transform:none}
#couple{display:none;width:min(92vw,52vh)}
#pair{transform-origin:150px 260px;animation:waltz 6s ease-in-out infinite}
@keyframes waltz{0%,100%{transform:translateX(-22px) rotate(-4deg)}25%{transform:translateY(-10px) scaleX(1)}45%{transform:translateX(22px) rotate(4deg)}55%{transform:translateX(22px) scaleX(-1)}80%{transform:translateY(-10px) scaleX(-1) rotate(3deg)}95%{transform:translateX(-22px) scaleX(1)}}
#skirt{transform-origin:178px 150px;animation:swirl 1.5s ease-in-out infinite alternate}
@keyframes swirl{from{transform:skewX(-9deg)}to{transform:skewX(9deg) scaleX(1.08)}}
#go{display:none;font:22px 'Aref Ruqaa',serif;color:#4a2b20;background:#f6efdc;border:0;border-radius:18px 12px 22px 10px;padding:6px 26px;box-shadow:3px 4px 0 #9e1b1b}
.note{position:absolute;bottom:25%;font-size:24px;pointer-events:none}
.fl{position:absolute;top:-10px;width:5px;height:5px;border-radius:50%;background:#fff9;animation:drop 9s linear infinite;pointer-events:none}
</style>`);

const hand = 'M300 118C255 112 235 104 205 100L150 92Q128 88 122 98Q126 108 146 110L170 114Q110 112 62 118Q44 122 48 133Q56 141 80 137L150 134Q92 140 66 150Q54 158 64 165Q76 170 100 164L162 152Q118 164 104 176Q100 188 116 188Q150 184 185 170Q212 184 236 176C258 170 275 174 300 180';
const d = document.createElement('div');
d.id = 'dance';
d.innerHTML = `<svg width="min(80vw,300px)" viewBox="0 0 300 70"><path d="M5 10Q80 55 150 22T295 12"/><g fill="#c9453a" stroke="none"><circle cx="48" cy="36" r="6"/><circle cx="112" cy="38" r="6"/><circle cx="196" cy="24" r="6"/><circle cx="252" cy="29" r="6"/></g><path fill="#6f9a55" d="M150 26q-20 8-22 30 20-6 22-30q20 8 22 30-20-6-22-30"/><circle fill="#f6efdc" cx="150" cy="38" r="5"/></svg>
<div id="ask1">توته، تقبلين ترقصين وياي؟<br>حطي إيدج على إيدي</div>
<button id="hand" aria-label="حطي إيدج على إيدي"><svg viewBox="30 40 280 170" width="100%">
<path d="${hand}"/><path opacity=".35" transform="translate(2 3)" d="${hand}"/>
<path fill="#b8332c" d="M262 108l40-4v88l-40-12z"/><path fill="#f6efdc" d="M252 108q14-8 18 2v70q-6 10-18 0z"/>
<g id="hers"><path fill="#e9c9a0" stroke="#7a4a2a" d="M30 62Q62 60 92 80L150 96Q176 108 164 118Q150 122 134 112L150 130Q152 142 138 138L104 116L122 138Q120 148 108 142L80 114Q60 96 30 98Z"/><path fill="#9e1b1b" d="M20 56l24 4-2 42-24 2z"/></g></svg></button>
<svg id="couple" viewBox="20 20 260 260"></svg>
<button id="go">كمّلي الهدية 🎁</button>`;
document.body.appendChild(d);

// العاشقين: خط مرسوم مرتين حتى يبين قلم
const ink = `<circle cx="118" cy="82" r="17"/><path fill="#b8332c" d="M101 74q6-34 40-22l10 24-14-9q-18-6-36 7z"/><circle fill="#f6efdc" cx="152" cy="78" r="5"/>
<path d="M110 100q-16 30-6 78l34-2q4-40-10-74M108 178l-16 48-18 34m0 0h-14M130 178l8 46 20 34m0 0h14M118 102l8 18 4-19"/>
<path d="M108 112Q80 118 68 92L92 64l70-6M130 118q18 28 46 22"/>
<circle cx="184" cy="94" r="15"/><path d="M172 84q14-20 30-4q16 20 8 40q14 12 6 30M172 84q-8 12-2 24"/>
<path d="M178 110q-10 14-4 40h18q8-22-2-40M190 116q26-24-28-58M176 118q-28-8-46-10"/>
<g id="skirt"><path fill="#b8332c" d="M174 150q-10 50-46 88q24-8 36 6q18-14 30 2q16-16 30-2q12-12 30-6q-44-36-52-88z"/><path d="M180 166l-18 60M188 166l12 62"/></g>
<path d="M170 244l-6 20h-10M196 244l8 18h10"/><path stroke="none" fill="#ff8fa3" opacity=".7" d="M110 88h9v4h-9zM180 100h9v4h-9z"/>`;
const couple = d.querySelector('#couple');
couple.innerHTML = `<path d="M40 268q110-14 230 2"/><g id="pair">${ink}<g opacity=".3" transform="translate(1.5 2)">${ink.replace(/id="skirt"/, '').replace(/fill="#[0-9a-f]+"/g, 'fill="none"')}</g></g>`;
for (let i = 0; i < 26; i++) d.insertAdjacentHTML('beforeend', `<span class="fl" style="left:${Math.random()*100}%;animation-delay:${-Math.random()*9}s"></span>`);

// ليلة هادئة (لحن تراثي قديم) بصوت صندوق موسيقى
let ac;
const F = { E: 329.6, G: 392, A: 440, B: 493.9, C: 523.3, D: 587.3 };
const song = 'G1.5 A.5 G1 E3 G1.5 A.5 G1 E3 D2 D1 B3 C2 C1 G3 A2 A1 C1.5 B.5 A1 G1.5 A.5 G1 E3';
function play() {
  ac = new (window.AudioContext || window.webkitAudioContext)();
  let t = ac.currentTime + .1;
  for (const note of song.split(' ')) {
    const len = parseFloat(note.slice(1)) * .5;
    for (const [mul, vol] of [[1, .18], [2, .06], [.5, .05]]) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = F[note[0]] * mul;
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(.001, t + len + .6);
      o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len + .7);
    }
    t += len;
  }
}
const q = d.querySelector('#ask1'), btn = d.querySelector('#hand'), go = d.querySelector('#go');
const lines = ['ويا أول خطوة 💃', 'گلبي دا يدگ على كيفج', 'خليج قريبة مني', 'وهاي الرقصة إلنا بس ❤️'];
btn.onclick = () => {
  btn.onclick = null;
  play();
  btn.classList.add('join');
  setTimeout(() => {
    btn.remove();
    couple.style.display = 'block';
    lines.forEach((line, i) => setTimeout(() => q.textContent = line, i * 4500));
    const timer = setInterval(() => {
      const n = document.createElement('span');
      n.className = 'note';
      n.textContent = Math.random() > .5 ? '❤️' : '🎵';
      n.style.left = 10 + Math.random() * 80 + '%';
      d.appendChild(n);
      n.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-40vh)' }], 2600).onfinish = () => n.remove();
    }, 700);
    setTimeout(() => go.style.display = 'block', 7000);
    go.onclick = () => {
      clearInterval(timer);
      ac.close();
      d.style.pointerEvents = 'none';
      d.style.opacity = 0;
      setTimeout(() => d.remove(), 700);
    };
  }, 1200);
};
})();
