const pageShell = document.querySelector('.page-shell');
const scrollProgress = document.querySelector('.scroll-progress');
const navLinks = document.querySelectorAll('.nav-link');
const backToTop = document.querySelector('.back-to-top');
const revealElements = document.querySelectorAll('.reveal');
const progressBars = document.querySelectorAll('.skill-progress');
const counters = document.querySelectorAll('.stat-value');
const contactForm = document.querySelector('.contact-form');
const cursorGlow = document.createElement('div');

const sections = document.querySelectorAll('main section');
const typedText = 'Computer Science Engineering Student';
let typingIndex = 0;

cursorGlow.className = 'cursor-glow';
document.body.appendChild(cursorGlow);

const observerOptions = { threshold: 0.18 };
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      if (entry.target.matches('.section')) {
        animateCounters();
        animateSkillBars();
      }
    }
  });
}, observerOptions);

revealElements.forEach((el) => revealObserver.observe(el));

const animateSkillBars = () => {
  progressBars.forEach((bar) => {
    const target = bar.dataset.progress;
    if (!bar.style.width || bar.style.width === '0%') {
      bar.style.width = `${target}%`;
    }
  });
};

const animateCounters = () => {
  counters.forEach((counter) => {
    if (counter.dataset.animated) return;
    const target = parseFloat(counter.dataset.target);
    const duration = 1300;
    let start = 0;
    const step = () => {
      const progress = Math.min(start / duration, 1);
      counter.textContent = target === 8.13 ? (progress * target).toFixed(2) : Math.round(progress * target);
      if (progress < 1) {
        start += 24;
        requestAnimationFrame(step);
      } else {
        counter.textContent = target;
        counter.dataset.animated = 'true';
      }
    };
    step();
  });
};

const updateActiveNav = () => {
  let activeId = '';
  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.3 && rect.bottom >= window.innerHeight * 0.2) {
      activeId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
  });
};

const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) {
    scrollProgress.style.width = `${progress}%`;
  }
};

window.addEventListener('scroll', () => {
  updateActiveNav();
  updateScrollProgress();
});
updateActiveNav();
updateScrollProgress();

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const typeHeroText = () => {
  const titleEl = document.querySelector('.hero-title');
  if (!titleEl) return;
  if (typingIndex <= typedText.length) {
    titleEl.textContent = typedText.slice(0, typingIndex);
    typingIndex += 1;
    setTimeout(typeHeroText, 100);
  }
};

typeHeroText();

document.addEventListener('mousemove', (event) => {
  cursorGlow.style.transform = `translate3d(${event.clientX - 24}px, ${event.clientY - 24}px, 0)`;
});

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const subject = encodeURIComponent(contactForm.subject.value.trim());
    const message = encodeURIComponent(`Hello, my name is ${name} (${email}).%0D%0A%0D%0A${contactForm.message.value.trim()}`);
    window.location.href = `mailto:sarathigopika519@gmail.com?subject=${subject}&body=${message}`;
  });
}

