/* ============================================
   ACTOR PORTFOLIO — script.js
   ============================================ */

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  mobileMenuBtn.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    mobileMenuBtn.textContent = '☰';
  });
});

// ============================================
// LIGHTBOX
// ============================================
function openLightbox(el) {
  const img = el.querySelector('img');
  if (!img) return;
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

// ============================================
// SCROLL REVEAL ANIMATION
// ============================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// ============================================
// DYNAMIC YEAR
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// SMOOTH SCROLL (Safari fallback)
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ============================================
// REEL THUMBNAIL SWITCHER
// ============================================
const mainReel = document.getElementById('mainReel');
const reelThumbs = document.querySelectorAll('.reel-thumb');

reelThumbs.forEach(thumb => {
  thumb.addEventListener('click', () => {
    const newSrc = thumb.getAttribute('data-src');
    if (!newSrc || !mainReel) return;

    // Swap the video
    mainReel.src = newSrc;

    // Update active state
    reelThumbs.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});