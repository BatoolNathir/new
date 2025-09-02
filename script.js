// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
if (toggle) {
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

// Enable dropdowns on mobile
document.querySelectorAll('.dropdown .dropbtn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const parent = e.currentTarget.closest('.dropdown');
    parent.classList.toggle('open');
  });
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    // Close mobile nav when selecting an item
    nav.classList.remove('open');
    document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('open'));
  });
});

// Countdown to October 10, 2025 (00:00)
const target = new Date('2025-10-10T00:00:00+03:00').getTime();
const timerEl = document.getElementById('timer');

function formatTime(label, value) {
  const box = document.createElement('div');
  box.className = 'timebox';
  const num = document.createElement('div');
  num.className = 'num';
  num.textContent = value;
  const lab = document.createElement('div');
  lab.className = 'label';
  lab.textContent = label;
  box.appendChild(num);
  box.appendChild(lab);
  return box;
}
 function toggleMenu() {
    const nav = document.getElementById('navLinks');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  }
function tick() {
  const now = new Date().getTime();
  let diff = Math.max(0, target - now);

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  diff -= d * (1000 * 60 * 60 * 24);
  const h = Math.floor(diff / (1000 * 60 * 60));
  diff -= h * (1000 * 60 * 60);
  const m = Math.floor(diff / (1000 * 60));
  diff -= m * (1000 * 60);
  const s = Math.floor(diff / 1000);

  if (timerEl) {
    timerEl.innerHTML = '';
    timerEl.appendChild(formatTime('Days', d));
    timerEl.appendChild(formatTime('Hours', h));
    timerEl.appendChild(formatTime('Minutes', m));
    timerEl.appendChild(formatTime('Seconds', s));
  }
}

tick();
setInterval(tick, 1000);
