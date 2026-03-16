/* global state */
const SLIDES       = Array.from(document.querySelectorAll('.slide'));
const DOTS         = Array.from(document.querySelectorAll('.dot'));
const THUMBS       = Array.from(document.querySelectorAll('.thumb'));
const progressFill = document.getElementById('progressFill');
const currentSlideEl = document.getElementById('currentSlide');
const AUTO_PLAY_INTERVAL = 6000; // ms between auto-advances

let current  = 0;
let timer    = null;
let isPaused = false;

/* ── helpers ── */
function pad(n) {
  return String(n + 1).padStart(2, '0');
}

function setSlide(index) {
  SLIDES[current].classList.remove('active');
  DOTS[current].classList.remove('active');
  DOTS[current].setAttribute('aria-selected', 'false');
  THUMBS[current].classList.remove('active');

  current = (index + SLIDES.length) % SLIDES.length;

  SLIDES[current].classList.add('active');
  DOTS[current].classList.add('active');
  DOTS[current].setAttribute('aria-selected', 'true');
  THUMBS[current].classList.add('active');
  currentSlideEl.textContent = pad(current);

  resetProgress();
}

/* ── progress bar ── */
function resetProgress() {
  progressFill.style.transition = 'none';
  progressFill.style.width = '0%';

  // Allow the browser to apply the reset before restarting the animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      progressFill.style.transition = `width ${AUTO_PLAY_INTERVAL}ms linear`;
      progressFill.style.width = '100%';
    });
  });
}

/* ── auto-play ── */
function startAutoPlay() {
  stopAutoPlay();
  resetProgress();
  timer = setInterval(() => {
    setSlide(current + 1);
  }, AUTO_PLAY_INTERVAL);
}

function stopAutoPlay() {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  progressFill.style.transition = 'none';
}

/* ── event listeners ── */
document.getElementById('nextBtn').addEventListener('click', () => {
  setSlide(current + 1);
  startAutoPlay();
});

document.getElementById('prevBtn').addEventListener('click', () => {
  setSlide(current - 1);
  startAutoPlay();
});

DOTS.forEach((dot) => {
  dot.addEventListener('click', () => {
    setSlide(parseInt(dot.dataset.index, 10));
    startAutoPlay();
  });
});

THUMBS.forEach((thumb) => {
  thumb.addEventListener('click', () => {
    setSlide(parseInt(thumb.dataset.index, 10));
    startAutoPlay();
  });
});

/* ── pause on hover ── */
const slider = document.querySelector('.slider');

slider.addEventListener('mouseenter', () => {
  isPaused = true;
  stopAutoPlay();
  progressFill.style.transition = 'none'; // freeze bar visually
});

slider.addEventListener('mouseleave', () => {
  isPaused = false;
  startAutoPlay();
});

/* ── keyboard navigation ── */
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    setSlide(current + 1);
    startAutoPlay();
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    setSlide(current - 1);
    startAutoPlay();
  }
});

/* ── touch / swipe support ── */
let touchStartX = 0;
let touchStartY = 0;

slider.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
}, { passive: true });

slider.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  // Only handle horizontal swipes where horizontal movement dominates
  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) {
    if (dx < 0) {
      setSlide(current + 1);
    } else {
      setSlide(current - 1);
    }
    startAutoPlay();
  }
}, { passive: true });

/* ── mobile nav toggle ── */
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
  navToggle.setAttribute(
    'aria-expanded',
    navLinks.classList.contains('open').toString()
  );
});

// Close nav when a link is clicked
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ── navbar scroll effect ── */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ── init ── */
startAutoPlay();
