// Register GSAP ScrollTrigger plugin (if available)
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ============================================
// PRELOADER - Progress Animation (0-100%)
// ============================================
let preloaderComplete = false;

function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('progressBar');
  const progressPercent = document.getElementById('progressPercent');
  const loadingText = document.getElementById('loadingText');
  const mainContent = document.getElementById('mainContent');
  
  if (!preloader || !progressBar || !progressPercent) return;

  const loadingMessages = [
    'Loading Gaming Experience',
    'Initializing PlayStation Console',
    'Loading Game Library',
    'Preparing Gaming Zone',
    'Almost Ready...'
  ];

  let progress = 0;
  const duration = 2500; // 2.5 seconds total
  const interval = 50; // Update every 50ms
  const increment = 100 / (duration / interval); // Calculate increment per interval

  // Preloader entrance animation
  if (typeof gsap !== 'undefined') {
    gsap.from('.preloader-content', {
      opacity: 0,
      scale: 0.8,
      duration: 0.8,
      ease: 'power3.out'
    });

    gsap.from('.preloader-logo', {
      opacity: 0,
      y: -30,
      duration: 1,
      ease: 'power3.out',
      delay: 0.3
    });

    gsap.from('#progressBar', {
      opacity: 0,
      width: '0%',
      duration: 0.5,
      ease: 'power2.out',
      delay: 0.8
    });

    gsap.from('#progressPercent', {
      opacity: 0,
      scale: 0.5,
      duration: 0.6,
      ease: 'back.out(1.7)',
      delay: 1
    });

    gsap.from('.preloader-text', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out',
      delay: 1.2
    });

    gsap.from('.preloader-icons', {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out',
      delay: 1.4
    });
  }

  // Animate progress from 0 to 100%
  const progressTimer = setInterval(() => {
    progress += increment;
    
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressTimer);
      
      // Update progress bar and percentage
      progressBar.style.width = progress + '%';
      progressPercent.textContent = Math.round(progress) + '%';
      
      // Change loading message at milestones
      if (loadingText) {
        const messageIndex = Math.min(Math.floor(progress / 20), loadingMessages.length - 1);
        loadingText.textContent = loadingMessages[messageIndex];
      }
      
      // Complete preloader
      completePreloader();
    } else {
      // Update progress bar and percentage
      progressBar.style.width = progress + '%';
      progressPercent.textContent = Math.round(progress) + '%';
      
      // Change loading message at milestones
      if (loadingText) {
        const messageIndex = Math.min(Math.floor(progress / 20), loadingMessages.length - 1);
        loadingText.textContent = loadingMessages[messageIndex];
      }
      
      // Add pulse effect at certain percentages
      if (Math.round(progress) % 25 === 0 && typeof gsap !== 'undefined') {
        gsap.to(progressBar, {
          scale: 1.02,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          ease: 'power2.inOut'
        });
        
        gsap.to(progressPercent, {
          scale: 1.2,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          ease: 'power2.inOut'
        });
      }
    }
  }, interval);
}

