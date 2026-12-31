(() => {
window.showChat = () => {
  const page = document.createElement('div');
  page.style.cssText = "position:fixed;inset:0;z-index:26;overflow:auto;display:flex;align-items:center;justify-content:center;background:radial-gradient(#ffffff2e 2px,#0000 3px) 0 0/40px 44px,#7d2b2b;font-family:'Aref Ruqaa',serif;text-align:center";
  const img = (name, css) => `<img src="art/${name}.webp" alt="" style="${css}">`;
  page.innerHTML = `<div style="width:min(86vw,340px);margin:20px;padding:22px 16px;background:#f6ecd4;color:#4a2b20;border-radius:14px 24px 12px 20px;outline:2px dashed #b8433a;outline-offset:-9px;box-shadow:6px 10px 18px #0007;transform:rotate(-1deg)">
${img('holly', 'width:90px')}
<h2 style="margin:8px 0;font-size:28px">مكان إلنا بس 💌</h2>
<p style="font-size:22px;line-height:1.9;margin:8px 0">هاي محادثة خاصة بيني وبينج،<br>أي شي تردين تكتبينه اكتبيه هنا 🤍</p>
<a href="https://jmsksks6source.pythonanywhere.com/chat-page" style="display:inline-block;margin:12px 0;padding:8px 36px;background:#2f6b47;color:#fff4e0;text-decoration:none;font-size:23px;border:2px dashed #fff4e0;border-radius:20px 14px 22px 12px">انتقلي</a>
<div>${img('cat', 'height:92px')} ${img('gifts', 'height:70px')}</div></div>`;
  document.body.appendChild(page);
};
if (location.hash === '#chat') window.showChat();
})();
