/* ── NAV scroll ── */

  function toggleMenu() {
    document.getElementById('ham').classList.toggle('open');
    document.getElementById('mobileMenu').classList.toggle('open');
  }

  // Desktop active link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
      document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Close mobile menu on link click
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', function() {
      document.getElementById('ham').classList.remove('open');
      document.getElementById('mobileMenu').classList.remove('open');
    });
  });


  /* ── Parallax on scroll ── */
  const videoOuter = document.getElementById('videoOuter');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        const shift = scrollY * 0.12;
        videoOuter.style.transform = `translateY(${shift}px)`;
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ── Video controls ── */
  const vid = document.getElementById('heroVid');
  const vFill = document.getElementById('vFill');
  const vTime = document.getElementById('vTime');
  const vIco = document.getElementById('vIco');

  function togglePlay() {
    vid.paused ? vid.play() : vid.pause();
  }

  vid.addEventListener('play', () => {
    vIco.style.cssText = 'width:8px;height:10px;border-left:3px solid #fff;border-right:3px solid #fff;margin:0 1px;border-radius:1px;box-sizing:border-box;';
  });
  vid.addEventListener('pause', () => {
    vIco.style.cssText = 'width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent;border-left:10px solid #fff;margin-left:2px;';
  });

  vid.addEventListener('timeupdate', () => {
    if (vid.duration) {
      vFill.style.width = (vid.currentTime / vid.duration * 100) + '%';
      const m = Math.floor(vid.currentTime / 60);
      const s = String(Math.floor(vid.currentTime % 60)).padStart(2, '0');
      vTime.textContent = m + ':' + s;
    }
  });

  function seekTo(e) {
    const bar = document.getElementById('vBar');
    vid.currentTime = (e.offsetX / bar.offsetWidth) * vid.duration;
  }

  function toggleMute() { vid.muted = !vid.muted; }
  function goFullscreen() { vid.requestFullscreen && vid.requestFullscreen(); }



  //  BRANDING STATS SECTION  logic start

  // Counter animation
  const counters = document.querySelectorAll('.stat-counter');
  let started = false;

  function startCounters() {
    if (started) return;
    started = true;
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 1800;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = Math.floor(current);
        }
      }, duration / steps);
    });
  }

  // Scroll color change
  const stats = document.querySelectorAll('.bs-stat');
  const heading = document.querySelector('.bs-h');
  const tags = document.querySelectorAll('.float-tag');
  const section = document.querySelector('.branding-stats-wrapper');

  function onScroll() {
    const scrollY = window.scrollY;
    const winH = window.innerHeight;

    const rect = section.getBoundingClientRect();
    const inView = rect.top < winH * 0.8 && rect.bottom > 0;

    if (inView) {
      startCounters();
      heading.classList.add('lit');
      tags.forEach(tag => tag.classList.add('glowing'));
      const progress = Math.max(0, Math.min(1, (winH - rect.top) / (winH + rect.height)));
      stats.forEach((stat, i) => {
        const threshold = (i + 1) / (stats.length + 1);
        if (progress >= threshold) {
          stat.classList.add('active');
        } else {
          stat.classList.remove('active');
        }
      });
    } else {
      heading.classList.remove('lit');
      tags.forEach(tag => tag.classList.remove('glowing'));
      stats.forEach(stat => stat.classList.remove('active'));
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  //  BRANDING STATS SECTION  logic end


  // ── SERVICE SLIDER ──

(function () {
  function initRow(rowId, direction) {
    const track = document.getElementById(rowId);
    if (!track) return;
    const cards = track.querySelectorAll('.card');
    const half  = cards.length / 2;
    const gap   = parseFloat(getComputedStyle(track).gap) || 18;
    let dist = 0;
    for (let i = 0; i < half; i++) dist += cards[i].offsetWidth + gap;

    let kf = document.getElementById('__kf_' + rowId);
    if (!kf) { kf = document.createElement('style'); kf.id = '__kf_' + rowId; document.head.appendChild(kf); }

    if (direction === 'ltr') {
      kf.textContent = `@keyframes loopLeft { 0% { transform: translateX(0); } 100% { transform: translateX(-${dist}px); } }`;
    } else {
      kf.textContent = `@keyframes loopRight { 0% { transform: translateX(-${dist}px); } 100% { transform: translateX(0); } }`;
    }

    track.style.animation = 'none';
    void track.offsetWidth;
    track.style.animation = '';
  }

  function init() {
    initRow('row1', 'ltr');
    initRow('row2', 'rtl');
  }

  if (document.readyState === 'complete') init();
  else window.addEventListener('load', init);

  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(init, 150); });
})();



  // review video logic
  (function () {
    var vid2    = document.getElementById('spVideo');
    var wrap    = document.getElementById('spVideoWrap');
    var playBtn = document.getElementById('spPlayBtn');

    wrap.addEventListener('click', function () {
      if (vid2.paused) {
        vid2.muted = false;
        vid2.play();
      } else {
        vid2.pause();
      }
    });
    vid2.addEventListener('play',  function () { playBtn.classList.add('hidden'); });
    vid2.addEventListener('pause', function () { playBtn.classList.remove('hidden'); });

    // infinite scroll
    var track2 = document.getElementById('spTrack');
    var pos = 0;
    function autoScroll() {
      pos -= 0.5;
      if (Math.abs(pos) >= track2.scrollHeight / 2) pos = 0;
      track2.style.transform = 'translateY(' + pos + 'px)';
      requestAnimationFrame(autoScroll);
    }
    autoScroll();
  })();


  // portfolio logic
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.15 });
  document.querySelectorAll('.pf-header, .tabs, .video-grid').forEach(el => obs.observe(el));

  // tab filter
  const tabBtns = document.querySelectorAll('.tab-btn');
  const videoCards = document.querySelectorAll('.video-card');
  const grid = document.getElementById('videoGrid');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;

      grid.style.opacity = '0';
      grid.style.transform = 'translateY(10px)';
      grid.style.transition = 'opacity 0.2s ease, transform 0.2s ease';

      setTimeout(() => {
        document.querySelectorAll('.video-card video').forEach(v => { v.pause(); v.currentTime = 0; });
        document.querySelectorAll('.thumb-overlay').forEach(o => o.classList.remove('hidden'));
        videoCards.forEach(c => c.classList.toggle('active', c.dataset.cat === cat));
        grid.style.opacity = '1';
        grid.style.transform = 'translateY(0)';
      }, 200);
    });
  });

  function playVideo(overlay) {
    const card = overlay.closest('.video-card');
    const video = card.querySelector('video');
    overlay.classList.add('hidden');
    video.play();
  }


  // time line logic
  (function () {
    var tlFill   = document.getElementById('tlFill');
    var timeline = document.querySelector('.timeline');
    var tlSteps  = document.querySelectorAll('.step');
    var circles  = ['c1','c2','c3','c4','c5'].map(function(id){ return document.getElementById(id); });
    var isMobile = false;

    function checkMobile() {
      isMobile = window.innerWidth <= 900;
      tlSteps.forEach(function(step) {
        step.querySelectorAll('.step-content,.step-visual').forEach(function(el) {
          if (isMobile) { el.classList.add('mobile-fade'); }
          else { el.classList.remove('mobile-fade'); }
        });
      });
    }

    function updateFill() {
      var rect    = timeline.getBoundingClientRect();
      var totalH  = timeline.offsetHeight;
      var scrolled = Math.max(0, (window.innerHeight * 0.79) - rect.top);
      var px      = Math.min(totalH, scrolled);
      tlFill.style.height = px + 'px';
    }

    function checkSteps() {
      tlSteps.forEach(function(step, i) {
        var rect    = step.getBoundingClientRect();
        var visible = rect.top < window.innerHeight * 0.80 && rect.bottom > 0;
        step.querySelectorAll('.step-content,.step-visual').forEach(function(el) {
          el.classList.toggle('visible', visible);
        });
        if (circles[i]) circles[i].classList.toggle('active', visible);
      });
    }

    var tlTicking = false;
    window.addEventListener('scroll', function() {
      if (!tlTicking) {
        requestAnimationFrame(function() {
          updateFill();
          checkSteps();
          tlTicking = false;
        });
        tlTicking = true;
      }
    }, { passive: true });

    window.addEventListener('resize', function() {
      checkMobile();
      updateFill();
      checkSteps();
    });

    checkMobile();
    updateFill();
    checkSteps();

    // Thumbnail slider
    var thumbCur = 0;
    var thumbTotal = 2;

    window.goTo = function(n) {
      document.getElementById('s' + thumbCur).classList.remove('active');
      ['d0','d1'].forEach(function(id, i) { document.getElementById(id).classList.toggle('active', i === n % thumbTotal); });
      ['d0b','d1b'].forEach(function(id, i) { document.getElementById(id).classList.toggle('active', i === n % thumbTotal); });
      thumbCur = (n + thumbTotal) % thumbTotal;
      document.getElementById('s' + thumbCur).classList.add('active');
    };
    window.nextSlide = function() { goTo(thumbCur + 1); };
    window.prevSlide = function() { goTo(thumbCur - 1); };
    setInterval(window.nextSlide, 3200);
  })();


  // FAQ logic
  (function () {
    var items = document.querySelectorAll('.faq-item');
    items.forEach(function(item) {
      var body  = item.querySelector('.faq-body');
      var inner = item.querySelector('.faq-body-inner');
      body.style.height = '0px';

      item.querySelector('.faq-q').addEventListener('click', function() {
        var isOpen = item.classList.contains('is-open');
        items.forEach(function(it) {
          it.classList.remove('is-open');
          it.querySelector('.faq-body').style.height = '0px';
        });
        if (!isOpen) {
          item.classList.add('is-open');
          body.style.height = inner.offsetHeight + 'px';
        }
      });
    });
  })();