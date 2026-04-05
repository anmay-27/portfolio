// CURSOR
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

(function anim() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(anim);
})();

document.querySelectorAll('a,button,.proj-card,.skill-card,.cert-card,.act-card,.contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); ring.classList.add('hover'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); ring.classList.remove('hover'); });
});

// NAV SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 60));

// REVEAL ON SCROLL
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// TYPEWRITER
const roles = ['Software Engineer', 'ML Developer', 'Problem Solver', 'LLM Explorer', 'Competitive Programmer'];
let ri = 0, ci = 0, del = false;
const roleEl = document.getElementById('heroRole');

function type() {
  const cur = roles[ri];
  if (!del) {
    ci++;
    roleEl.innerHTML = `<span>// </span>${cur.slice(0, ci)}`;
    if (ci === cur.length) { del = true; setTimeout(type, 1900); return; }
  } else {
    ci--;
    roleEl.innerHTML = `<span>// </span>${cur.slice(0, ci)}`;
    if (ci === 0) { del = false; ri = (ri + 1) % roles.length; }
  }
  setTimeout(type, del ? 38 : 90);
}
setTimeout(type, 1200);

// STAT COUNT-UP
function countUp(el, target, duration = 1800) {
  const start = performance.now();
  const update = now => {
    const p = Math.min((now - start) / duration, 1);
    const val = Math.floor(p * target);
    el.textContent = (val >= target ? target + '' : val) + (el.dataset.suffix || '');
    if (p < 1) requestAnimationFrame(update);
  };
  requestAnimationFrame(update);
}

const statIO = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) {
    const nums = e.target.querySelectorAll('.stat-num');
    nums.forEach(n => {
      const raw = n.textContent;
      const num = parseInt(raw.replace(/\D/g, ''));
      const suf = raw.replace(/[\d]/g, '');
      n.dataset.suffix = suf;
      countUp(n, num);
    });
    statIO.unobserve(e.target);
  }
}), { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statIO.observe(heroStats);