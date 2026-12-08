// Navigation menu for mobile
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Charts use illustrative/demo data only. Replace with verified project data later.
if (window.Chart) {
  const heroCanvas = document.getElementById('heroChart');
  if (heroCanvas) {
    new Chart(heroCanvas, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
          { label: 'Trend', data: [18, 27, 23, 42, 36, 55, 63], borderColor: '#568fff', backgroundColor: 'rgba(86,143,255,.12)', fill: true, tension: .4, pointRadius: 0, borderWidth: 2 },
          { label: 'Comparison', data: [12, 18, 20, 28, 25, 38, 43], borderColor: '#43d5e4', tension: .4, pointRadius: 0, borderWidth: 2 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false } }, scales: { x: { grid: { display: false }, ticks: { color: '#8295af', font: { size: 9 } } }, y: { grid: { color: 'rgba(151,181,220,.09)' }, ticks: { color: '#8295af', font: { size: 9 } }, border: { display: false } } } }
    });
  }
  const sampleCanvas = document.getElementById('sampleChart');
  if (sampleCanvas) {
    new Chart(sampleCanvas, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
        datasets: [
          { label: 'Current period', data: [42, 58, 51, 76, 68, 89, 82, 103], backgroundColor: 'rgba(78,141,255,.85)', borderRadius: 5, maxBarThickness: 25 },
          { label: 'Previous period', data: [34, 45, 43, 57, 54, 69, 65, 78], backgroundColor: 'rgba(65,213,232,.65)', borderRadius: 5, maxBarThickness: 25 }
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#a9bad0', usePointStyle: true, boxWidth: 7, font: { size: 10 } } } }, scales: { x: { grid: { display: false }, ticks: { color: '#8295af' } }, y: { grid: { color: 'rgba(151,181,220,.09)' }, ticks: { color: '#8295af' }, border: { display: false } } } }
    });
  }
}

// Highlight the current navigation section
const sections = document.querySelectorAll('main section[id]');
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => navObserver.observe(section));
