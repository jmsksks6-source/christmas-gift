(() => {
const box = document.getElementById('catbox');
if (!box) return;
document.head.insertAdjacentHTML('beforeend', `<style>
#catbox{width:190px!important}
#kit{width:100%;overflow:visible;stroke:#4a2b20;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
#kit.hop{animation:hop .5s}
@keyframes hop{35%{transform:translateY(-14px) rotate(-5deg)}70%{transform:rotate(4deg)}}
#tail{transform-origin:150px 160px;animation:wag 1.3s ease-in-out infinite alternate}
@keyframes wag{to{transform:rotate(16deg)}}
</style>`);

const eye = (x, r) => `<ellipse cx="${x}" cy="92" rx="${r}" ry="${r+2}" fill="#3b2a22"/><circle cx="${x+3}" cy="88" r="${r/3}" fill="#fff" stroke="none"/><circle cx="${x-3}" cy="96" r="${r/6}" fill="#fff" stroke="none"/>`;
const heart = x => `<path fill="#e0364f" d="M${x} 103q-20-13-12-22t12 1q4-10 12-1t-12 22"/>`;
const faces = [
  // مبتسمة
  eye(72, 9) + eye(128, 9) + `<path fill="none" d="M86 114q7 9 14 0q7 9 14 0"/>`,
  // مصدومة
  eye(72, 13) + eye(128, 13) + `<ellipse cx="100" cy="121" rx="7" ry="10" fill="#7a2f2a"/><path fill="none" d="M58 68q12-10 26-3M142 68q-12-10-26-3"/>`,
  // تترجاج
  eye(72, 16) + eye(128, 16) + `<path fill="none" d="M88 121q12-9 24 0M56 74l26-10M144 74l-26-10"/>`,
  // زعلانة
  eye(72, 7) + eye(128, 7) + `<path fill="#f0a860" d="M56 78h32v10H56zM112 78h32v10h-32z"/><path fill="none" d="M56 74l32 12M144 74l-32 12M90 122q10-8 20 0"/>`,
  // مدوخة
  `<path fill="none" d="M62 82l20 20m0-20-20 20M118 82l20 20m0-20-20 20M84 120q8-8 16 0t16 0"/>`,
  // ما تباوعلك
  `<path fill="none" d="M60 92q12 8 24 0M116 92q12 8 24 0M94 121h18"/>`
];
const love = heart(72) + heart(128) + `<path fill="#7a2f2a" d="M84 112q16 30 32 0z"/><path fill="#ff8fa3" stroke="none" d="M92 123q8 10 16 0q-8-5-16 0"/>`;

box.innerHTML = `<svg id="kit" viewBox="0 0 200 200">
<path id="tail" d="M145 170q45 5 35-45" fill="none" stroke="#f0a860" stroke-width="16"/>
<path fill="#f0a860" d="M58 130q-20 62 10 64h64q30-2 10-64"/>
<path fill="#fff4e0" d="M80 145q20 16 40 0l-6 42H86z"/>
<path fill="#f0a860" d="M40 80 34 28l42 26q24-8 48 0l42-26-6 52q16 28-5 50-20 20-55 20t-55-20q-21-22-5-50"/>
<path fill="#f7b7a8" stroke="none" d="M43 41l3 25 17-13zM157 41l-3 25-17-13z"/>
<path fill="none" stroke="#c9763a" stroke-width="5" d="M92 66l2 10M106 66l-2 10M44 100l12 2M156 100l-12 2"/>
<ellipse cx="100" cy="122" rx="30" ry="21" fill="#fff4e0" stroke="none"/>
<ellipse cx="55" cy="112" rx="11" ry="7" fill="#f58a8a" stroke="none" opacity=".7"/><ellipse cx="145" cy="112" rx="11" ry="7" fill="#f58a8a" stroke="none" opacity=".7"/>
<g id="face">${faces[0]}</g>
<path fill="#d9626a" d="M94 105h12l-6 7z"/>
<path fill="none" stroke-width="1.5" d="M48 115 14 109m35 14-32 6M152 115l34-6m-35 14 32 6"/>
<path fill="#b8332c" d="M60 55q20-55 75-35 25 12 28 40l-14-2q-8-20-22-16l12 16z"/>
<path fill="#fff4e0" d="M56 50q42-20 86 0l-3 13q-40-16-81 0z"/><circle cx="164" cy="65" r="10" fill="#fff4e0"/>
<ellipse cx="78" cy="190" rx="18" ry="10" fill="#fff4e0"/><ellipse cx="122" cy="190" rx="18" ry="10" fill="#fff4e0"/></svg>`;

const kit = document.getElementById('kit');
function show(f) {
  document.getElementById('face').innerHTML = f;
  kit.classList.remove('hop');
  void kit.getBoundingClientRect();
  kit.classList.add('hop');
}
let n = 0;
document.getElementById('no').addEventListener('click', () => show(faces[Math.min(++n, faces.length - 1)]));
document.getElementById('yes').addEventListener('click', () => show(love));
})();
