(() => {
  const style = document.createElement('style');
  style.textContent = `
  #danceIntro{
    position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;
    overflow:hidden;padding:22px 16px;color:#f9efd9;text-align:center;
    background:
      radial-gradient(ellipse at 12% 14%,#ffffff12 0 2px,transparent 3px) 0 0/26px 26px,
      radial-gradient(ellipse at 90% 82%,#ffffff10 0 2px,transparent 3px) 0 0/32px 32px,
      linear-gradient(145deg,#183d32 0%,#102d27 52%,#702d2c 100%);
    font-family:'Aref Ruqaa','Amiri',serif;
  }
  #danceIntro:before{content:"";position:absolute;inset:12px;border:1px solid #d9c18b88;border-radius:5px;pointer-events:none}
  #danceIntro:after{content:"";position:absolute;inset:19px;border:1px dashed #e9d9b077;border-radius:3px;pointer-events:none}
  #danceIntro .di-snow{position:absolute;inset:0;pointer-events:none;opacity:.7;background-image:
    radial-gradient(2px 2px at 12% 20%,#fff 99%,transparent),
    radial-gradient(2px 2px at 82% 16%,#fff 99%,transparent),
    radial-gradient(2px 2px at 70% 75%,#fff 99%,transparent),
    radial-gradient(1.5px 1.5px at 24% 82%,#fff 99%,transparent);
  }
  #danceIntro .di-sprig{position:absolute;width:105px;opacity:.9;filter:drop-shadow(2px 3px 2px #0005)}
  #danceIntro .di-left{top:27px;left:20px;transform:rotate(-15deg)}
  #danceIntro .di-right{top:26px;right:18px;transform:scaleX(-1) rotate(-15deg)}
  #danceIntro .di-bottom{bottom:26px;right:20px;transform:rotate(160deg);width:85px}
  #danceIntro .di-content{position:relative;z-index:1;width:min(100%,430px);display:flex;flex-direction:column;align-items:center;gap:8px}
  #danceIntro .di-kicker{font:700 12px/1.5 sans-serif;letter-spacing:3px;color:#e7c98f}
  #danceIntro h1{font-size:clamp(29px,8vw,43px);line-height:1.35;margin:2px 0;color:#fff1d6;text-shadow:2px 3px 0 #6d2927}
  #danceIntro .di-sub{font-size:19px;color:#e8d9bd;margin:0 0 2px}
  #danceIntro .di-card{width:min(88vw,330px);padding:10px 10px 12px;background:#f2e7cd;color:#563a2b;
    border:1px solid #c9aa78;outline:1px dashed #a65b47;outline-offset:-7px;
    border-radius:4px 13px 5px 11px;box-shadow:7px 9px 0 #091c19aa,0 15px 30px #0005;transform:rotate(-1deg)}
  #danceIntro .di-hand{display:block;width:min(66vw,225px);height:190px;margin:0 auto;overflow:visible;
    filter:drop-shadow(2px 5px 2px #8d6546aa);touch-action:manipulation}
  #danceIntro .di-hand path,#danceIntro .di-hand line{stroke:#563c30;stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round}
  #danceIntro .di-hand .skin{fill:#e7b995}
  #danceIntro .di-hand .shade{fill:none;stroke:#b77e61;stroke-width:2}
  #danceIntro .di-hand .cuff{fill:#a73532}
  #danceIntro .di-hand .cuffline{fill:none;stroke:#e9c98e;stroke-width:3}
  #danceIntro .di-touch{cursor:pointer;display:block;width:100%;border:0;background:transparent;color:inherit;padding:0;font:inherit}
  #danceIntro .di-touch:focus-visible{outline:3px solid #b33b34;outline-offset:4px;border-radius:12px}
  #danceIntro .di-touch-label{font-size:22px;font-weight:bold;margin-top:-2px}
  #danceIntro .di-hint{font:12px/1.7 sans-serif;color:#8b6b53;margin-top:3px}
  #danceIntro .di-tiny{font-size:14px;color:#e7c98f;margin-top:8px}
  #danceMovie{position:fixed;inset:0;z-index:10000;background:
    radial-gradient(ellipse at 20% 20%,#ffffff10 0 2px,transparent 3px) 0 0/26px 26px,#102d27;
    display:none;align-items:center;justify-content:center;padding:16px}
  #danceMovie .di-frame{position:relative;width:100%;max-width:min(94vw,94vh*1012/576);aspect-ratio:1012/576;
    border-radius:4px;box-shadow:0 0 0 7px #f2e7cd,0 0 0 9px #a65b47,7px 10px 0 #091c19aa,0 18px 36px #0007}
  #danceMovie video{display:block;width:100%;height:100%;object-fit:cover;border-radius:2px;background:#f3c9e7}
  #danceMovie .di-fallback{position:absolute;bottom:18px;left:50%;transform:translateX(-50%);border:1px solid #fff8;
    background:#173b31;color:#fff1d6;padding:9px 17px;border-radius:20px;font:16px 'Amiri',serif}
  @media(max-height:620px){
    #danceIntro{padding:10px}
    #danceIntro .di-content{gap:2px}
    #danceIntro .di-hand{height:135px;width:170px}
    #danceIntro .di-card{width:min(80vw,300px);padding:6px}
    #danceIntro .di-sprig{width:72px}
    #danceIntro h1{font-size:29px}
  }
  @media(prefers-reduced-motion:no-preference){
    #danceIntro .di-hand{animation:diOffer 2.2s ease-in-out infinite}
    @keyframes diOffer{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-5px) rotate(1deg)}}
  }`;
  document.head.appendChild(style);

  const intro = document.createElement('section');
  intro.id = 'danceIntro';
  intro.setAttribute('aria-label','دعوة للرقص');
  intro.innerHTML = `
    <div class="di-snow"></div>
    <svg class="di-sprig di-left" viewBox="0 0 120 90" aria-hidden="true">
      <path d="M8 78Q55 45 108 12" fill="none" stroke="#315d3e" stroke-width="5" stroke-linecap="round"/>
      <g fill="#315d3e" stroke="#d8bd8a" stroke-width="1.5">
        <path d="M28 65Q8 39 3 44Q6 69 28 65M43 54Q26 25 20 31Q23 53 43 54M61 42Q48 13 42 20Q43 42 61 42M78 30Q75 5 68 8Q63 27 78 30"/>
      </g><g fill="#b63b36"><circle cx="30" cy="63" r="5"/><circle cx="49" cy="47" r="5"/><circle cx="68" cy="32" r="5"/></g>
    </svg>
    <svg class="di-sprig di-right" viewBox="0 0 120 90" aria-hidden="true">
      <path d="M8 78Q55 45 108 12" fill="none" stroke="#315d3e" stroke-width="5" stroke-linecap="round"/>
      <g fill="#315d3e" stroke="#d8bd8a" stroke-width="1.5"><path d="M28 65Q8 39 3 44Q6 69 28 65M43 54Q26 25 20 31Q23 53 43 54M61 42Q48 13 42 20Q43 42 61 42M78 30Q75 5 68 8Q63 27 78 30"/></g>
      <g fill="#b63b36"><circle cx="30" cy="63" r="5"/><circle cx="49" cy="47" r="5"/><circle cx="68" cy="32" r="5"/></g>
    </svg>
    <div class="di-content">
      <div class="di-kicker">A LITTLE CHRISTMAS MOMENT</div>
      <h1>قبل كل الحكاية…<br>تسمحينلي برقصة؟</h1>
      <p class="di-sub">أريد أبدأ هالليلة وياج برقصة صغيرة 🎄</p>
      <div class="di-card">
        <button class="di-touch" id="diTakeHand" aria-label="ضعي يدك هنا لبدء الرقصة">
          <svg class="di-hand" viewBox="0 0 240 190" role="img" aria-label="يد ممدودة تطلب رقصة">
            <path class="cuff" d="M8 118L65 105L85 174L26 185Z"/>
            <path class="cuffline" d="M17 129L72 116M23 151L78 138"/>
            <path class="skin" d="M48 112Q64 103 78 91L111 62Q119 55 126 62Q131 68 124 76L105 96L151 62Q161 55 168 63Q174 70 164 79L127 109L178 83Q190 78 195 87Q199 96 187 103L142 129L179 118Q193 114 196 124Q198 135 185 140L130 160Q109 168 88 157L62 145Z"/>
            <path class="shade" d="M104 96Q116 88 126 91M127 109Q141 100 151 103M142 129Q157 121 169 124M87 157Q102 151 111 140"/>
            <path d="M48 112Q64 103 78 91L111 62Q119 55 126 62Q131 68 124 76L105 96L151 62Q161 55 168 63Q174 70 164 79L127 109L178 83Q190 78 195 87Q199 96 187 103L142 129L179 118Q193 114 196 124Q198 135 185 140L130 160Q109 168 88 157L62 145Z" fill="none"/>
            <path d="M180 146Q192 151 202 143" fill="none" stroke="#b77e61" stroke-width="2"/>
            <path d="M194 126Q211 119 218 128Q224 137 214 145" fill="none" stroke="#563c30" stroke-width="3"/>
          </svg>
          <div class="di-touch-label">حطي إيدج على إيدي 🤍</div>
        </button>
        <div class="di-hint">لمسة وحدة… وتبدأ موسيقى الرقصة</div>
      </div>
      <div class="di-tiny">✦ ليلة شتوية، وذكرى حلوة إلنا ✦</div>
    </div>
    <svg class="di-sprig di-bottom" viewBox="0 0 120 90" aria-hidden="true">
      <path d="M8 78Q55 45 108 12" fill="none" stroke="#315d3e" stroke-width="5" stroke-linecap="round"/>
      <g fill="#315d3e" stroke="#d8bd8a" stroke-width="1.5"><path d="M28 65Q8 39 3 44Q6 69 28 65M43 54Q26 25 20 31Q23 53 43 54M61 42Q48 13 42 20Q43 42 61 42"/></g>
      <g fill="#b63b36"><circle cx="30" cy="63" r="5"/><circle cx="49" cy="47" r="5"/></g>
    </svg>`;
  document.body.appendChild(intro);

  const movie = document.createElement('div');
  movie.id = 'danceMovie';
  movie.innerHTML = `<div class="di-frame"><video id="diVideo" playsinline preload="auto"><source src="dance-reference.mp4" type="video/mp4"></video></div>
    <button class="di-fallback" id="diContinue" style="display:none">كمّل للمفاجأة 🎄</button>`;
  document.body.appendChild(movie);

  const video = document.getElementById('diVideo');
  const start = async () => {
    intro.style.display = 'none';
    movie.style.display = 'flex';
    try {
      video.currentTime = 0;
      await video.play();
    } catch (e) {
      document.getElementById('diContinue').style.display = 'block';
    }
  };
  document.getElementById('diTakeHand').addEventListener('click', start);
  document.getElementById('diContinue').addEventListener('click', () => {
    video.pause(); movie.remove(); intro.remove();
  });
  video.addEventListener('ended', () => {
    movie.style.opacity = '0';
    movie.style.transition = 'opacity .8s';
    setTimeout(() => { movie.remove(); intro.remove(); }, 850);
  });
  video.addEventListener('error', () => {
    document.getElementById('diContinue').style.display = 'block';
  });
})();
