(() => {
document.head.insertAdjacentHTML('beforeend', `<style>
#treePage{position:fixed;inset:0;z-index:24;background:radial-gradient(#fff4 1.5px,#0000 2px) 0 0/48px 56px,linear-gradient(#0b1630,#1d3550);color:#fff4e0;font-family:'Aref Ruqaa',serif;text-align:center;overflow:hidden}
#treePage p{margin:5vh 16px 0;font-size:27px;line-height:1.7}
#treeBox{position:absolute;left:50%;bottom:17vh;height:52vh;transform:translateX(-50%)}
#treeBox img{height:100%;display:block;filter:brightness(.3) saturate(.5);transition:filter 3s}
#treeBox.lit img{filter:drop-shadow(0 0 24px #ffd76688)}
#treeBox i{position:absolute;width:11px;height:11px;margin:-5px;border-radius:50%;opacity:0;transition:opacity .4s}
#treeBox i.on{opacity:1;animation:twinkle 1s infinite alternate}
@keyframes twinkle{to{transform:scale(1.5)}}
#topStar{position:absolute;bottom:4vh;left:50%;margin-left:-36px;width:72px;height:72px;font-size:58px;line-height:72px;touch-action:none;filter:drop-shadow(0 0 14px #ffd766)}
</style>`);
let button, opened = false;

function openTree(done) {
  opened = true;
  const page = document.createElement('div');
  page.id = 'treePage';
  page.innerHTML = '<p>الشجرة طافية…<br>اسحبي النجمة وحطيها على راسها 🌟</p><div id="treeBox"><img src="art/tree.webp" alt="شجرة كرسمس"></div><div id="topStar">⭐</div>';
  document.body.appendChild(page);
  const tree = page.querySelector('#treeBox'), star = page.querySelector('#topStar'), text = page.querySelector('p');
  const spots = [[50,22],[40,32],[60,33],[46,42],[64,46],[33,49],[53,54],[28,60],[70,60],[43,63],[60,68],[23,73],[76,74],[38,77],[55,80],[68,84],[30,86],[48,89]];
  const colors = ['#ff5964','#ffd766','#6ee7ff','#c084fc'];
  const bulbs = spots.map(([x, y], i) => {
    const b = document.createElement('i');
    b.style.cssText = `left:${x}%;top:${y}%;background:${colors[i % 4]};box-shadow:0 0 12px 4px ${colors[i % 4]}`;
    tree.appendChild(b);
    return b;
  });
  let start = null, finished = false;
  star.onpointerdown = e => { start = [e.clientX, e.clientY]; star.setPointerCapture(e.pointerId); };
  star.onpointermove = e => {
    if (start && !finished) star.style.transform = `translate(${e.clientX - start[0]}px,${e.clientY - start[1]}px)`;
  };
  star.onpointerup = star.onpointercancel = () => {
    if (!start || finished) return;
    start = null;
    const s = star.getBoundingClientRect(), t = tree.getBoundingClientRect();
    if (Math.hypot(s.x + 36 - (t.x + t.width / 2), s.y + 36 - t.y - 20) > 80) { star.style.transform = ''; return; }
    finished = true;
    navigator.vibrate?.(60);
    bulbs.reverse().forEach((b, i) => setTimeout(() => b.classList.add('on'), i * 150));
    setTimeout(() => { tree.classList.add('lit'); text.innerHTML = 'شوفي شلون ضوّت من لمسج ❤️<br>وهسه أكو نجمة جاية إلج…'; }, 2800);
    setTimeout(() => { done(); setTimeout(() => page.remove(), 2500); }, 7000);
  };
}

window.treeGate = done => {
  if (opened || button) return;
  button = document.createElement('button');
  button.textContent = 'أكو شجرة تنتظرج 🎄';
  button.onclick = () => openTree(done);
  document.getElementById('dBack').before(button);
};
if (location.hash === '#tree') openTree(() => {});
})();
