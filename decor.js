(() => {
const page = document.getElementById('page');
page.insertAdjacentHTML('beforeend', `<style>
#env,#letter,#hint{z-index:2}
.st{position:absolute;pointer-events:none;filter:drop-shadow(2px 4px 3px #0006)}
#santa{top:42%;width:92px}
.sway{transform-origin:bottom;animation:sway 3.2s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-2deg)}to{transform:rotate(2.5deg)}}
.bulb{animation:blink 1.6s infinite alternate}
@keyframes blink{to{opacity:.35}}
</style>`);
let lights = '';
['#c9453a','#e0ac3c','#5b93a8','#6f9a55','#c9453a','#e0ac3c','#5b93a8','#6f9a55'].forEach((c, i) => {
  const x = 15 + i*47, y = 14 + Math.sin(((x % 120)/120)*Math.PI)*22;
  lights += `<path class="bulb" style="animation-delay:${i*0.3}s" fill="${c}" d="M${x} ${y}q11 12 0 22q-11-9 0-22"/>`;
});
page.insertAdjacentHTML('beforeend', `<svg class="st" style="top:0;left:0;width:100%" viewBox="0 0 360 70"><path fill="none" stroke="#1f3b2c" stroke-width="3" d="M0 10Q60 62 120 12T240 12T360 10"/>${lights}</svg>`);
const st = (name, css, cls = '', id = '') =>
  page.insertAdjacentHTML('beforeend', `<img ${id && `id="${id}"`} class="st ${cls}" src="art/${name}.webp" alt="" style="${css}">`);
st('santa', '', '', 'santa');
st('tree', 'bottom:14px;left:-14px;height:min(168px,25vh)');
st('pine', 'bottom:24px;left:66px;height:min(105px,16vh)');
st('snowman', 'bottom:12px;left:36%;height:min(112px,17vh)', 'sway');
st('deer', 'bottom:14px;right:44px;height:min(118px,18vh)');
st('sign', 'bottom:8px;right:-6px;height:min(130px,20vh)');
st('gifts', 'bottom:0;left:54px;height:min(70px,11vh)');
st('holly', 'bottom:2px;right:36%;width:58px');
})();
