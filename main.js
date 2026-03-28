/* ═══════════════════════════════════════════════
   ODYSSEY — Interactive Storytelling Website
   main.js — All interactivity & animations
   ═══════════════════════════════════════════════

   Modules:
     1. Starfield      — Canvas star & shooting star animation
     2. Cursor         — Custom magnetic cursor
     3. ScrollProgress — Progress bar + nav chapter label
     4. ScrollReveal   — Intersection Observer reveal system
     5. Parallax       — Orb & hero parallax on scroll
     6. Counter        — Animated number count-up
     7. PlanetTilt     — Mouse-reactive planet lighting
     8. GlowWords      — Word-split hover glow on titles
   ═══════════════════════════════════════════════ */

/* ═══════════ 1. STARFIELD ═══════════ */
const Starfield = (() => {
  const canvas = document.getElementById('starfield');
  const ctx    = canvas.getContext('2d');
  let stars = [], shootingStars = [], frame = 0;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < 280; i++) {
      stars.push({
        x:     Math.random() * canvas.width,
        y:     Math.random() * canvas.height,
        r:     Math.random() * 1.5 + 0.3,
        alpha: Math.random(),
        speed: Math.random() * 0.005 + 0.001,
        phase: Math.random() * Math.PI * 2,
        color: Math.random() > 0.8
          ? `hsl(${180 + Math.random() * 40}, 80%, 80%)`
          : `hsl(220, 30%, 90%)`
      });
    }
  }

  function spawnShootingStar() {
    shootingStars.push({
      x:     Math.random() * canvas.width * 0.7,
      y:     Math.random() * canvas.height * 0.4,
      len:   Math.random() * 150 + 80,
      speed: Math.random() * 8 + 6,
      alpha: 1,
      angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    frame++;

    // Twinkling stars
    for (const s of stars) {
      const a = Math.sin(frame * s.speed + s.phase) * 0.4 + 0.6;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle  = s.color;
      ctx.globalAlpha = s.alpha * a;
      ctx.fill();
    }

    // Shooting stars
    shootingStars = shootingStars.filter(s => s.alpha > 0);
    for (const s of shootingStars) {
      ctx.save();
      ctx.globalAlpha = s.alpha;

      const grd = ctx.createLinearGradient(
        s.x, s.y,
        s.x - Math.cos(s.angle) * s.len,
        s.y - Math.sin(s.angle) * s.len
      );
      grd.addColorStop(0, 'rgba(100,255,218,0.9)');
      grd.addColorStop(1, 'transparent');

      ctx.strokeStyle = grd;
      ctx.lineWidth   = 1.5;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(
        s.x - Math.cos(s.angle) * s.len,
        s.y - Math.sin(s.angle) * s.len
      );
      ctx.stroke();
      ctx.restore();

      s.x     += Math.cos(s.angle) * s.speed;
      s.y     += Math.sin(s.angle) * s.speed;
      s.alpha -= 0.018;
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  function init() {
    resize();
    initStars();
    animate();
    setInterval(spawnShootingStar, 3500);
    window.addEventListener('resize', () => { resize(); initStars(); });
  }

  return { init };
})();


/* ═══════════ 2. CURSOR ═══════════ */
const Cursor = (() => {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  let mx = -100, my = -100;
  let rx = -100, ry = -100;

  function trackMouse(e) {
    mx = e.clientX;
    my = e.clientY;
  }

  function animLoop() {
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';

    // Ring lags behind with lerp
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    requestAnimationFrame(animLoop);
  }

  function bindHoverTargets() {
    document.querySelectorAll('a, button, .void-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.width  = '20px';
        cursor.style.height = '20px';
        ring.style.width    = '60px';
        ring.style.height   = '60px';
        ring.style.borderColor = 'rgba(100,255,218,0.7)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.width  = '10px';
        cursor.style.height = '10px';
        ring.style.width    = '40px';
        ring.style.height   = '40px';
        ring.style.borderColor = 'rgba(100,255,218,0.4)';
      });
    });
  }

  function init() {
    document.addEventListener('mousemove', trackMouse);
    animLoop();
    bindHoverTargets();
  }

  return { init };
})();


