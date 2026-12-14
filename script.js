/* =============================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Author: Lanze Matthew C. Jallorina
   Features:
     1. Contact form alert on submit
     2. Dark / Light mode toggle
     3. Skill-bar animation on scroll
     4. Active nav highlight on scroll
   ============================================= */

/* ---- 1. CONTACT FORM SUBMIT ---- */
function handleContactSubmit(event) {
  event.preventDefault();

  var name    = document.getElementById('contact-name').value.trim();
  var email   = document.getElementById('contact-email').value.trim();
  var message = document.getElementById('contact-message').value.trim();

  // Basic validation
  if (!name || !email || !message) {
    alert('Please fill in all fields before submitting.');
    return;
  }

  // Email format check
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  // Success alert (required by the assignment)
  alert('Thank you for contacting me, ' + name + '! I will get back to you soon at ' + email + '.');

  // Reset the form
  document.getElementById('contact-form').reset();
}


/* ---- 2. DARK / LIGHT MODE TOGGLE ---- */
function toggleDarkMode() {
  var body   = document.body;
  var btn    = document.getElementById('dark-mode-toggle');
  var isLight = body.classList.toggle('light-mode');

  btn.textContent = isLight ? '(´• ω •`) Dark' : '(｡•̀ᴗ-)✧ Light';

  // Persist preference
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

// Apply saved theme on load
(function applyTheme() {
  var saved = localStorage.getItem('theme');
  var btn   = document.getElementById('dark-mode-toggle');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
    if (btn) btn.textContent = '(´• ω •`) Dark';
  }
})();


/* ---- 3. SKILL-BAR ANIMATION ON SCROLL ---- */
function animateSkillBars() {
  var bars = document.querySelectorAll('.skill-bar-fill');
  bars.forEach(function (bar) {
    var rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      // Width is already set inline; trigger transition by ensuring it's applied
      bar.style.opacity = '1';
    }
  });
}

// Initially hide bars so they animate in
document.querySelectorAll('.skill-bar-fill').forEach(function (bar) {
  var targetWidth = bar.style.width;
  bar.style.width  = '0%';
  bar.style.opacity = '0';
  bar.dataset.target = targetWidth;
});

function runBarAnimation() {
  document.querySelectorAll('.skill-bar-fill').forEach(function (bar) {
    var rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight - 40 && bar.style.width === '0%') {
      bar.style.opacity = '1';
      bar.style.width   = bar.dataset.target;
    }
  });
}

window.addEventListener('scroll', runBarAnimation);
window.addEventListener('load',   runBarAnimation);


/* ---- 4. ACTIVE NAV HIGHLIGHT ON SCROLL ---- */
var navLinks = document.querySelectorAll('nav ul li a');
var sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  var scrollPos = window.scrollY + 100;

  sections.forEach(function (section) {
    var top    = section.offsetTop;
    var bottom = top + section.offsetHeight;
    var id     = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(function (link) {
        link.style.color      = '';
        link.style.background = '';
      });
      var active = document.querySelector('nav ul li a[href="#' + id + '"]');
      if (active) {
        active.style.color      = 'var(--primary-light)';
        active.style.background = 'var(--surface)';
      }
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
