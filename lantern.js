(() => {
const rnd = (a, b) => a + Math.random() * (b - a);
const shape = new Path2D('M150 20C250 20 285 90 270 170C258 240 225 300 210 330L90 330C75 300 42 240 30 170C15 90 50 20 150 20Z');

function paper(lit, name) {
  const c = document.createElement('canvas');
  c.width = 300; c.height = 380;
  const g = c.getContext('2d');
  g.save(); g.clip(shape);
  const fill = lit ? g.createRadialGradient(150, 320, 10, 150, 220, 250) : g.createLinearGradient(30, 20, 270, 330);
  if (lit) { fill.addColorStop(0, '#fff6c4'); fill.addColorStop(.4, '#ffbd55'); fill.addColorStop(1, '#c93f1d'); }
  else { fill.addColorStop(0, '#c99a7c'); fill.addColorStop(1, '#6e4140'); }
  g.fillStyle = fill; g.fillRect(0, 0, 300, 380);
  for (let i = 0; i < 16; i++) {
    g.fillStyle = i % 2 ? 'rgba(255,240,210,.09)' : 'rgba(80,20,10,.08)';
    const x = rnd(20, 270), y = rnd(30, 310);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd(-60, 60), y + rnd(10, 70)); g.lineTo(x + rnd(-60, 60), y + rnd(-20, 60)); g.fill();
  }
  for (let i = 0; i < 2200; i++) {
    g.strokeStyle = i % 2 ? 'rgba(255,248,225,.22)' : 'rgba(90,35,15,.16)';
    g.lineWidth = rnd(.3, 1);
    const x = rnd(0, 300), y = rnd(0, 340);
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + rnd(-6, 6), y + rnd(-3, 3)); g.stroke();
  }
  const side = g.createLinearGradient(25, 0, 275, 0);
  side.addColorStop(0, 'rgba(50,10,0,.55)'); side.addColorStop(.35, 'rgba(50,10,0,0)');
  side.addColorStop(.7, 'rgba(50,10,0,0)'); side.addColorStop(1, 'rgba(50,10,0,.65)');
  g.fillStyle = side; g.fillRect(0, 0, 300, 380);
  g.strokeStyle = 'rgba(100,35,10,.35)';
  for (const o of [-.65, -.25, .22, .63]) for (let n = 0; n < 2; n++) {
    g.lineWidth = rnd(.6, 1.8);
    g.beginPath(); g.moveTo(150 + o * 45 + rnd(-2, 2), 22);
    g.quadraticCurveTo(150 + o * 165 + rnd(-3, 3), 165, 150 + o * 65 + rnd(-2, 2), 330); g.stroke();
  }
  g.fillStyle = '#8e1f12'; g.textAlign = 'center';
  g.font = "bold 40px 'Aref Ruqaa', serif"; if (name) g.fillText(name, 150, 165);
  g.font = '34px serif'; if (name) g.fillText('♥', 150, 215);
  g.restore();
  g.strokeStyle = 'rgba(80,30,12,.6)';
  for (let n = 0; n < 2; n++) { g.save(); g.translate(rnd(-1, 1), rnd(-1, 1)); g.lineWidth = 1.4; g.stroke(shape); g.restore(); }
  g.strokeStyle = '#5a3418'; g.lineWidth = 5;
  g.beginPath(); g.ellipse(150, 331, 61, 11, 0, 0, 6.3); g.stroke();
  g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(89, 331); g.lineTo(150, 348); g.lineTo(211, 331); g.moveTo(150, 342); g.lineTo(150, 352); g.stroke();
  return c;
}

