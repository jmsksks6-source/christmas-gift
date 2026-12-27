(() => {
const ask = document.getElementById('ask');
if (!ask) return;
const old = ask.lastElementChild;
old.insertAdjacentHTML('afterend', `<svg class="art2" id="kitty" width="170" viewBox="0 0 120 120" style="transition:transform .3s">
<path fill="#e59a4f" d="M22 58Q16 30 20 10q18 6 26 18 14-5 28 0 9-13 27-19 3 22-3 47 12 36-35 40Q12 100 22 58"/>
<path fill="#f3c5a5" stroke="none" d="M25 18l15 14-13 9zM95 18 80 32l14 9z"/>
<path fill="#f8e7cc" stroke="none" d="M38 74q10-14 22-4 13-10 23 3 0 20-23 20T38 74"/>
<path fill="none" stroke="#a9602a" d="M52 31l2 10m7-12v13m9-11-2 10M24 62l10 2m62-2-10 3"/>
<path fill="#3d7054" d="M28 90q32 16 65-1l3 11q-14 7-25 8l5 12-15 1-4-12q-18 0-31-9z"/>
<path fill="#3b2a22" d="M56 70h9l-4 5z"/>
<path fill="none" d="M36 74 8 70m29 11-24 6m71-13 29-5m-30 12 25 5"/>
<g id="face"></g></svg>`);
old.remove();

const eyes = r => `<circle fill="#3b2a22" cx="43" cy="58" r="${r}"/><circle fill="#3b2a22" cx="78" cy="58" r="${r}"/>`;
const line = d => `<path fill="none" stroke-width="2.6" d="${d}"/>`;
const heart = x => `<path fill="#c0352b" d="M${x} 68q-18-11-8-18 5-3 8 3 3-6 8-3 10 7-8 18"/>`;
const faces = [
  eyes(5) + line('M52 81q9 7 18 0'),
  eyes(8) + `<ellipse fill="#7d2b2b" cx="61" cy="82" rx="5" ry="7"/>`,
  eyes(4) + line('M35 47l15-6m21 1 15 2M52 82q5-5 9 0t9 0'),
  line('M35 56h17m18 0h17M37 59q6 6 12 0M72 59q6 6 12 0M54 82h15'),
  eyes(6) + line('M36 45l14 5m35-5-14 5M52 85q9-9 18 0') + `<path fill="#7fc4e8" d="M40 66q-10 14 0 16t0-16"/>`,
  line('M36 55l14 5-14 4M86 55l-14 5 14 4') + `<path fill="#7d2b2b" d="M50 88q11-18 22 0z"/><path fill="#7fc4e8" d="M38 66q-12 40-2 46t12-44zM84 66q12 40 2 46t-12-44z"/>`,
  heart(43) + heart(78) + `<path fill="#c0352b" d="M50 79q11 18 22 0z"/>`
];
const face = document.getElementById('face'), kitty = document.getElementById('kitty');
function react(i) {
  face.innerHTML = faces[i];
  kitty.style.transform = 'scale(1.15) rotate(' + (i % 2 ? 7 : -7) + 'deg)';
  setTimeout(() => kitty.style.transform = '', 300);
}
let n = 0;
face.innerHTML = faces[0];
document.getElementById('no').addEventListener('click', () => react(++n));
document.getElementById('yes').addEventListener('click', () => react(6));
ask.style.gap = '10px';
})();
