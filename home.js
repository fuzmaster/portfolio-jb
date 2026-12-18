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

  // ── Card loops: load and play only while on screen ──
  const cardVideos = document.querySelectorAll('.wcard__media video[data-src]');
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