function openLantern(done) {
  const root = document.createElement('div');
  root.style.cssText = 'position:fixed;inset:0;z-index:24;background:linear-gradient(#0006,#0002),url(bg.jpg) center bottom/cover #06123a';
  root.innerHTML = '<canvas style="position:absolute;inset:0;width:100%;height:100%;touch-action:none;user-select:none"></canvas><p style="position:absolute;top:5%;left:0;right:0;margin:0;padding:0 18px;text-align:center;pointer-events:none;color:#fff4e0;text-shadow:0 2px 8px #000;font:26px \'Aref Ruqaa\',serif;line-height:1.8">هذا فانوسج 🏮<br>ظلي ضاغطة عليه حتى يشتعل</p>';
  document.body.appendChild(root);
  const cv = root.querySelector('canvas'), x = cv.getContext('2d'), text = root.querySelector('p');
  const d = Math.min(devicePixelRatio || 1, 2), W = innerWidth, H = innerHeight;
  cv.width = W * d; cv.height = H * d; x.scale(d, d);
  const cold = paper(false, 'رافد وتوته'), hot = paper(true, 'رافد وتوته'), blank = paper(true, '');
  const others = Array.from({ length: 34 }, (_, i) => ({
    x: i % 3 === 0 ? rnd(-.05, .2) : i % 3 === 1 ? rnd(.8, 1.05) : rnd(.2, .8),
    size: i % 3 === 2 ? rnd(.07, .14) : rnd(.14, .34),
    wait: rnd(1, 14), dur: rnd(24, 42)
  })).sort((a, b) => a.size - b.size);
  const base = Math.min(W * .68 / 300, H * .44 / 380);
  let heat = 0, ready = false, press = null, lift = 0, fly = 0, last = performance.now(), called = false;

  cv.onpointerdown = e => {
    if (fly || Math.hypot(e.clientX - W / 2, e.clientY - H * .58) > 200 * base) return;
    press = { y: e.clientY, lift: 0 }; cv.setPointerCapture(e.pointerId);
  };
  cv.onpointermove = e => {
    if (!press || !ready) return;
    lift = Math.max(0, Math.min(press.y - e.clientY, H * .3));
  };
  cv.onpointerup = cv.onpointercancel = () => {
    if (!press) return;
    press = null;
    if (ready && lift > H * .1) { fly = performance.now(); text.innerHTML = 'طار… وشايل وياه حبي ❤️'; navigator.vibrate?.(60); }
    else lift = 0;
  };
  cv.oncontextmenu = e => e.preventDefault();

  function draw(now) {
    if (!root.isConnected) return;
    const dt = Math.min((now - last) / 1000, .05), t = now / 1000;
    last = now;
    if (!ready && !fly) heat = Math.max(0, Math.min(1, heat + (press ? dt / 2.5 : -dt / 2)));
    if (heat === 1 && !ready) { ready = true; if (press) press.y -= 0; text.innerHTML = 'دفى فانوسج ✨<br>غمضي عيونج وتمنّي أمنية<br>وبعدين اسحبيه لفوك وطيّريها'; navigator.vibrate?.(40); }
    let px = W / 2 + Math.sin(t * 1.3) * 4, py = H * .58 - lift + Math.sin(t * 2) * 3, s = base * (1 + heat * .05);
    if (fly) {
      const p = Math.min((now - fly) / 18000, 1), k = p * p * (3 - 2 * p);
      px = W / 2 + (W * .3) * k + Math.sin(t * 1.6) * 18 * (1 - k);
      py = H * .58 - lift + (H * .1 - H * .58 + lift) * k;
      s = base * 1.05 * (1 - k * .82);
      if (now - fly > 22000 && !called) {
        called = true;
        text.innerHTML = 'أمنيتج طارت ويا الفوانيس 🤍';
        const b = document.createElement('button');
        b.textContent = 'كمّلي ✉️';
        b.style.cssText = "position:absolute;bottom:4%;left:50%;transform:translateX(-50%);font:20px 'Aref Ruqaa',serif;background:#9e1b1b;color:#fff4e0;border:2px dashed #fff4e0;border-radius:18px;padding:5px 26px";
        b.onclick = () => { window.showChat(); root.remove(); };
        root.appendChild(b);
      }
    }
    x.clearRect(0, 0, W, H);
    if (fly) {
      const age = (now - fly) / 1000;
      for (const o of others) {
        if (age < o.wait) continue;
        const q = ((age - o.wait) / o.dur) % 1, os = o.size * base;
        x.globalAlpha = Math.max(0, Math.min(q * 6, (1 - q) * 4, 1));
        x.drawImage(blank, o.x * W + Math.sin(t * .6 + o.wait) * 14 - 150 * os, H * (.85 - q * .95) - 190 * os, 300 * os, 380 * os);
      }
      x.globalAlpha = 1;
    }
    const flick = .92 + Math.sin(t * 17) * .04 + Math.sin(t * 29) * .04;
    const R = 260 * s + 14, glow = x.createRadialGradient(px, py, 0, px, py, R);
    glow.addColorStop(0, `rgba(255,170,60,${.55 * heat * flick})`);
    glow.addColorStop(1, 'rgba(255,120,30,0)');
    x.fillStyle = glow; x.beginPath(); x.arc(px, py, R, 0, 6.3); x.fill();
    x.save(); x.translate(px, py); x.rotate(Math.sin(t * 1.1) * .035); x.scale(s, s);
    x.drawImage(cold, -150, -190);
    x.globalAlpha = heat * flick; x.drawImage(hot, -150, -190);
    if (heat > 0) {
      const h = (20 + 26 * heat) * flick, f = x.createRadialGradient(0, 138, 2, 0, 130, h);
      f.addColorStop(0, '#fffbe0'); f.addColorStop(.45, '#ffb52e'); f.addColorStop(1, 'rgba(255,80,0,0)');
      x.globalAlpha = 1; x.fillStyle = f;
      x.beginPath(); x.ellipse(0, 140 - h * .35, h * .42, h, 0, 0, 6.3); x.fill();
    }
    x.restore();
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

let button;
window.treeGate = done => {
  if (button) return;
  button = document.createElement('button');
  button.textContent = 'أكو فانوس ينتظرج 🏮';
  button.onclick = () => { button.style.display = 'none'; openLantern(done); };
  document.getElementById('dBack').before(button);
};
if (location.hash === '#lantern') openLantern(() => {});
})();
