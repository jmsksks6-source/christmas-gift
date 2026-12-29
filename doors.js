(() => {
document.head.insertAdjacentHTML('beforeend', `<style>
#toDoors{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9;display:none;white-space:nowrap}
#doors{position:fixed;inset:0;z-index:20;display:none;overflow:auto;text-align:center;padding:14px;box-sizing:border-box;color:#fff4e0;background:radial-gradient(#fff5 1.5px,#0000 2px) 0 0/44px 52px,#3b2347;font-family:'Aref Ruqaa',serif}
#toDoors,#doors button,#qa button,.pick{font:19px 'Aref Ruqaa',serif;background:#9e1b1b;color:#fff4e0;border:2px dashed #fff4e0;border-radius:18px 12px 20px 10px;padding:5px 18px}
#grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:380px;margin:14px auto}
#grid button{padding:0;border:0;background:none;perspective:500px}
#grid svg{width:100%;display:block;transform-origin:left;transition:transform .6s;filter:drop-shadow(3px 5px 3px #0007)}
#grid .go svg{transform:rotateY(-70deg)}
#qa{position:fixed;inset:0;z-index:21;display:none;overflow:auto;background:#1b0f22ee;padding:20px 12px;box-sizing:border-box;text-align:center;font-family:'Aref Ruqaa',serif}
#paper{max-width:400px;margin:auto;background:#f8efd9;color:#4a2b20;border-radius:14px 22px 12px 18px;padding:16px 10px;outline:2px dashed #b8433a;outline-offset:-8px}
#paper h3{font-size:24px;line-height:1.7;margin:8px}
#paper textarea{width:90%;height:110px;font:20px 'Aref Ruqaa',serif;background:#fff;border:2px solid #7a4a2a;border-radius:10px;padding:8px}
#pair{display:flex;direction:ltr;margin:8px 0}
#pair>div{flex:1;aspect-ratio:.7;position:relative;overflow:hidden;background:#d9ccb0}
#pair img{width:100%;height:100%;object-fit:cover;object-position:50% 54%;display:block}
#pair .guide{opacity:.22;transform:scaleX(-1)}
#pair span{position:absolute;bottom:8px;left:0;right:0}
.pick{display:inline-block;font-size:16px;padding:3px 10px}
</style>`);

const Q = [
  { q: 'كمّلي القلب بإيدج الحلوة 🤍', photo: 'hand1.jpg' },
  { q: 'أول مرة حسيتي إنج تحبيني، شوكت؟' },
  { q: 'شنو أكثر شي بيه يخليج تبتسمين؟' },
  { q: 'يلا نسوي الترند سوه، وين إيدج؟ ✨', photo: 'hand2.jpg' },
  { q: 'إذا عدنا يوم كامل بس إلنا، شنو نسوي بيه؟' },
  { q: 'من تزعلين، شلون تحبين أراضيج؟' },
  { q: 'أي أغنية من تسمعيها أجي على بالج؟' },
  { q: 'شنو الحلم اللي تريدين نحققه سوه؟' },
  { q: 'أكو شي تريدين تكوليلي إياه وبعدج ما كلتيه؟' },
  { q: 'وصفيني بثلاث كلمات، بدون مجاملة 😌' }
];

// ملصقات مرسومة: إكليل، عصا حلوى، جرس، جورب، نجمة
const S = 'stroke="#3b2a22" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
const stickers = [
  `<circle cx="50" cy="48" r="17" fill="none" stroke="#4f8a5b" stroke-width="10" stroke-dasharray="7 3"/><path ${S} fill="#d63a2f" d="M50 65l-13 11 2-13zM50 65l13 11-2-13z"/>`,
  `<path fill="none" stroke="#fff4e0" stroke-width="10" stroke-linecap="round" d="M42 75V40q2-18 18-12"/><path fill="none" stroke="#d63a2f" stroke-width="10" stroke-dasharray="6 8" d="M42 75V40q2-18 18-12"/>`,
  `<path ${S} fill="#e0ac3c" d="M28 66q8-4 9-22q2-17 13-17t13 17q1 18 9 22z"/><circle ${S} fill="#d63a2f" cx="50" cy="72" r="5"/>`,
  `<path ${S} fill="#c0352b" d="M40 30h22l-2 30q0 18-22 17t-9-18l11-7z"/><path ${S} fill="#fff4e0" d="M36 25h30v10H37z"/>`,
  `<path ${S} fill="#f1c654" d="M50 24l8 17 19 2-14 13 5 19-18-10-17 11 4-20-14-13 19-3z"/>`
];
const door = i => `<svg viewBox="0 0 100 130"><path ${S} fill="${['#8a4a2b','#2f5d45','#9e3030','#35607a'][i % 4]}" d="M8 127V42Q10 5 51 4q40 2 41 39l1 84z"/><path fill="none" stroke="#0004" stroke-width="2" d="M30 14l-1 112M70 13l2 113"/>${stickers[i % 5]}<circle ${S} fill="#e0ac3c" cx="82" cy="84" r="4"/><text x="50" y="112" text-anchor="middle" font-size="24" fill="#fff4e0">${i + 1}</text></svg>`;

document.body.insertAdjacentHTML('beforeend', `<button id="toDoors">أكو أبواب تنتظرج 🚪</button>
<div id="doors"><h2>عشر أبواب، وكل باب بيه سؤال</h2><div id="grid"></div><button id="send">دزّي أجوبتج إله 💌</button> <button id="dBack">رجوع</button></div>
<div id="qa"><div id="paper"></div></div>`);
const $ = id => document.getElementById(id);
const get = k => { try { return localStorage.getItem('door' + k) || ''; } catch (e) { return ''; } };
const set = (k, v) => { try { localStorage.setItem('door' + k, v); } catch (e) { alert('ما انحفظ، خذي لقطة شاشة'); } };

function show(i) {
  const { q, photo } = Q[i], saved = get(i);
  const body = photo
    ? `<div id="pair"><div>${saved ? `<img src="${saved}">` : `<img class="guide" src="${photo}">`}<span><label class="pick">📷 ${saved ? 'غيّري' : 'صوّري إيدج'}<input type="file" accept="image/*" capture="environment" hidden></label></span></div><div><img src="${photo}"></div></div>`
    : `<textarea placeholder="اكتبي جوابج هنا"></textarea><p><button id="ok">ثبّتي 📌</button></p>`;
  $('paper').innerHTML = `<h3>${q}</h3>${body}<p><button id="shut">سدّي الباب</button></p>`;
  $('qa').style.display = 'block';
  $('shut').onclick = () => $('qa').style.display = 'none';
  if (photo) {
    $('paper').querySelector('input').onchange = e => {
      const file = e.target.files[0];
      if (!file) return;
      const im = new Image();
      im.onload = () => {
        const c = document.createElement('canvas'), k = Math.min(1, 700 / Math.max(im.width, im.height));
        c.width = im.width * k; c.height = im.height * k;
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        set(i, c.toDataURL('image/jpeg', .8));
        URL.revokeObjectURL(im.src);
        show(i);
      };
      im.src = URL.createObjectURL(file);
    };
    return;
  }
  const box = $('paper').querySelector('textarea'), ok = $('ok');
  const lock = on => { box.readOnly = on; ok.textContent = on ? 'غيّري ✏️' : 'ثبّتي 📌'; };
  box.value = saved;
  lock(!!saved);
  ok.onclick = () => {
    if (box.readOnly) return lock(false);
    if (!box.value.trim()) return;
    set(i, box.value.trim());
    lock(true);
  };
}

Q.forEach((_, i) => {
  const b = document.createElement('button');
  b.setAttribute('aria-label', 'الباب ' + (i + 1));
  b.innerHTML = door(i);
  b.onclick = () => {
    b.classList.add('go');
    setTimeout(() => { show(i); b.classList.remove('go'); }, 600);
  };
  $('grid').appendChild(b);
});

$('send').onclick = async () => {
  const text = Q.map((x, i) => x.photo ? '' : `${x.q}\n${get(i) || '—'}`).filter(Boolean).join('\n\n');
  try {
    if (navigator.share) await navigator.share({ text });
    else { await navigator.clipboard.writeText(text); alert('انتسخت أجوبتج، دزيها إله'); }
  } catch (e) {}
};
const open = () => { $('doors').style.display = 'block'; $('toDoors').style.display = 'none'; };
$('toDoors').onclick = open;
$('dBack').onclick = () => { $('doors').style.display = 'none'; $('toDoors').style.display = 'block'; };

// الزر يطلع من تخلص كتابة الرسالة
const letter = $('letter');
if (letter) {
  let wrote = false;
  const reveal = () => { if ($('doors').style.display !== 'block') $('toDoors').style.display = 'block'; };
  new MutationObserver(() => {
    if ($('pen')) wrote = true;
    else if (wrote) { wrote = false; reveal(); }
  }).observe(letter, { childList: true, subtree: true });
  letter.addEventListener('scroll', () => {
    if (!$('pen') && letter.classList.contains('show') && letter.scrollTop + letter.clientHeight > letter.scrollHeight - 20) reveal();
  });
}
if (location.hash === '#doors') open();
})();
