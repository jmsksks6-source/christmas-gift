(() => {
const grid = document.getElementById('grid');
const paper = document.getElementById('paper');
const get = i => localStorage.getItem('door' + i);
const unlocked = i => [...Array(i).keys()].every(j => get(j));

grid.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b || unlocked([...grid.children].indexOf(b))) return;
  e.stopPropagation();
  alert('جاوبي الأبواب اللي قبله أول 🔒');
}, true);
setInterval(() => [...grid.children].forEach((b, i) => b.style.opacity = unlocked(i) ? 1 : .4), 400);

new MutationObserver(() => {
  const pair = document.getElementById('pair');
  if (!pair || pair.dataset.ready) return;
  pair.dataset.ready = 1;
  const imgs = pair.querySelectorAll('img');
  const photo = imgs[1].getAttribute('src');
  const i = photo.includes('hand1') ? 0 : 3;
  if (imgs[0].getAttribute('src') === 'skip') {
    imgs[0].src = photo;
    imgs[0].className = 'guide';
  }
  if (get(i) && get(i) !== 'skip') return;
  const skip = document.createElement('button');
  skip.textContent = 'ما أحب أصور، تخطي ⏭️';
  skip.onclick = () => {
    localStorage.setItem('door' + i, 'skip');
    document.getElementById('qa').style.display = 'none';
  };
  pair.after(skip);
}).observe(paper, { childList: true });

document.head.insertAdjacentHTML('beforeend', '<style>body #songs button{width:42px;height:42px}</style>');
})();
