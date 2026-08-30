const header = document.querySelector('.site-header');
const menu = document.querySelector('.site-nav');
const toggle = document.querySelector('.menu-toggle');

function syncHeader() {
  if (header) header.classList.toggle('scrolled', window.scrollY > 30);
}
syncHeader();
window.addEventListener('scroll', syncHeader, { passive: true });

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.style.overflow = open ? 'hidden' : '';
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation');
    document.body.style.overflow = '';
  }));
}

const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 }) : null;

document.querySelectorAll('.reveal').forEach(el => {
  if (revealObserver) revealObserver.observe(el); else el.classList.add('is-visible');
});

document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

const form = document.getElementById('contact-form');
if (form) {
  const params = new URLSearchParams(window.location.search);
  const requestedInterest = params.get('interest');
  if (requestedInterest && form.elements.interest) {
    const select = form.elements.interest;
    [...select.options].forEach(option => {
      if (option.value.toLowerCase() === requestedInterest.toLowerCase()) select.value = option.value;
    });
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = `Leadership inquiry — ${data.get('interest')}`;
    const body = [
      `Name: ${data.get('name')}`,
      `Organization: ${data.get('organization') || 'Not specified'}`,
      `Email: ${data.get('email')}`,
      `Interest: ${data.get('interest')}`,
      '',
      data.get('message')
    ].join('\n');
    window.location.href = `mailto:mahossain.qms@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}


// Appointment option cards: pre-select a service before scrolling to the form.
document.querySelectorAll('[data-interest]').forEach(link => {
  link.addEventListener('click', () => {
    const form = document.getElementById('contact-form');
    if (!form || !form.elements.interest) return;
    const value = link.getAttribute('data-interest');
    const select = form.elements.interest;
    [...select.options].forEach(option => {
      if (option.value.toLowerCase() === value.toLowerCase()) select.value = option.value;
    });
  });
});
