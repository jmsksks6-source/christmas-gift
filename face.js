(() => {
const box = document.getElementById('catbox');
if (!box) return;
box.style.width = 'min(190px, 26vh)';
box.innerHTML = '<img id="kit" src="art/cat.webp" alt="قطة" style="width:100%;display:block;filter:drop-shadow(3px 5px 4px #0006)">';
const kit = document.getElementById('kit');
const move = (list, duration) => kit.animate(list.map(t => ({ transform: t })), { duration, easing: 'ease-out' });
const reactions = [
  ['none','translateY(-14px) scale(1.06)','none'],
  ['none','rotate(-12deg)','rotate(-9deg)','none'],
  ['none','translateX(-12px)','translateX(12px)','translateX(-8px)','none'],
  ['none','scale(1.12,.82)','scale(1.08,.86)','none'],
  ['none','rotate(180deg) scale(.8)','rotate(360deg)']
];
window.catFace = n => {
  if (n !== 'love') return move(reactions[(n - 1) % reactions.length], 550);
  move(['none','translateY(-30px) scale(1.15)','none','translateY(-14px)','none'], 800);
  for (let i = 0; i < 6; i++) {
    const h = document.createElement('span');
    h.textContent = '❤️';
    h.style.cssText = `position:absolute;left:${8 + i*16}%;top:30%;font-size:22px`;
    box.appendChild(h);
    h.animate([{ transform:'none', opacity:1 }, { transform:`translateY(-${60 + i%3*25}px)`, opacity:0 }], { duration:800, fill:'forwards' });
  }
};
})();
