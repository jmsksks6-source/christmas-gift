(() => {
let active = false;
window.frost = done => {
  if (active) return;
  active = true;
  const root = document.createElement('div');
  root.style.cssText = 'position:fixed;inset:0;z-index:24;background:url(bg.jpg) center bottom/cover #06123a;opacity:0;transition:opacity 1.2s';
  root.innerHTML = '<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none"></canvas><p style="position:absolute;top:14%;left:0;right:0;padding:0 20px;text-align:center;pointer-events:none;color:#1d3557;font:28px \'Aref Ruqaa\',serif;line-height:1.8">الشباك انجمد ❄️<br>امسحيه بإصبعج، أكو شي ينتظرج</p>';
  document.body.appendChild(root);
  setTimeout(() => root.style.opacity = 1, 50);

  const cv = root.querySelector('canvas'), x = cv.getContext('2d');
  const W = cv.width = innerWidth, H = cv.height = innerHeight;
  x.fillStyle = 'rgba(218,234,248,.96)';
  x.fillRect(0, 0, W, H);
  x.strokeStyle = 'rgba(255,255,255,.9)';
  for (let i = 0; i < 260; i++) {
    const px = Math.random() * W, py = Math.random() * H, r = 4 + Math.random() * 16;
    for (let a = 0; a < 6; a++) {
      x.beginPath(); x.moveTo(px, py);
      x.lineTo(px + Math.cos(a * 1.047) * r, py + Math.sin(a * 1.047) * r);
      x.stroke();
    }
  }
  x.globalCompositeOperation = 'destination-out';
  x.lineCap = x.lineJoin = 'round';
  x.lineWidth = 70;

  const cells = new Set(), total = Math.ceil(W / 40) * Math.ceil(H / 40);
  let last = null, finished = false;
  const wipe = e => {
    if (!last || finished) return;
    const px = e.clientX, py = e.clientY;
    x.beginPath(); x.moveTo(...last); x.lineTo(px + .1, py); x.stroke();
    for (let i = 0; i <= 8; i++) {
      const cx = last[0] + (px - last[0]) * i / 8, cy = last[1] + (py - last[1]) * i / 8;
      cells.add(Math.floor(cx / 40) + ':' + Math.floor(cy / 40));
    }
    last = [px, py];
    if (cells.size > total * .4) {
      finished = true;
      cv.style.transition = 'opacity 1s';
      cv.style.opacity = 0;
      root.querySelector('p').remove();
      navigator.vibrate?.(60);
      setTimeout(() => { done(); setTimeout(() => root.remove(), 2200); }, 1200);
    }
  };
  cv.onpointerdown = e => { last = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); wipe(e); };
  cv.onpointermove = wipe;
  cv.onpointerup = cv.onpointercancel = () => last = null;
};
if (location.hash === '#frost') window.frost(() => {});
})();
