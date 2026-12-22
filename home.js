/*
 * home.js — show reel modal + in-view card loops for the home page.
 * The reel file path is read from the href of #play-reel in index.html,
 * so it only needs changing in that one place.
 */
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── Show reel modal ─────────────────────────────────
  const playBtn = document.getElementById('play-reel');
  const modal = document.getElementById('reel-modal');
  const video = document.getElementById('reel-video');
  const closeBtn = document.getElementById('reel-close');

  if (playBtn && modal && video && typeof modal.showModal === 'function') {
    const open = (event) => {
      event.preventDefault();
      const src = playBtn.getAttribute('href');
      if (video.getAttribute('src') !== src) video.setAttribute('src', src);
      modal.showModal();
      video.currentTime = 0;
      video.muted = false;
      video.play().catch(() => { /* controls are visible; user can press play */ });
    };
    const close = () => {
      video.pause();
      if (modal.open) modal.close();
    };
    playBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', close);
    modal.addEventListener('close', () => video.pause());
    modal.addEventListener('click', (event) => {
      if (event.target === modal) close();
    });
  }
  // Without <dialog> support or JS, the button is a plain link to the mp4.

  // ── Hero plate: respect reduced motion, run the slate timecode ──
  const heroLoop = document.querySelector('.hero-bay__loop');
  const tc = document.getElementById('hero-tc');
  if (heroLoop && reduced) {
    heroLoop.removeAttribute('autoplay');
    heroLoop.pause();
  }
  if (heroLoop && tc && !reduced) {
    const pad = (n) => String(n).padStart(2, '0');
    let loops = 0;
    let last = 0;
    const tick = () => {
      const t = heroLoop.currentTime;
      if (t < last) loops += 1; // the plate looped; keep counting up like a record deck
      last = t;
      const total = loops * (heroLoop.duration || 7) + t;
      const s = Math.floor(total);
      tc.textContent = `01:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(Math.floor((total % 1) * 30))}`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // ── Testimonials: one quote at a time, fading. Pauses on hover or focus; all show at once for reduced motion (CSS). ──
  const quoteLoop = document.querySelector('.quote-loop');
  if (quoteLoop && !reduced) {
    const items = quoteLoop.querySelectorAll('.quote-loop__item');
    let i = 0;
    let paused = false;
    ['mouseenter', 'focusin'].forEach((e) => quoteLoop.addEventListener(e, () => { paused = true; }));
    ['mouseleave', 'focusout'].forEach((e) => quoteLoop.addEventListener(e, () => { paused = false; }));
    setInterval(() => {
      if (paused || document.hidden || items.length < 2) return;
      items[i].classList.remove('is-on');
      i = (i + 1) % items.length;
      items[i].classList.add('is-on');
    }, 6500);
  }

  // ── Reel wall: each column loops forever. Scroll, drag (mouse) or swipe; slow drift until touched. ──
  const wall = document.querySelector('[data-wall]');
  if (wall) {
    const cols = [...wall.querySelectorAll('.wall__col')];
    if (window.matchMedia('(max-width: 720px)').matches && cols.length > 2) {
      // phones show two columns: share the third column's reels between them
      [...cols[2].querySelectorAll('.wall__tile')].forEach((t, k) => cols[k % 2].firstElementChild.appendChild(t));
      cols.pop().remove();
    }
    const tileObserver = reduced || !('IntersectionObserver' in window) ? null : new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) {
          if (!v.src) v.src = v.dataset.src;
          v.play().catch(() => {});
        } else if (v.src) v.pause();
      });
    }, { threshold: 0.5 });
    // A column scrolls with the wheel or a finger only after a click or tap, so the page never gets stuck.
    let active = null; let idle = 0;
    const deactivate = () => { if (active) active.classList.remove('is-active'); active = null; };
    const activate = (col) => {
      if (active !== col) { deactivate(); active = col; col.classList.add('is-active'); }
      clearTimeout(idle); idle = setTimeout(deactivate, 8000);
    };
    document.addEventListener('pointerdown', (e) => { if (active && !active.contains(e.target)) deactivate(); });
    ['wheel', 'touchmove'].forEach((ev) => wall.addEventListener(ev, () => { if (active) { clearTimeout(idle); idle = setTimeout(deactivate, 8000); } }, { passive: true }));
    cols.forEach((col, ci) => {
      const set = col.firstElementChild;
      col.append(set.cloneNode(true), set.cloneNode(true)); // three copies: the middle one is "home"
      col.querySelectorAll('video').forEach((v) => tileObserver && tileObserver.observe(v));
      const span = () => set.offsetHeight;
      const wrap = () => {
        const h = span();
        if (!h) return;
        if (col.scrollTop < h * 0.5) col.scrollTop += h;
        else if (col.scrollTop > h * 1.5) col.scrollTop -= h;
      };
      requestAnimationFrame(() => { col.scrollTop = span() + ci * 137; });
      col.addEventListener('scroll', wrap, { passive: true });
      // mouse drag
      let drag = null;
      col.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse') return;
        drag = { y: e.clientY, top: col.scrollTop }; col.classList.add('is-dragging'); col.setPointerCapture(e.pointerId);
      });
      col.addEventListener('pointermove', (e) => {
        if (!drag) return;
        col.scrollTop = drag.top - (e.clientY - drag.y);
        const before = col.scrollTop; wrap(); drag.top += col.scrollTop - before; // keep the drag anchored across a wrap
      });
      const end = () => {
        const moved = drag && Math.abs(col.scrollTop - drag.top) > 6;
        drag = null; col.classList.remove('is-dragging');
        if (!moved) activate(col);
      };
      col.addEventListener('pointerup', end); col.addEventListener('pointercancel', () => { drag = null; col.classList.remove('is-dragging'); });
      col.addEventListener('click', (e) => { if (e.pointerType !== 'mouse') activate(col); });
      col.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(col); } });
      // slow drift, paused while the person is using the column
      if (reduced) return;
      let idleUntil = 0; let acc = 0; let hover = false;
      const hold = () => { idleUntil = performance.now() + 2500; };
      ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((ev) => col.addEventListener(ev, hold, { passive: true }));
      col.addEventListener('mouseenter', () => { hover = true; });
      col.addEventListener('mouseleave', () => { hover = false; });
      const dir = ci % 2 ? -1 : 1;
      const step = () => {
        if (!hover && !drag && performance.now() > idleUntil && !document.hidden) {
          acc += 0.35 * dir;
          const whole = Math.trunc(acc);
          if (whole) { col.scrollTop += whole; acc -= whole; }
        }
        wrap(); // also checked here, in case the browser skips scroll events
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  // ── Card loops: load and play only while on screen ──
  const cardVideos = document.querySelectorAll('.wcard__media video[data-src], .motion__media video[data-src]');
  if (reduced || !cardVideos.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const v = entry.target;
      if (entry.isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        v.play().then(() => v.classList.add('is-playing')).catch(() => {});
      } else if (v.src) {
        v.pause();
      }
    });
  }, { threshold: 0.35 });

  cardVideos.forEach((v) => observer.observe(v));
})();
