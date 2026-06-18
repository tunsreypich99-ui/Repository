/* ── JS STEP 1: Cursor glow follows mouse ── */
const glow = document.getElementById('glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top  = e.clientY + 'px';
});

/* ── JS STEP 2: Nav shrinks + scroll-top button appears on scroll ── */
const navbar    = document.getElementById('navbar');
const scrollTop = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 60;
  navbar.classList.toggle('scrolled', scrolled);
  scrollTop.classList.toggle('visible', window.scrollY > 400);
});

/* ── JS STEP 3: Scroll reveal — watches elements entering the viewport ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      /* stop watching once revealed */
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

/* attach observer to every .reveal element */
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ── JS STEP 4: Count-up animation for stats ── */
function countUp(el, target, suffix = '') {
  let count = 0;
  const step = Math.ceil(target / 40);           /* 40 frames */
  const timer = setInterval(() => {
    count = Math.min(count + step, target);
    el.textContent = count + suffix;
    if (count >= target) clearInterval(timer);
  }, 35);
}

/* trigger count-up when stats scroll into view */
const statsObserver = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    document.querySelectorAll('.stat-num').forEach(el => {
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix || '+';
      countUp(el, target, suffix);
    });
    statsObserver.disconnect();
  }
}, { threshold: 0.5 });
statsObserver.observe(document.querySelector('.stats'));

/* ── JS STEP 5: Contact form send animation ── */
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  /* simulate a send (replace with real fetch() to your backend) */
  setTimeout(() => {
    btn.textContent = 'Sent! ✓';
    btn.classList.add('sent');
    e.target.reset();
    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.classList.remove('sent');
      btn.disabled = false;
    }, 3000);
  }, 1200);
});

/* ── JS STEP 6: Typing effect on hero role text ── */
const roles = [
  'UI/UX Designer',
  'Figma Expert',
  'Creative Problem Solver',
];
let roleIndex = 0, charIndex = 0, deleting = false;
const roleEl = document.querySelector('.hero-role');

function typeRole() {
  const current = roles[roleIndex];
  if (!deleting) {
    roleEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeRole, 2000);   /* pause before deleting */
      return;
    }
  } else {
    roleEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeRole, deleting ? 40 : 80);
}
/* start typing effect after hero loads */
setTimeout(typeRole, 1200);