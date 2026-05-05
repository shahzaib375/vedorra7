
/* ═══════════════════════════════════════════════════════
   VEEDORAA — SCROLL ANIMATIONS v4.0
   Hero: Word Slide Up | Original colors preserved
   ═══════════════════════════════════════════════════════ */

(function () {

  const style = document.createElement('style');
  style.textContent = `

    /* ── HERO WORD SLIDE UP ── */
    .vh-word {
      display: inline-block;
      overflow: hidden;
      vertical-align: bottom;
      line-height: 1.15;
    }
    .vh-inner {
      display: inline-block;
      transform: translateY(105%);
      opacity: 0;
    }
    .vh-inner.vh-go {
      animation: vhSlideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes vhSlideUp {
      to { transform: translateY(0); opacity: 1; }
    }

    /* ── SCROLL REVEAL CLASSES ── */
    .vr-fade-up   { transform: translateY(55px); opacity: 0; }
    .vr-fade-left  { transform: translateX(-65px); opacity: 0; }
    .vr-fade-right { transform: translateX(65px);  opacity: 0; }
    .vr-fade-down  { transform: translateY(-40px); opacity: 0; }
    .vr-zoom-in    { transform: scale(0.85) translateY(25px); opacity: 0; }
    .vr-rotate     { transform: perspective(700px) rotateY(-20deg) translateX(-25px); opacity: 0; }

    .vr-fade-up.vr-visible   { animation: vrFadeUp   0.75s cubic-bezier(0.16,1,0.3,1) forwards; }
    .vr-fade-left.vr-visible  { animation: vrFadeLeft  0.75s cubic-bezier(0.16,1,0.3,1) forwards; }
    .vr-fade-right.vr-visible { animation: vrFadeRight 0.75s cubic-bezier(0.16,1,0.3,1) forwards; }
    .vr-fade-down.vr-visible  { animation: vrFadeDown  0.65s cubic-bezier(0.16,1,0.3,1) forwards; }
    .vr-zoom-in.vr-visible    { animation: vrZoomIn    0.80s cubic-bezier(0.16,1,0.3,1) forwards; }
    .vr-rotate.vr-visible     { animation: vrRotate    0.85s cubic-bezier(0.16,1,0.3,1) forwards; }

    /* ── PRICING CARD 3D RISE ── */
    .vr-price-card {
      opacity: 0;
      transform: perspective(1000px) translateY(80px) rotateX(18deg) scale(0.93);
      transform-origin: bottom center;
      will-change: opacity, transform;
      backface-visibility: hidden;
    }
    .vr-price-card.vr-visible {
      animation: vrPriceRise 0.9s cubic-bezier(0.16,1,0.3,1) forwards;
    }
    .vr-price-card.popular.vr-visible {
      animation: vrPriceRisePopular 1s cubic-bezier(0.16,1,0.3,1) forwards;
    }
    @keyframes vrPriceRise {
      0%   { opacity:0; transform: perspective(1000px) translateY(80px)  rotateX(18deg) scale(0.93); }
      60%  { opacity:1; transform: perspective(1000px) translateY(-8px)  rotateX(-2deg) scale(1.01); }
      100% { opacity:1; transform: perspective(1000px) translateY(0)      rotateX(0deg)  scale(1); }
    }
    @keyframes vrPriceRisePopular {
      0%   { opacity:0; transform: perspective(1000px) translateY(90px)  rotateX(20deg) scale(0.9); }
      55%  { opacity:1; transform: perspective(1000px) translateY(-14px) rotateX(-3deg) scale(1.04); }
      100% { opacity:1; transform: perspective(1000px) translateY(0)      rotateX(0deg)  scale(1); }
    }

    /* ── STAGGER DELAYS ── */
    .vr-delay-1 { animation-delay: 0.08s !important; }
    .vr-delay-2 { animation-delay: 0.22s !important; }
    .vr-delay-3 { animation-delay: 0.36s !important; }
    .vr-delay-4 { animation-delay: 0.50s !important; }
    .vr-delay-5 { animation-delay: 0.64s !important; }
    .vr-delay-6 { animation-delay: 0.78s !important; }

    /* ── KEYFRAMES ── */
    @keyframes vrFadeUp    { from{transform:translateY(55px);opacity:0}  to{transform:none;opacity:1} }
    @keyframes vrFadeDown  { from{transform:translateY(-40px);opacity:0} to{transform:none;opacity:1} }
    @keyframes vrFadeLeft  { from{transform:translateX(-65px);opacity:0} to{transform:none;opacity:1} }
    @keyframes vrFadeRight { from{transform:translateX(65px);opacity:0}  to{transform:none;opacity:1} }
    @keyframes vrZoomIn    { from{transform:scale(0.85) translateY(25px);opacity:0} to{transform:none;opacity:1} }
    @keyframes vrRotate    {
      from { transform:perspective(700px) rotateY(-20deg) translateX(-25px); opacity:0; }
      to   { transform:perspective(700px) rotateY(0) translateX(0); opacity:1; }
    }

    /* ── HERO REST (desc, trust, btn) ── */
    .hero-desc, .hero-trust, .hero-btn-wrap {
      opacity: 0;
      transform: translateY(28px);
    }
    .hero-desc.vr-visible    { animation: vrFadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.9s forwards; }
    .hero-trust.vr-visible   { animation: vrFadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 1.05s forwards; }
    .hero-btn-wrap.vr-visible { animation: vrFadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 1.2s forwards; }

    /* ── VIDEO ENTRANCE ── */
    .hero-video-outer {
      opacity: 0;
      transform: translateY(36px);
      animation: vrFadeUp 1s cubic-bezier(0.16,1,0.3,1) 0.5s forwards;
    }

    /* ── CARD HOVERS ── */
    .pr-card  { transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s ease !important; }
    .adv-card { transition: transform 0.28s cubic-bezier(0.16,1,0.3,1), box-shadow 0.28s ease !important; }
    .adv-card:hover { transform: translateY(-6px) scale(1.02); box-shadow: 0 20px 50px rgba(0,0,0,0.2) !important; }
    .sp-card  { transition: transform 0.25s cubic-bezier(0.16,1,0.3,1) !important; }
    .sp-card:hover { transform: translateY(-4px) scale(1.015); }
    .faq-item { transition: transform 0.2s ease !important; }
    .faq-item:hover { transform: translateX(5px); }
    .video-card { transition: transform 0.3s cubic-bezier(0.16,1,0.3,1), box-shadow 0.3s ease !important; }
    .video-card:hover { transform: perspective(800px) rotateX(-3deg) translateY(-6px) scale(1.025); box-shadow: 0 20px 55px rgba(108,53,222,0.2) !important; }
    .guarantee { transition: transform 0.25s ease !important; }
    .guarantee:hover { transform: translateY(-3px); }

    /* ── SCROLL PROGRESS ── */
    #vr-progress {
      position:fixed; top:0; left:0; height:2px; width:0%;
      background: linear-gradient(90deg,#6c35de,#a855f7,#ec4899);
      z-index:9999; pointer-events:none; transition: width 0.08s linear;
    }

    /* ── CURSOR ── */
    #vr-cursor {
      position:fixed; width:18px; height:18px; border-radius:50%;
      background:rgba(108,53,222,0.22); pointer-events:none; z-index:9998;
      transform:translate(-50%,-50%); mix-blend-mode:screen;
      transition: width 0.18s ease, height 0.18s ease;
    }
    #vr-cursor.hover { width:40px; height:40px; background:rgba(108,53,222,0.13); }

    /* ── NAV GLASS ── */
    #mainNav { transition: background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease !important; }

    /* ── UNDERLINE DRAW ── */
    .vr-ul { position:relative; display:inline-block; }
    .vr-ul::after {
      content:''; position:absolute; left:0; bottom:-3px;
      height:2px; width:0;
      background:linear-gradient(90deg,#6c35de,#a855f7);
      border-radius:2px; transition: width 0.75s cubic-bezier(0.16,1,0.3,1);
    }
    .vr-ul.vr-ul-on::after { width:100%; }

    /* ── FLOAT ── */
    @keyframes vrFloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
    .whatsapp-premium-float { animation: vrFloat 3s ease-in-out infinite; }
    .orb { animation: vrFloat 7s ease-in-out infinite; }
    .orb:nth-child(2) { animation-delay:-2.5s; }
    .orb:nth-child(3) { animation-delay:-5s; }

    /* ── STEP CIRCLE ── */
    @keyframes vrCirclePop { 0%{transform:scale(1)} 45%{transform:scale(1.18)} 100%{transform:scale(1)} }
    .vr-circle-pop { animation: vrCirclePop 0.5s ease forwards; }

    /* ── STAT GLOW ── */
    @keyframes vrStatGlow { 0%,100%{text-shadow:none} 50%{text-shadow:0 0 28px rgba(108,53,222,0.55)} }
    .vr-stat-glow .stat-num { animation: vrStatGlow 1.4s ease forwards; }

    /* ── MAGNETIC ── */
    .hero-btn, .nav-btn, .pr-btn, .faq-cta-btn {
      transition: transform 0.2s cubic-bezier(0.16,1,0.3,1) !important;
    }

    @media (prefers-reduced-motion:reduce) {
      .vh-inner, .vr-fade-up, .vr-fade-left, .vr-fade-right,
      .vr-fade-down, .vr-zoom-in, .vr-rotate, .vr-price-card,
      .hero-video-outer, .hero-desc, .hero-trust, .hero-btn-wrap {
        animation:none !important; opacity:1 !important; transform:none !important;
      }
    }
  `;
  document.head.appendChild(style);


  /* ══════════════════════════════════════
     HERO HEADING — WORD SLIDE UP
     Colors remain exactly as in HTML:
     .dim stays dim, .bright stays bright
  ══════════════════════════════════════ */
  function buildHeroAnimation() {
    const h = document.querySelector('.hero-h');
    if (!h) return;

    /* Walk child nodes, wrap each word in .vh-word > .vh-inner
       preserving the original span classes (.dim / .bright)     */
    const nodes = Array.from(h.childNodes);
    h.innerHTML = '';

    let wordIdx = 0;

    nodes.forEach(node => {

      if (node.nodeType === Node.TEXT_NODE) {
        /* Split plain text by spaces */
        node.textContent.split(/(\s+)/).forEach(part => {
          if (/^\s+$/.test(part)) {
            h.appendChild(document.createTextNode(part));
          } else if (part.length) {
            h.appendChild(makeWord(part, null, wordIdx++));
          }
        });

      } else if (node.nodeType === Node.ELEMENT_NODE) {

        if (node.tagName === 'BR') {
          h.appendChild(document.createElement('br'));
          return;
        }

        /* It's a span — keep its class (dim / bright) on the outer wrapper */
        const cls = node.className; /* 'dim' or 'bright' */
        const words = node.textContent.trim().split(/\s+/);
        words.forEach((word, wi) => {
          if (wi > 0) h.appendChild(document.createTextNode(' '));
          h.appendChild(makeWord(word, cls, wordIdx++));
        });
      }
    });

    /* Fire animations with stagger */
    h.querySelectorAll('.vh-inner').forEach((inner, i) => {
      inner.style.animationDelay = (0.15 + i * 0.1) + 's';
      /* Small push so browser registers the element before animating */
      requestAnimationFrame(() => requestAnimationFrame(() => inner.classList.add('vh-go')));
    });
  }

  function makeWord(text, spanClass, idx) {
    const outer = document.createElement('span');
    outer.className = 'vh-word' + (spanClass ? ' ' + spanClass : '');

    const inner = document.createElement('span');
    inner.className = 'vh-inner';
    inner.textContent = text;

    outer.appendChild(inner);
    return outer;
  }

  /* Run after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildHeroAnimation);
  } else {
    buildHeroAnimation();
  }

  /* Also animate hero desc / trust / btn */
  function animateHeroRest() {
    const desc = document.querySelector('.hero-desc');
    const trust = document.querySelector('.hero-trust');
    const btnWrap = document.querySelector('.hero-content > div[style]');

    [desc, trust, btnWrap].forEach(el => {
      if (el) {
        el.classList.add('vr-visible');
      }
    });
  }
  setTimeout(animateHeroRest, 200);


  /* ══════════════════════════════════════
     SCROLL PROGRESS BAR
  ══════════════════════════════════════ */
  const bar = document.createElement('div');
  bar.id = 'vr-progress';
  document.body.prepend(bar);
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / max * 100).toFixed(2) + '%';
  }, { passive: true });


  /* ══════════════════════════════════════
     CURSOR GLOW
  ══════════════════════════════════════ */
  if (window.matchMedia('(pointer:fine)').matches) {
    const cur = document.createElement('div');
    cur.id = 'vr-cursor';
    document.body.appendChild(cur);
    let mx=0, my=0, cx=0, cy=0;
    document.addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; }, { passive:true });
    (function loop() {
      cx += (mx-cx)*0.1; cy += (my-cy)*0.1;
      cur.style.left = cx+'px'; cur.style.top = cy+'px';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a,button,.faq-q,.tab-btn,.video-card,.pr-card').forEach(el => {
      el.addEventListener('mouseenter', () => cur.classList.add('hover'));
      el.addEventListener('mouseleave', () => cur.classList.remove('hover'));
    });
  }


  /* ══════════════════════════════════════
     ASSIGN SCROLL REVEAL CLASSES
  ══════════════════════════════════════ */
  document.querySelectorAll('.eyebrow,.section-eyebrow,.pr-tag,.adv-badge').forEach(el => el.classList.add('vr-fade-down'));
  document.querySelectorAll('.section-heading,.bs-h,.adv-title,.sp-title,.pr-h,.faq-heading,.bk-title,.section-h').forEach(el => el.classList.add('vr-fade-up'));
  document.querySelectorAll('.section-sub,.adv-sub,.sp-sub,.pr-sub,.faq-sub,.bk-sub,.step-p').forEach(el => el.classList.add('vr-fade-up'));
  document.querySelectorAll('.cta-wrap,.step-highlight,.step-stats,.pf-label,.pf-title').forEach(el => el.classList.add('vr-fade-up'));
  document.querySelectorAll('.float-tag').forEach((el,i) => el.classList.add('vr-zoom-in','vr-delay-'+(i%4+1)));
  document.querySelectorAll('.bs-stat').forEach((el,i) => el.classList.add('vr-zoom-in','vr-delay-'+(i+1)));
  document.querySelectorAll('.card').forEach((el,i) => el.classList.add('vr-fade-up','vr-delay-'+Math.min(i%5+1,5)));
  document.querySelectorAll('.video-card').forEach((el,i) => el.classList.add('vr-zoom-in','vr-delay-'+Math.min(i%4+1,4)));
  document.querySelectorAll('.step-content').forEach((el,i) => el.classList.add(i%2===0?'vr-fade-left':'vr-fade-right'));
  document.querySelectorAll('.step-visual').forEach((el,i) => el.classList.add(i%2===0?'vr-fade-right':'vr-fade-left'));
  document.querySelectorAll('.step-num').forEach(el => el.classList.add('vr-zoom-in'));
  document.querySelectorAll('.adv-card-left').forEach(el => el.classList.add('vr-fade-left'));
  document.querySelectorAll('.adv-card-right').forEach(el => el.classList.add('vr-fade-right'));
  document.querySelectorAll('.sp-video-side').forEach(el => el.classList.add('vr-rotate'));
  document.querySelectorAll('.sp-card').forEach((el,i) => el.classList.add('vr-fade-up','vr-delay-'+Math.min(i+1,6)));
  document.querySelectorAll('.pr-card').forEach((el,i) => el.classList.add('vr-price-card','vr-delay-'+(i+1)));
  document.querySelectorAll('.guarantee').forEach(el => el.classList.add('vr-zoom-in','vr-delay-2'));
  document.querySelectorAll('.faq-item').forEach((el,i) => el.classList.add('vr-fade-up','vr-delay-'+Math.min(i+1,6)));
  document.querySelectorAll('.faq-left').forEach(el => el.classList.add('vr-fade-left'));
  document.querySelectorAll('.trust-badge').forEach((el,i) => el.classList.add('vr-zoom-in','vr-delay-'+(i+1)));
  document.querySelectorAll('.bk-card-wrap').forEach(el => el.classList.add('vr-zoom-in','vr-delay-2'));
  document.querySelectorAll('.bk-eyebrow').forEach(el => el.classList.add('vr-fade-down'));


  /* ══════════════════════════════════════
     INTERSECTION OBSERVER
  ══════════════════════════════════════ */
  const ALL = ['vr-fade-up','vr-fade-down','vr-fade-left','vr-fade-right','vr-zoom-in','vr-rotate','vr-price-card'];
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vr-visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  ALL.forEach(cls => document.querySelectorAll('.'+cls).forEach(el => io.observe(el)));


  /* ══════════════════════════════════════
     ANIMATED COUNTERS
  ══════════════════════════════════════ */
  const cntIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      if (el._done) return; el._done = true;
      const target = +el.dataset.target, dur = 1800, t0 = performance.now();
      (function tick(now) {
        const p = Math.min((now-t0)/dur,1), ease = 1-Math.pow(1-p,4);
        el.textContent = Math.round(ease*target);
        if (p<1) requestAnimationFrame(tick);
        else { el.textContent=target; el.closest('.bs-stat')?.classList.add('vr-stat-glow'); }
      })(performance.now());
      cntIO.unobserve(el);
    });
  }, { threshold:0.5 });
  document.querySelectorAll('.stat-counter[data-target]').forEach(el => cntIO.observe(el));


  /* ══════════════════════════════════════
     3D TILT
  ══════════════════════════════════════ */
  function tilt(sel, n) {
    document.querySelectorAll(sel).forEach(c => {
      c.addEventListener('mousemove', e => {
        const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
        c.style.transform = `perspective(900px) rotateY(${x*n}deg) rotateX(${-y*n}deg) translateZ(10px)`;
      });
      c.addEventListener('mouseleave', () => c.style.transform='');
    });
  }
  tilt('.adv-card', 8);
  tilt('.step-visual > div', 12);
  tilt('.video-card', 5);

  document.querySelectorAll('.pr-card').forEach(c => {
    c.addEventListener('mousemove', e => {
      const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      c.style.transform = `perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-10px) scale(1.03)`;
      c.style.boxShadow = `${-x*22}px ${-y*22}px 60px rgba(108,53,222,0.28)`;
    });
    c.addEventListener('mouseleave', () => { c.style.transform=''; c.style.boxShadow=''; });
  });


  /* ══════════════════════════════════════
     MAGNETIC BUTTONS
  ══════════════════════════════════════ */
  function magnet(sel, s) {
    document.querySelectorAll(sel).forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r=btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX-r.left-r.width/2)*s}px,${(e.clientY-r.top-r.height/2)*s}px)`;
      });
      btn.addEventListener('mouseleave', () => btn.style.transform='');
    });
  }
  magnet('.hero-btn,.nav-btn', 0.22);
  magnet('.pr-btn,.faq-cta-btn', 0.18);


  /* ══════════════════════════════════════
     PARALLAX
  ══════════════════════════════════════ */
  const pEls = [
    { el:document.querySelector('.bg-glow-r'), f:0.1 },
    { el:document.querySelector('.bg-glow-l'), f:-0.1 },
  ].filter(x=>x.el);
  let pt=false;
  window.addEventListener('scroll', () => {
    if (!pt) {
      requestAnimationFrame(() => {
        const sy=window.scrollY;
        pEls.forEach(({el,f})=>el.style.transform=`translateY(${sy*f}px)`);
        pt=false;
      });
      pt=true;
    }
  }, { passive:true });


  /* ══════════════════════════════════════
     NAV GLASS ON SCROLL
  ══════════════════════════════════════ */
  const nav = document.getElementById('mainNav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.style.background     = 'rgba(13,15,36,0.85)';
        nav.style.backdropFilter = 'blur(18px) saturate(1.5)';
        nav.style.webkitBackdropFilter = 'blur(18px) saturate(1.5)';
        nav.style.borderBottom   = '1px solid rgba(108,53,222,0.18)';
        nav.style.boxShadow      = '0 4px 32px rgba(0,0,0,0.28)';
      } else {
        nav.style.background = nav.style.backdropFilter =
        nav.style.webkitBackdropFilter = nav.style.borderBottom = nav.style.boxShadow = '';
      }
    }, { passive:true });
  }


  /* ══════════════════════════════════════
     UNDERLINE DRAW (.highlight / .accent)
  ══════════════════════════════════════ */
  document.querySelectorAll('.highlight,.accent').forEach(el => {
    el.classList.add('vr-ul');
    const ulIO = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { el.classList.add('vr-ul-on'); ulIO.unobserve(el); }
      });
    }, { threshold:0.8 });
    ulIO.observe(el);
  });


  /* ══════════════════════════════════════
     STEP CIRCLE POP
  ══════════════════════════════════════ */
  const cIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('vr-circle-pop'); cIO.unobserve(e.target); }
    });
  }, { threshold:0.6 });
  document.querySelectorAll('.step-circle').forEach(c => cIO.observe(c));


  /* ══════════════════════════════════════
     SMOOTH ANCHOR SCROLL
  ══════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const el = document.getElementById(a.getAttribute('href').slice(1));
      if (!el) return;
      e.preventDefault();
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior:'smooth' });
    });
  });


  /* ══════════════════════════════════════
     PORTFOLIO TAB STAGGER
  ══════════════════════════════════════ */
  const orig = window.showTab;
  if (orig) {
    window.showTab = function(cat) {
      orig(cat);
      setTimeout(() => {
        document.querySelectorAll('.video-card.active').forEach((el,i) => {
          el.style.opacity='0'; el.style.transform='translateY(28px) scale(0.94)';
          setTimeout(() => {
            el.style.transition='opacity 0.45s ease,transform 0.45s cubic-bezier(0.16,1,0.3,1)';
            el.style.opacity='1'; el.style.transform='';
          }, i*65);
        });
      }, 10);
    };
  }


})();

