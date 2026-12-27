(() => {
const page = document.getElementById('page');
document.head.insertAdjacentHTML('beforeend', `<style>
#page{will-change:transform}
#santa{left:0;will-change:transform;animation:fly2 14s linear infinite}
@keyframes fly2{from{transform:translate3d(-200px,20px,0)}50%{transform:translate3d(calc(55vw - 100px),-12px,0) rotate(-4deg)}to{transform:translate3d(110vw,20px,0)}}
</style>`);
const timer = setInterval(() => {
  if (!page.classList.contains('down')) return;
  clearInterval(timer);
  setTimeout(() => {
    window.draw = () => {};
    document.getElementById('c').style.display = 'none';
  }, 3500);
}, 300);
})();