function completePreloader() {
  const preloader = document.getElementById('preloader');
  const mainContent = document.getElementById('mainContent');
  
  if (!preloader) {
    preloaderComplete = true;
    startHeroAnimations();
    return;
  }

  // Final animation before hiding
  if (typeof gsap !== 'undefined') {
    const tl = gsap.timeline({
      onComplete: () => {
        preloaderComplete = true;
        
        // Hide preloader
        preloader.style.display = 'none';
        
        // Show main content
        if (mainContent) {
          mainContent.style.opacity = '1';
        }
        
        // Start hero animations
        startHeroAnimations();
        
        // Enable scrolling
        document.body.style.overflow = '';
      }
    });

    // Animate preloader out
    tl.to('.preloader-content', {
      opacity: 0,
      scale: 0.9,
      duration: 0.5,
      ease: 'power2.in'
    })
    .to('#preloader', {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in'
    }, '-=0.3');
  } else {
    // Fallback if GSAP not available
    preloader.style.display = 'none';
    if (mainContent) {
      mainContent.style.opacity = '1';
    }
    preloaderComplete = true;
    startHeroAnimations();
    document.body.style.overflow = '';
  }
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
  e.stopPropagation(); // Prevent the click from bubbling to the document

  // Toggle hamburger animation
  hamburger.classList.toggle('active');

  // Toggle menu visibility
  if (mobileMenu.classList.contains('hidden')) {
    mobileMenu.classList.remove('hidden');

    // GSAP animation for menu open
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

// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
document.addEventListener('click', (e) => {
  const target = e.target;

  // If the click is NOT on the menu or the button, close it
  if (
    !mobileMenu.contains(target) &&
    !mobileMenuBtn.contains(target) &&
    !mobileMenu.classList.contains('hidden')
  ) {
    mobileMenu.classList.add('hidden');
    hamburger.classList.remove('active'); // reset hamburger animation
  }
});

// Close Menu When Clicking Mobile Nav links
const mobileNavLinks = mobileMenu.querySelectorAll('a');

mobileNavLinks.forEach(link => {
  link.addEventListener('click', () => {
    // Close the menu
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
    header.classList.add('shadow-2xl');
    header.classList.add('border-b');
    header.classList.add('bg-transparent');
  } else {
    header.classList.remove('shadow-2xl');
    header.classList.remove('border-b');
    header.classList.remove('bg-transparent');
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
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ============================================
// SWIPER GALLERY INITIALIZATION
// ============================================
if (document.querySelector('.gallery-swiper')) {
  const gallerySwiper = new Swiper('.gallery-swiper', {
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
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
    fadeEffect: {
      crossFade: true
    }
  });
}

// ============================================
// GSAP ANIMATIONS - PAGE LOAD
// ============================================
// Define hero animations function
startHeroAnimations = function() {
  // Check if GSAP is loaded before animating
  if (typeof gsap !== 'undefined') {
    // Hero Section Animations - Start after preloader
    gsap.from('.hero-title', {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: 'power3.out',
      delay: 0.3
    });

    gsap.from('.hero-subtitle', {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out',
      delay: 0.6
    });

    gsap.from('.hero-description', {
      opacity: 0,
      y: 30,
      duration: 1,
      ease: 'power3.out',
      delay: 0.9
    });

    const heroCTA = document.querySelector('.hero-cta');
    if (heroCTA) {
      // Ensure button is visible initially
      heroCTA.style.opacity = '1';
      heroCTA.style.visibility = 'visible';
      
      // Animate from hidden state to visible
      gsap.fromTo(heroCTA, 
        {
          opacity: 0,
          y: 30,
          visibility: 'hidden'
        },
        {
          opacity: 1,
          y: 0,
          visibility: 'visible',
          duration: 1,
          ease: 'power3.out',
          delay: 1.2,
          onComplete: () => {
            // Add hover animation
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

    // Header Animation
    gsap.from('#header', {
      y: -100,
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out'
    });
  } else {
    // Fallback: Show elements if GSAP fails to load
    console.warn('GSAP not loaded, showing elements without animation');
    document.querySelectorAll('.hero-title, .hero-subtitle, .hero-description, .hero-cta').forEach(el => {
      if (el) el.style.opacity = '1';
    });
  }
};

// Initialize preloader when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  // Prevent scrolling during preloader
  document.body.style.overflow = 'hidden';
  
  // Start preloader animation
  initPreloader();
  
  // Fallback: If preloader doesn't complete after 5 seconds, force complete
  setTimeout(() => {
    if (!preloaderComplete) {
      completePreloader();
    }
  }, 5000);
});

// ============================================
// GSAP SCROLL TRIGGER ANIMATIONS
// ============================================

// Games Section
gsap.utils.toArray('.game-card').forEach((card, index) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 80%',
      end: 'top 50%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    delay: index * 0.1,
    ease: 'power2.out'
  });

  // Hover effect with GSAP
  card.addEventListener('mouseenter', function() {
    gsap.to(this, { scale: 1.05, y: -10, duration: 0.3, ease: 'power2.out' });
  });
  
  card.addEventListener('mouseleave', function() {
    gsap.to(this, { scale: 1, y: 0, duration: 0.3, ease: 'power2.out' });
  });
});

gsap.from('.games-header', {
  scrollTrigger: {
    trigger: '.games-header',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  y: 30,
  duration: 1,
  ease: 'power2.out'
});

// Pricing Section
gsap.utils.toArray('.pricing-card').forEach((card, index) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    scale: 0.9,
    duration: 0.8,
    delay: index * 0.15,
    ease: 'back.out(1.7)'
  });

  // Pricing card hover
  card.addEventListener('mouseenter', function() {
    gsap.to(this, { y: -10, duration: 0.3, ease: 'power2.out' });
  });
  
  card.addEventListener('mouseleave', function() {
    gsap.to(this, { y: 0, duration: 0.3, ease: 'power2.out' });
  });
});

gsap.from('.pricing-header', {
  scrollTrigger: {
    trigger: '.pricing-header',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  y: 30,
  duration: 1,
  ease: 'power2.out'
});

// Gallery Section
gsap.from('.gallery-header', {
  scrollTrigger: {
    trigger: '.gallery-header',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  y: 30,
  duration: 1,
  ease: 'power2.out'
});

gsap.from('.gallery-swiper', {
  scrollTrigger: {
    trigger: '.gallery-swiper',
    start: 'top 75%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  y: 50,
  duration: 1,
  ease: 'power2.out',
  delay: 0.3
});

gsap.utils.toArray('.gallery-item').forEach((item, index) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    opacity: 0,
    scale: 0.8,
    duration: 0.6,
    delay: index * 0.1,
    ease: 'power2.out'
  });

  // Gallery item hover
  item.addEventListener('mouseenter', function() {
    gsap.to(this.querySelector('.absolute'), { opacity: 1, duration: 0.3 });
  });
  
  item.addEventListener('mouseleave', function() {
    gsap.to(this.querySelector('.absolute'), { opacity: 0, duration: 0.3 });
  });
});

// Location Section
gsap.from('.location-header', {
  scrollTrigger: {
    trigger: '.location-header',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  y: 30,
  duration: 1,
  ease: 'power2.out'
});

gsap.from('.location-info', {
  scrollTrigger: {
    trigger: '.location-info',
    start: 'top 75%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  x: -50,
  duration: 1,
  ease: 'power2.out'
});

gsap.from('.location-map', {
  scrollTrigger: {
    trigger: '.location-map',
    start: 'top 75%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  x: 50,
  duration: 1,
  ease: 'power2.out'
});

// Contact Section
gsap.from('.contact-header', {
  scrollTrigger: {
    trigger: '.contact-header',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  y: 30,
  duration: 1,
  ease: 'power2.out'
});

gsap.from('.contact-form', {
  scrollTrigger: {
    trigger: '.contact-form',
    start: 'top 75%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  x: -50,
  duration: 1,
  ease: 'power2.out'
});

gsap.from('.contact-info', {
  scrollTrigger: {
    trigger: '.contact-info',
    start: 'top 75%',
    toggleActions: 'play none none reverse'
  },
  opacity: 0,
  x: 50,
  duration: 1,
  ease: 'power2.out'
});

// ============================================
// CONTACT FORM HANDLING
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const package = formData.get('package');
    const message = formData.get('message');
    
    // Create WhatsApp message
    const whatsappMessage = `Hello! I want to book a console at Matrix Gaming Zone, Keamari.%0A%0A` +
      `Name: ${name}%0A` +
      `Phone: ${phone}%0A` +
      `Package: ${package}%0A` +
      (message ? `Message: ${message}` : '');
    
    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/923181023274?text=${whatsappMessage}`;
    window.open(whatsappUrl, '_blank');
    
    // Show success animation
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    gsap.to(submitBtn, {
      backgroundColor: '#10b981',
      duration: 0.3,
      onComplete: () => {
        submitBtn.textContent = 'Redirecting to WhatsApp...';
        setTimeout(() => {
          submitBtn.textContent = originalText;
          gsap.to(submitBtn, {
            backgroundColor: '#06b6d4',
            duration: 0.3
          });
          contactForm.reset();
        }, 2000);
      }
    });
  });
}

// ============================================
// SMOOTH PAGE LOAD ANIMATION
// ============================================
// Body visibility is handled by preloader
// This ensures main content is ready after preloader
window.addEventListener('load', () => {
  // Wait for preloader to complete before showing content
  if (preloaderComplete) {
    const mainContent = document.getElementById('mainContent');
    if (mainContent) {
      mainContent.style.opacity = '1';
    }
  }
});

// ============================================
// NAVIGATION LINK HOVER EFFECTS
// ============================================
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('mouseenter', function() {
    gsap.to(this, { y: -2, duration: 0.2, ease: 'power2.out' });
  });
  
  link.addEventListener('mouseleave', function() {
    gsap.to(this, { y: 0, duration: 0.2, ease: 'power2.out' });
  });
});

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Throttle scroll events
function throttle(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(highlightActiveSection, 100));

// Disable Righ Click
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});
