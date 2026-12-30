(() => {
const API = 'https://rtf6.pythonanywhere.com/gift-answers';
const save = Storage.prototype.setItem;
const waiting = {};
async function send(k) {
  try {
    const r = await fetch(API, { method: 'POST', body: JSON.stringify({ k, v: waiting[k] }) });
    if (!r.ok) throw 0;
    delete waiting[k];
    return true;
  } catch (e) { return false; }
}
Storage.prototype.setItem = function (key, value) {
  save.call(this, key, value);
  const m = /^door(\d)$/.exec(key);
  if (!m) return;
  waiting[m[1]] = String(value);
  send(m[1]).then(ok => { if (!ok) alert('ماكو نت، الجواب بعده ما وصل. خلي الصفحة مفتوحة'); });
};
async function pull() {
  Object.keys(waiting).forEach(send);
  try {
    const data = await (await fetch(API, { cache: 'no-store' })).json();
    for (const k in data) if (!(k in waiting)) save.call(localStorage, 'door' + k, data[k]);
    for (let n = 0; n < 10; n++) if (!(n in data) && !(n in waiting)) localStorage.removeItem('door' + n);
  } catch (e) {}
}
pull();
setInterval(pull, 8000);
document.getElementById('send')?.remove();
})();
