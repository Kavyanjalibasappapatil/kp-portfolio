/* ==========================================================================
   Kavyanjali Patil — Portfolio Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Loader ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 400);
  });
  // Fallback in case 'load' already fired
  if (document.readyState === 'complete') {
    setTimeout(() => loader.classList.add('hidden'), 400);
  }

  /* ---------- Theme Toggle (persisted) ---------- */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle.querySelector('i');
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      themeIcon.classList.replace('fa-moon', 'fa-sun');
    } else {
      root.removeAttribute('data-theme');
      themeIcon.classList.replace('fa-sun', 'fa-moon');
    }
  }

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  let savedTheme;
  try { savedTheme = localStorage.getItem('kp-theme'); } catch (e) { savedTheme = null; }
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('kp-theme', next); } catch (e) { /* ignore */ }
  });

  /* ---------- Mobile Nav Toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Active Nav Link on Scroll ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActiveLink() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) current = section.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* ---------- Typing Animation ---------- */
  const typedTextEl = document.getElementById('typedText');
  const phrases = ['Full Stack Developer', 'Web Developer', 'Problem Solver', 'Lifelong Learner'];
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function typeLoop() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      typedTextEl.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      typedTextEl.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 45 : 85);
  }
  typeLoop();

  /* ---------- Scroll Reveal (IntersectionObserver) ---------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- Animated Skill Bars ---------- */
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        fill.style.width = fill.dataset.width + '%';
        skillObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach(bar => skillObserver.observe(bar));

  /* ---------- Back to Top ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 480);
  }, { passive: true });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Resume Download Guard ---------- */
  const resumeBtn = document.getElementById('resumeBtn');
  resumeBtn.addEventListener('click', async (e) => {
    try {
      const res = await fetch(resumeBtn.getAttribute('href'), { method: 'HEAD' });
      if (!res.ok) throw new Error('not found');
    } catch (err) {
      e.preventDefault();
      alert('Resume file not found yet. Add Kavyanjali_Patil_Resume.pdf to the assets folder to enable this button.');
    }
  });

  /* ---------- Contact Form Validation ---------- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your full name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address.',
    subject: (v) => v.trim().length >= 3 || 'Subject must be at least 3 characters.',
    message: (v) => v.trim().length >= 10 || 'Message must be at least 10 characters.'
  };

  function validateField(field) {
    const value = field.value;
    const errorEl = document.getElementById(field.id + 'Error');
    const result = validators[field.name](value);
    const fieldWrap = field.closest('.form-field');
    if (result === true) {
      fieldWrap.classList.remove('invalid');
      errorEl.textContent = '';
      return true;
    } else {
      fieldWrap.classList.add('invalid');
      errorEl.textContent = result;
      return false;
    }
  }

  form.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.closest('.form-field').classList.contains('invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = form.querySelectorAll('input, textarea');
    let allValid = true;
    fields.forEach(field => { if (!validateField(field)) allValid = false; });

    if (!allValid) {
      successMsg.textContent = '';
      return;
    }

    // Open mail client with prefilled content (no backend configured)
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    const mailto = `mailto:patilsumitra500@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto;

    successMsg.textContent = '✓ Opening your email client to send the message...';
    form.reset();
  });

});

function openCertificate(imagePath) {

    document.getElementById("certificateImage").src = imagePath;

    document.getElementById("certificateModal").style.display = "flex";
}

function closeCertificate() {

    document.getElementById("certificateModal").style.display = "none";
}

window.onclick = function(event){

    const modal = document.getElementById("certificateModal");

    if(event.target === modal){

        closeCertificate();

    }

}

/* ---------- Contact Form Validation + EmailJS ---------- */

const form = document.getElementById("contactForm");
const statusBox = document.getElementById("form-status");

const validators = {
  name: (v) => v.trim().length >= 2 || "Please enter your full name.",
  email: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
    "Please enter a valid email address.",
  subject: (v) =>
    v.trim().length >= 3 || "Subject must be at least 3 characters.",
  message: (v) =>
    v.trim().length >= 10 || "Message must be at least 10 characters."
};

function validateField(field) {

  const value = field.value;
  const errorEl = document.getElementById(field.id + "Error");
  const fieldWrap = field.closest(".form-field");

  const result = validators[field.name](value);

  if (result === true) {

    fieldWrap.classList.remove("invalid");
    errorEl.textContent = "";

    return true;

  } else {

    fieldWrap.classList.add("invalid");
    errorEl.textContent = result;

    return false;

  }

}

form.querySelectorAll("input, textarea").forEach(field => {

  field.addEventListener("blur", () => validateField(field));

  field.addEventListener("input", () => {

    if (field.closest(".form-field").classList.contains("invalid")) {

      validateField(field);

    }

  });

});

form.addEventListener("submit", function (e) {

  e.preventDefault();

  let valid = true;

  form.querySelectorAll("input, textarea").forEach(field => {

    if (!validateField(field)) valid = false;

  });

  if (!valid) return;

  emailjs.sendForm(
    "service_mj3t0um",
    "template_wwzzbz8",
    this
  )

  .then(() => {

    showToast(
    "✅ Your message has been sent successfully. Thank you for contacting me!",
    "success"
);
    form.reset();

    setTimeout(() => {

      statusBox.className = "form-status";

    }, 5000);

  })

  .catch((error) => {

    console.error(error);

showToast(
    "❌ Failed to send your message. Please try again.",
    "error"
);

  });

});

function showToast(message, type) {

    const toast = document.getElementById("toast");

    toast.innerHTML = message;
    toast.className = "toast-message show " + type;

    setTimeout(() => {

        toast.classList.remove("show");

    }, 4000);

}