/* ═══════════ 3. SCROLL PROGRESS ═══════════ */
const ScrollProgress = (() => {
  const bar        = document.getElementById('progress-bar');
  const navChapter = document.getElementById('nav-chapter');

  function update() {
    const total   = document.body.scrollHeight - window.innerHeight;
    const pct     = (window.scrollY / total) * 100;
    bar.style.width = pct + '%';

    // Update chapter label in nav
    const sections = document.querySelectorAll('[data-chapter]');
    let current = 'Prologue';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - window.innerHeight * 0.4) {
        current = s.dataset.chapter;
      }
    });
    navChapter.textContent = current;
  }

  function init() {
    window.addEventListener('scroll', update, { passive: true });
  }

  return { init };
})();


/* ═══════════ 4. SCROLL REVEAL ═══════════ */
const ScrollReveal = (() => {
  function init() {
    const els = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale'
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.12 });

    els.forEach(el => observer.observe(el));
  }

  return { init };
})();


/* ═══════════ 5. PARALLAX ═══════════ */
const Parallax = (() => {
  function updateOrbs() {
    document.querySelectorAll('[data-speed]').forEach(el => {
      const speed = parseFloat(el.dataset.speed);
      el.style.transform = `translateY(${window.scrollY * speed}px)`;
    });
  }

  function updateHero() {
    const hero     = document.getElementById('hero');
    const scrolled = window.scrollY;

    if (scrolled < window.innerHeight * 1.5) {
      const title = hero.querySelector('.hero-title');
      const sub   = hero.querySelector('.hero-subtitle');

      if (title) title.style.transform = `translateY(${scrolled * 0.35}px)`;
      if (sub)   sub.style.transform   = `translateY(${scrolled * 0.2}px)`;

      hero.style.opacity = 1 - scrolled / (window.innerHeight * 0.8);
    }
  }

  function init() {
    window.addEventListener('scroll', () => {
      updateOrbs();
      updateHero();
    }, { passive: true });
  }

  return { init };
})();


/* ═══════════ 6. COUNTER ═══════════ */
const Counter = (() => {
  const counterEl = document.getElementById('counter-num');
  let counted = false;

  function animCount(target, duration) {
    let current  = 0;
    const step   = target / (duration / 16);

    const tick = () => {
      current += step;
      if (current < target) {
        counterEl.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(tick);
      } else {
        counterEl.textContent = target.toLocaleString();
      }
    };
    tick();
  }

  function init() {
    if (!counterEl) return;

    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        animCount(4200, 2000);
      }
    }, { threshold: 0.4 });

    observer.observe(counterEl);
  }

  return { init };
})();


/* ═══════════ 7. PLANET TILT ═══════════ */
const PlanetTilt = (() => {
  function init() {
    const planet = document.querySelector('.planet');
    if (!planet) return;

    document.addEventListener('mousemove', e => {
      const cx = window.innerWidth  / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx * 8;
      const dy = (e.clientY - cy) / cy * 8;

      planet.style.boxShadow = `
        inset ${-dx - 30}px ${-dy - 20}px 60px rgba(0,0,0,0.6),
        inset ${dx + 20}px  ${dy + 15}px  40px rgba(255,255,255,0.05),
        ${dx * 0.5}px ${dy * 0.5}px 80px rgba(100,200,255,0.2),
        0 0 120px rgba(100,200,255,0.08)
      `;
    });
  }

  return { init };
})();


/* ═══════════ 8. GLOW WORDS ═══════════ */
const GlowWords = (() => {
  function init() {
    document.querySelectorAll('.chapter-title').forEach(el => {
      const words = el.textContent.split(' ');
      if (words.length > 1) {
        el.innerHTML = words
          .map(w => `<span class="glow-word">${w}</span>`)
          .join(' ');
      }
    });
  }

  return { init };
})();


/* ═══════════ BOOT — initialise all modules ═══════════ */
document.addEventListener('DOMContentLoaded', () => {
  Starfield.init();
  Cursor.init();
  ScrollProgress.init();
  ScrollReveal.init();
  Parallax.init();
  Counter.init();
  PlanetTilt.init();
  GlowWords.init();
});
