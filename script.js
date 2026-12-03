/* ==========================================================================
   MUHAMMED AYMAN & N — WEDDING INVITATION SCRIPT (ARABIC)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. COUNTDOWN TIMER (حتى 27 ديسمبر 2026 الساعة 6:00 مساءً)
     ------------------------------------------------------------------------ */
  const weddingDate = new Date('2026-12-27T18:00:00').getTime();

  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-mins');
  const secsEl = document.getElementById('cd-secs');

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
      if (daysEl) daysEl.textContent = '00';
      if (hoursEl) hoursEl.textContent = '00';
      if (minsEl) minsEl.textContent = '00';
      if (secsEl) secsEl.textContent = '00';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minsEl) minsEl.textContent = String(minutes).padStart(2, '0');
    if (secsEl) secsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------------
     2. SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     3. BACKGROUND MUSIC VINYL CONTROL
     ------------------------------------------------------------------------ */
  const musicBtn = document.getElementById('music-toggle-btn');
  const bgMusic = document.getElementById('bg-music');
  const vinylDisc = document.getElementById('vinyl-disc');
  const eqBadge = document.getElementById('equalizer-badge');

  if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', () => {
      if (bgMusic.paused) {
        bgMusic.volume = 0.75;
        bgMusic
          .play()
          .then(() => {
            if (vinylDisc) vinylDisc.classList.add('is-spinning');
            if (eqBadge) eqBadge.classList.add('is-playing');
          })
          .catch(() => {});
      } else {
        bgMusic.pause();
        if (vinylDisc) vinylDisc.classList.remove('is-spinning');
        if (eqBadge) eqBadge.classList.remove('is-playing');
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. GUIDED AUTO-SCROLL CONTROL
     ------------------------------------------------------------------------ */
  const autoScrollBtn = document.getElementById('auto-scroll-btn');
  const playIcon = document.getElementById('scroll-play-icon');
  const pauseIcon = document.getElementById('scroll-pause-icon');

  let isAutoScrolling = false;
  let scrollAnimationId = null;

  function stepAutoScroll() {
    if (!isAutoScrolling) return;

    window.scrollBy(0, 1);

    const reachedBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

    if (reachedBottom) {
      stopAutoScroll();
      return;
    }

    scrollAnimationId = requestAnimationFrame(stepAutoScroll);
  }

  function startAutoScroll() {
    if (isAutoScrolling) return;
    isAutoScrolling = true;
    if (playIcon) playIcon.classList.add('is-hidden');
    if (pauseIcon) pauseIcon.classList.remove('is-hidden');
    scrollAnimationId = requestAnimationFrame(stepAutoScroll);
  }

  function stopAutoScroll() {
    isAutoScrolling = false;
    if (scrollAnimationId) {
      cancelAnimationFrame(scrollAnimationId);
      scrollAnimationId = null;
    }
    if (playIcon) playIcon.classList.remove('is-hidden');
    if (pauseIcon) pauseIcon.classList.add('is-hidden');
  }

  if (autoScrollBtn) {
    autoScrollBtn.addEventListener('click', () => {
      if (isAutoScrolling) {
        stopAutoScroll();
      } else {
        startAutoScroll();
      }
    });
  }

  ['wheel', 'touchstart', 'keydown'].forEach((evtName) => {
    window.addEventListener(
      evtName,
      () => {
        if (isAutoScrolling) stopAutoScroll();
      },
      { passive: true }
    );
  });

  /* ------------------------------------------------------------------------
     5. RSVP & WISHES FORM
     ------------------------------------------------------------------------ */
  const rsvpForm = document.getElementById('rsvp-form');
  const nameInput = document.getElementById('guest-name');
  const messageInput = document.getElementById('guest-message');
  const feedbackEl = document.getElementById('form-feedback');
  const wishesFeed = document.getElementById('wishes-feed');

  const STORAGE_KEY = 'muhammed_n_wedding_wishes_ar';

  function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function renderWish(wish) {
    if (!wishesFeed) return;

    const item = document.createElement('div');
    item.className = 'wish-item';
    item.innerHTML = `
      <div class="wish-header">
        <span class="wish-author">${escapeHTML(wish.name)}</span>
        <span class="wish-badge">${escapeHTML(wish.attending)}</span>
      </div>
      <p class="wish-body">${escapeHTML(wish.message)}</p>
    `;
    wishesFeed.prepend(item);
  }

  function loadSavedWishes() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      saved.forEach((wish) => renderWish(wish));
    } catch (e) {}
  }

  loadSavedWishes();

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const guestName = nameInput ? nameInput.value.trim() : '';
      const guestMessage = messageInput ? messageInput.value.trim() : '';
      const attendingRadio = rsvpForm.querySelector('input[name="attending"]:checked');
      const attendingValue = attendingRadio ? attendingRadio.value : 'نعم، سأكون حاضراً بإذن الله';

      if (!guestName || !guestMessage) {
        if (feedbackEl) {
          feedbackEl.style.color = '#a83c3c';
          feedbackEl.textContent = 'يرجى كتابة الاسم ورسالة التهنئة أولاً.';
        }
        return;
      }

      const newWish = {
        name: guestName,
        attending: attendingValue,
        message: guestMessage,
        date: new Date().toISOString()
      };

      renderWish(newWish);

      try {
        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        existing.push(newWish);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
      } catch (err) {}

      if (feedbackEl) {
        feedbackEl.style.color = '#2e7d32';
        feedbackEl.textContent = 'شكراً لك! تم إرسال تهنئتك بنجاح ✨';
      }

      rsvpForm.reset();

      setTimeout(() => {
        if (feedbackEl) feedbackEl.textContent = '';
      }, 4000);
    });
  }
});