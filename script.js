gsap.registerPlugin(ScrollTrigger);

const cursor = document.querySelector('.cursor-glow');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let currentX = mouseX;
let currentY = mouseY;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  currentX += (mouseX - currentX) * 0.08;
  currentY += (mouseY - currentY) * 0.08;

  cursor.style.left = currentX + 'px';
  cursor.style.top = currentY + 'px';

  requestAnimationFrame(animateCursor);
}

animateCursor();

gsap.from('.navbar', {
  y: -80,
  opacity: 0,
  duration: 1.2,
  ease: 'power3.out'
});

gsap.from('.hero-tag', {
  opacity: 0,
  y: 40,
  filter: 'blur(10px)',
  duration: 1,
  delay: 0.3
});

gsap.from('.hero-title', {
  opacity: 0,
  y: 80,
  filter: 'blur(18px)',
  duration: 1.4,
  delay: 0.5,
  ease: 'power3.out'
});

gsap.from('.hero-description', {
  opacity: 0,
  y: 40,
  filter: 'blur(10px)',
  duration: 1,
  delay: 0.9
});

document.querySelectorAll('.section-header, .service-card, .compare-card, .metric-card, .process-step, .contact-btn')
.forEach((el) => {

  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: 'top 85%',
    },

    opacity: 0,
    y: 60,
    duration: 1,
    ease: 'power3.out'
  });

});

gsap.to('.glow-1', {
  x: 100,
  y: 60,
  duration: 8,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});

gsap.to('.glow-2', {
  x: -80,
  y: -40,
  duration: 10,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut'
});

document.querySelectorAll('.service-card').forEach((card) => {

  card.addEventListener('mousemove', (e) => {

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    card.style.background = `
      radial-gradient(circle at ${x}px ${y}px,
      rgba(255,44,44,0.12),
      #0d0d0d 45%)
    `;

  });

  card.addEventListener('mouseleave', () => {
    card.style.background = '#0d0d0d';
  });

});

gsap.to('.hero-content', {
  y: -40,
  ease: 'none',
  scrollTrigger: {
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true
  }
});