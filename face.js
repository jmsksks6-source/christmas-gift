(() => {
const box = document.getElementById('catbox');
if (!box) return;
box.style.width = 'min(190px, 26vh)';
box.innerHTML = `<svg id="kit" viewBox="0 0 329 340" role="img" aria-label="قطة" style="width:100%;display:block;overflow:visible;filter:drop-shadow(3px 5px 4px #0006)">
<image id="skin" href="art/cat.webp?v=41" width="329" height="340"/>
<g id="face" transform="translate(180 106) rotate(-21)" stroke="#43251c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"></g></svg>`;
new Image().src = 'art/cat_blank.webp?v=41';
const eye = (x, r, s = 1) => `<ellipse cx="${x}" rx="${r}" ry="${r+1}" fill="#2e1a14"/><circle cx="${x-r/3}" cy="${-r/3}" r="${r/3*s}" fill="#fff" stroke="none"/><circle cx="${x+r/3}" cy="${r/3}" r="${r/7*s}" fill="#fff" stroke="none"/>`;
const both = (r, s) => eye(-32, r, s) + eye(33, r, s);
const heart = x => `<path fill="#d7263d" d="M${x} 14C${x-30} -4 ${x-12} -26 ${x} -9C${x+12} -26 ${x+30} -4 ${x} 14Z"/>`;
const faces = [
  // مصدومة
  both(17, .7) + `<ellipse cy="31" rx="8" ry="11" fill="#8c2f2a"/><path d="M-48 -27q14-11 29-3M48 -27q-14-11-29-3"/>`,
  // تترجاج
  both(20, 1.4) + `<path d="M-13 33q13-11 26 0M-50 -22l29-10M50 -22l-29-10"/>`,
  // زعلانة
  both(13, .8) + `<path fill="#d9b9a0" stroke="none" d="M-49 -18h35l-1 14-34-10zM50 -18H15l1 14 34-10z"/><path d="M-49 -19l34 14M50 -19l-34 14M-11 33q11-9 22 0"/>`,
  // مدوخة
  `<path d="M-42 -10l20 20m0-20-20 20M23 -10l20 20m0-20-20 20M-15 30q8-9 15 0t15 0"/>`,
  // ما تباوعلك
  `<path d="M-45 0q13 9 27 0M19 0q13 9 27 0M-7 31h15"/>`
];
const love = heart(-32) + heart(33) + `<path fill="#8c2f2a" d="M-17 22q17 34 34 0Z"/><path fill="#ef8b8b" stroke="none" d="M-8 34q8-9 16 0q-8 7-16 0"/>`;
const kit = document.getElementById('kit');
window.catFace = n => {
  const loving = n === 'love';
  document.getElementById('skin').setAttribute('href', 'art/cat_blank.webp?v=41');
  document.getElementById('face').innerHTML = loving ? love : faces[Math.min(n, faces.length) - 1];
  kit.animate([{ transform:'none' }, { transform:`translateY(-14px) rotate(${n % 2 ? 6 : -6}deg)` }, { transform:'none' }], { duration:350, easing:'ease-out' });
};
})();
