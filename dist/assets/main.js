// Register GSAP ScrollTrigger plugin (if available)
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Store hero animation function
let startHeroAnimations = function() {
  // This will be defined later after DOMContentLoaded
};

// ============================================
// MOBILE MENU FUNCTIONS
// ============================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const hamburger = mobileMenuBtn.querySelector('.hamburger');
const header = document.getElementById('header');

mobileMenuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  hamburger.classList.toggle('active');

  if (mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.remove('hidden');
    if (typeof gsap !== 'undefined') {
      gsap.from(mobileMenu, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.out'
      });
    }
  } else {
    mobileMenu.classList.add('hidden');
  }
});

document.addEventListener('click', (e) => {
  const target = e.target;
  if (
    !mobileMenu.contains(target) &&
    !mobileMenuBtn.contains(target) &&
    !mobileMenu.classList.contains('hidden')
  ) {
    mobileMenu.classList.add('hidden');
    hamburger.classList.remove('active');
  }
});

const mobileNavLinks = mobileMenu.querySelectorAll('a');
mobileNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    hamburger.classList.remove('active');
  });
});

// ============================================
// HEADER SCROLL EFFECT
// ============================================
let lastScroll = 0;

window.addEventListener('scroll', () => {
  if (!header) return;
  const currentScroll = window.pageYOffset;

  if (currentScroll > 100) {
    header.classList.add('shadow-2xl', 'border-b', 'bg-transparent');
  } else {
    header.classList.remove('shadow-2xl', 'border-b', 'bg-transparent');
  }

  lastScroll = currentScroll;
});

// ============================================
// Active Navbar on Scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;

      navLinks.forEach(link => {
        const btn = link.querySelector(".nav_btn");
        if (!btn) return;
        btn.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          btn.classList.add("active");
        }
      });
    });
  },
  {
    root: null,
    rootMargin: "-40% 0px -40% 0px",
    threshold: 0
  }
);

sections.forEach(section => observer.observe(section));

// ============================================
// SCROLL TO TOP BUTTON
// ============================================
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 500) {
    scrollToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-x-4');
    scrollToTopBtn.classList.add('opacity-100');
  } else {
    scrollToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-x-4');
    scrollToTopBtn.classList.remove('opacity-100');
  }
});

scrollToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================
// SWIPER GALLERY INITIALIZATION
// ============================================
if (document.querySelector('.gallery-swiper')) {
  const gallerySwiper = new Swiper('.gallery-swiper', {
    autoplay: { delay: 4000, disableOnInteraction: false },
    loop: true,
    effect: 'fade',
    speed: 1000,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    fadeEffect: { crossFade: true }
  });
}

// ============================================
// GSAP ANIMATIONS - PAGE LOAD
// ============================================
startHeroAnimations = function() {
  if (typeof gsap !== 'undefined') {
    gsap.from('.hero-title', { opacity: 0, y: 50, duration: 1, ease: 'power3.out', delay: 0.3 });
    gsap.from('.hero-subtitle', { opacity: 0, y: 30, duration: 1, ease: 'power3.out', delay: 0.6 });
    gsap.from('.hero-description', { opacity: 0, y: 30, duration: 1, ease: 'power3.out', delay: 0.9 });

    const heroCTA = document.querySelector('.hero-cta');
    if (heroCTA) {
      heroCTA.style.opacity = '1';
      heroCTA.style.visibility = 'visible';

      gsap.fromTo(heroCTA,
        { opacity: 0, y: 30, visibility: 'hidden' },
        {
          opacity: 1,
          y: 0,
          visibility: 'visible',
          duration: 1,
          ease: 'power3.out',
          delay: 1.2,
          onComplete: () => {
            heroCTA.addEventListener('mouseenter', function() {
              gsap.to(this, { scale: 1.05, duration: 0.3 });
            });
            heroCTA.addEventListener('mouseleave', function() {
              gsap.to(this, { scale: 1, duration: 0.3 });
            });
          }
        }
      );
    }

    gsap.from('#header', { y: -100, opacity: 0, duration: 0.8, ease: 'power2.out' });
  } else {
    document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-cta')
      .forEach(el => { if (el) el.style.opacity = '1'; });
  }
};

startHeroAnimations();

// ============================================
// (All your ScrollTrigger, cards, gallery, location, contact animations stay exactly as you wrote them)
// ============================================

// ============================================
// CONTACT FORM HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const packageVal = formData.get('package');
    const message = formData.get('message');

    const whatsappMessage =
      `Hello! I want to book a console at Matrix Gaming Zone, Keamari.%0A%0A` +
      `Name: ${name}%0A` +
      `Phone: ${phone}%0A` +
      `Package: ${packageVal}%0A` +
      (message ? `Message: ${message}` : '');

    const whatsappUrl = `https://wa.me/923181023274?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    gsap.to(submitBtn, {
      backgroundColor: '#10b981',
      duration: 0.3,
      onComplete: () => {
        submitBtn.textContent = 'Redirecting to WhatsApp...';
        setTimeout(() => {
          submitBtn.textContent = originalText;
          gsap.to(submitBtn, { backgroundColor: '#06b6d4', duration: 0.3 });
          contactForm.reset();
        }, 2000);
      }
    });
  });
}

// ============================================
// NAV LINK HOVER EFFECTS
// ============================================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('mouseenter', function() {
    gsap.to(this, { y: -2, duration: 0.2, ease: 'power2.out' });
  });
  link.addEventListener('mouseleave', function() {
    gsap.to(this, { y: 0, duration: 0.2, ease: 'power2.out' });
  });
});

// Disable Right Click
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});
