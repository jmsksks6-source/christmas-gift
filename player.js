(() => {
const ids = ['KhqNTjbQ71A','fbETbk8zPeA','Rnil5LyK_B0','ywWLuqIhDeE','yESMA3HmDE4','n0G_1mYy-eE','bHrBpBAT3JU'];
const thumb = id => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
const page = document.getElementById('page');
page.insertAdjacentHTML('beforeend', `<style>
#player{position:absolute;top:8px;left:0;right:0;z-index:3;direction:ltr}
#deck{display:flex;justify-content:center;align-items:center;gap:8px}
#tv{width:200px;height:200px;border:5px solid #6b4226;border-radius:12px 16px 10px 14px;overflow:hidden;background:#000}
#turn{position:relative;width:128px;height:128px}
#disc{width:100%;height:100%;border-radius:50%;background:repeating-radial-gradient(circle,#111 0 3px,#2b2b2b 3px 4px);display:flex;align-items:center;justify-content:center;box-shadow:3px 5px 10px #0008;animation:spin 3s linear infinite paused}
#disc.on{animation-play-state:running}
@keyframes spin{to{transform:rotate(360deg)}}
#label{width:66px;height:66px;border-radius:50%;background-size:cover;background-position:center;border:3px solid #e9dfc8}
#arm{position:absolute;top:-2px;right:2px;width:6px;height:68px;background:#d8bd8f;border-radius:4px;transform-origin:top;transform:rotate(-15deg);transition:.6s}
#disc.on+#arm{transform:rotate(30deg)}
#songs{display:flex;justify-content:center;gap:5px;margin-top:8px}
#songs button{width:50px;height:50px;padding:0;border-radius:50%;border:3px solid #e9dfc8;background-size:cover;background-position:center}
#songs button.now{border-color:#d63a2f;transform:scale(1.15)}
#note{text-align:center;color:#fff4e0;font:15px sans-serif;margin-top:4px}
</style>
<div id="player">
  <div id="deck">
    <div id="turn"><div id="disc"><div id="label"></div></div><div id="arm"></div></div>
    <div id="tv"><div id="yt"></div></div>
  </div>
  <div id="songs"></div>
  <div id="note"></div>
</div>`);

const $ = id => document.getElementById(id);
let yt, ready = false, want = false, now = 0;

ids.forEach((id, i) => {
  const b = document.createElement('button');
  b.style.backgroundImage = `url(${thumb(id)})`;
  b.setAttribute('aria-label', 'الأغنية ' + (i + 1));
  b.title = 'الأغنية ' + (i + 1);
  b.onclick = () => play(i);
  $('songs').appendChild(b);
});

function mark() {
  $('label').style.backgroundImage = `url(${thumb(ids[now])})`;
  [...$('songs').children].forEach((b, i) => b.classList.toggle('now', i === now));
}
function play(i) {
  now = i; want = true; mark();
  if (ready) yt.loadVideoById(ids[i]);
}
mark();

for (const [k, v] of [['role','button'],['tabindex','0'],['aria-label','تشغيل أو إيقاف الأغنية']]) $('turn').setAttribute(k, v);
$('turn').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $('turn').click(); } };
$('turn').onclick = () => {
  if (!ready) return;
  if (yt.getPlayerState() === 1) yt.pauseVideo();
  else { want = true; yt.playVideo(); }
};

window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player('yt', {
    width: 200, height: 200, videoId: ids[0],
    playerVars: { playsinline: 1, rel: 0 },
    events: {
      onReady: () => { ready = true; if (want) yt.loadVideoById(ids[now]); },
      onStateChange: e => {
        $('disc').classList.toggle('on', e.data === 1);
        if (e.data === 1) $('note').textContent = `${now + 1} من ${ids.length} · ${yt.getVideoData().title || ''}`;
        if (e.data === 0) play((now + 1) % ids.length);
      },
      onError: () => $('note').textContent = 'هاي الأغنية ما تشتغل هنا، اختاري غيرها'
    }
  });
};
const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
api.onerror = () => $('note').textContent = 'ما تحمّل يوتيوب، تأكدي من النت';
const later = setInterval(() => {
  const rope = document.getElementById('rope');
  if (page.classList.contains('down') || !rope || rope.style.display === 'block') {
    clearInterval(later);
    document.head.appendChild(api);
  }
}, 300);

function begin() {
  play(0);
  setTimeout(() => {
    if (!ready || yt.getPlayerState() !== 1) $('note').textContent = 'دوسي على الأسطوانة 🎵';
  }, 3000);
}
if (page.classList.contains('down')) begin();
else new MutationObserver((list, o) => {
  if (page.classList.contains('down')) { o.disconnect(); begin(); }
}).observe(page, { attributes: true, attributeFilter: ['class'] });
})();
