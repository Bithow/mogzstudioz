// Initialize AOS (Animate on Scroll)
AOS.init({ 
  duration: 800, 
  once: false, 
  mirror: true,
  offset: 100
});

// Create floating particles
function createParticles() {
  const container = document.getElementById('particlesContainer');
  if (!container) return;
  
  for (let i = 0; i < 30; i++) {
    let p = document.createElement('div');
    p.classList.add('particle');
    let size = Math.random() * 6 + 2;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = Math.random() * 12 + 6 + 's';
    p.style.animationDelay = Math.random() * 8 + 's';
    p.style.background = `radial-gradient(circle, rgba(139, 69, 19, 0.4), rgba(210, 105, 30, 0.2))`;
    container.appendChild(p);
  }
}
createParticles();

// Navbar scroll effect + scroll progress
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  
  // Scroll progress
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) progressBar.style.width = scrolled + '%';
  
  // Back to top button visibility
  const toTop = document.getElementById('backToTop');
  if (window.scrollY > 500) {
    toTop.style.opacity = '1';
  } else {
    toTop.style.opacity = '0';
  }
});

// Mobile hamburger menu
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

if (menuIcon && navLinks) {
  menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = menuIcon.querySelector('i');
    if (navLinks.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });

  
  
  // Close menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      const icon = menuIcon.querySelector('i');
      if (icon) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  });
}

// Counter animation with Intersection Observer
const counters = document.querySelectorAll('.stat-number');
const observerStats = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'));
      let count = 0;
      const update = () => {
        if (count < target) {
          count += Math.ceil(target / 55);
          if (count > target) count = target;
          el.innerText = count;
          setTimeout(update, 20);
        } else {
          el.innerText = target;
        }
      };
      update();
      observerStats.unobserve(el);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => observerStats.observe(c));

// Portfolio filtering (for HTML-based portfolio)
const filterButtons = document.querySelectorAll('.filter-btn');
const gridItems = document.querySelectorAll('.grid-item');

function filterPortfolio(category) {
  gridItems.forEach(item => {
    if (category === 'all' || item.getAttribute('data-category') === category) {
      item.style.display = 'block';
      item.style.animation = 'fadeInUp 0.3s ease-out';
    } else {
      item.style.display = 'none';
    }
  });
}

if (filterButtons.length > 0 && gridItems.length > 0) {
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      filterPortfolio(category);
    });
  });
}

// Lightbox functionality for portfolio images
function setupLightbox() {
  const portfolioItems = document.querySelectorAll('.grid-item');
  
  portfolioItems.forEach(item => {
    // Remove existing click listeners by cloning
    const newItem = item.cloneNode(true);
    if (item.parentNode) {
      item.parentNode.replaceChild(newItem, item);
    }
    
    const img = newItem.querySelector('img');
    const title = newItem.querySelector('.overlay-port h4')?.innerText || 'Photography';
    
    newItem.addEventListener('click', (e) => {
      e.stopPropagation();
      
      if (!img || !img.src) return;
      
      // Create lightbox
      const lightbox = document.createElement('div');
      lightbox.style.position = 'fixed';
      lightbox.style.top = '0';
      lightbox.style.left = '0';
      lightbox.style.width = '100%';
      lightbox.style.height = '100%';
      lightbox.style.background = 'rgba(0, 0, 0, 0.95)';
      lightbox.style.display = 'flex';
      lightbox.style.flexDirection = 'column';
      lightbox.style.alignItems = 'center';
      lightbox.style.justifyContent = 'center';
      lightbox.style.zIndex = '2000';
      lightbox.style.cursor = 'pointer';
      lightbox.style.backdropFilter = 'blur(10px)';
      
      // Loading indicator
      const loadingDiv = document.createElement('div');
      loadingDiv.innerHTML = '<i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: #8B4513;"></i>';
      loadingDiv.style.position = 'absolute';
      lightbox.appendChild(loadingDiv);
      
      const bigImg = document.createElement('img');
      bigImg.src = img.src;
      bigImg.alt = title;
      bigImg.style.maxWidth = '90%';
      bigImg.style.maxHeight = '80%';
      bigImg.style.borderRadius = '24px';
      bigImg.style.boxShadow = '0 0 40px rgba(0, 0, 0, 0.5)';
      bigImg.style.opacity = '0';
      bigImg.style.transition = 'opacity 0.3s ease';
      
      bigImg.onload = () => {
        loadingDiv.remove();
        bigImg.style.opacity = '1';
      };
      
      const caption = document.createElement('h3');
      caption.textContent = title;
      caption.style.color = '#D2691E';
      caption.style.marginTop = '1.5rem';
      caption.style.fontSize = '1.2rem';
      caption.style.fontFamily = "'Playfair Display', serif";
      caption.style.opacity = '0';
      caption.style.transition = 'opacity 0.3s ease';
      
      lightbox.appendChild(bigImg);
      lightbox.appendChild(caption);
      
      setTimeout(() => {
        caption.style.opacity = '1';
      }, 200);
      
      lightbox.onclick = () => lightbox.remove();
      document.body.appendChild(lightbox);
    });
  });
}

// Back to top button
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Cursor glow effect (desktop only)
const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
const glow = document.getElementById('cursorGlow');

if (glow && !isTouchDevice) {
  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  function animateGlow() {
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
  
  document.addEventListener('mouseleave', () => {
    glow.style.opacity = '0';
  });
  
  document.addEventListener('mouseenter', () => {
    glow.style.opacity = '1';
  });
} else if (glow && isTouchDevice) {
  glow.style.display = 'none';
}

// Mouse parallax effect for hero background
const heroBg = document.querySelector('.hero-bg');
if (heroBg && !isTouchDevice) {
  document.addEventListener('mousemove', (e) => {
    let x = (e.clientX / window.innerWidth) * 20;
    let y = (e.clientY / window.innerHeight) * 15;
    heroBg.style.transform = `scale(1.05) translate(${x / 40}px, ${y / 40}px)`;
  });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
      // Close mobile menu if open
      if (navLinks && navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        const icon = menuIcon?.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    }
  });
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name')?.value;
    const email = document.getElementById('email')?.value;
    
    if (!name || !email) {
      showFormMessage('Please fill in your name and email address', 'error');
      return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
      showFormMessage('Please enter a valid email address', 'error');
      return;
    }
    
    const submitBtn = this.querySelector('.btn-submit-contact');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      submitBtn.style.background = '#8B4513';
      contactForm.reset();
      showFormMessage('Thank you for your message! I\'ll get back to you within 24 hours.', 'success');
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = 'linear-gradient(95deg, #8B4513, #A0522D)';
        submitBtn.disabled = false;
      }, 3000);
    }, 1500);
  });
}

function showFormMessage(message, type) {
  const formContainer = document.querySelector('.contact-form-container');
  let messageDiv = document.querySelector('.form-message');
  
  if (!messageDiv) {
    messageDiv = document.createElement('div');
    messageDiv.className = 'form-message';
    formContainer.appendChild(messageDiv);
  }
  
  messageDiv.textContent = message;
  messageDiv.style.padding = '0.8rem';
  messageDiv.style.borderRadius = '12px';
  messageDiv.style.marginTop = '1rem';
  messageDiv.style.textAlign = 'center';
  messageDiv.style.fontSize = '0.85rem';
  
  if (type === 'success') {
    messageDiv.style.background = 'rgba(139, 69, 19, 0.1)';
    messageDiv.style.color = '#8B4513';
    messageDiv.style.border = '1px solid rgba(139, 69, 19, 0.3)';
  } else {
    messageDiv.style.background = 'rgba(220, 53, 69, 0.1)';
    messageDiv.style.color = '#dc3545';
    messageDiv.style.border = '1px solid rgba(220, 53, 69, 0.3)';
  }
  
  setTimeout(() => {
    if (messageDiv) {
      messageDiv.style.opacity = '0';
      setTimeout(() => {
        if (messageDiv) messageDiv.remove();
      }, 300);
    }
  }, 5000);
}

// Quick booking form handling
const bookingForm = document.querySelector('.quick-booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = this.querySelector('input[placeholder="Your Name"]')?.value;
    const email = this.querySelector('input[placeholder="Email Address"]')?.value;
    const packageSelect = this.querySelector('select')?.value;
    
    if (!name || !email || !packageSelect) {
      alert('Please fill in all required fields');
      return;
    }
    
    const submitBtn = this.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Request Sent!';
      submitBtn.style.background = '#8B4513';
      this.reset();
      
      setTimeout(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = 'linear-gradient(95deg, #8B4513, #A0522D)';
        submitBtn.disabled = false;
      }, 3000);
      
      alert('Booking request sent! We\'ll contact you within 24 hours to confirm.');
    }, 1000);
  });
}

// Pricing options selection
const pricingOptions = document.querySelectorAll('.pricing-option');
if (pricingOptions.length > 0) {
  pricingOptions.forEach(option => {
    option.addEventListener('click', () => {
      pricingOptions.forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');
      const packageName = option.querySelector('.option-name')?.innerText;
      const bookingSelect = document.querySelector('.quick-booking-form select');
      if (bookingSelect && packageName) {
        bookingSelect.value = packageName;
      }
    });
  });
}

// Scroll reveal animations
const revealElements = document.querySelectorAll('.stat-card, .service-card, .grid-item, .testimonial-card, .award-card, .timeline-item');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// Keyboard support for lightbox
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const lightbox = document.querySelector('[style*="position: fixed"][style*="z-index: 2000"]');
    if (lightbox) {
      lightbox.remove();
    }
  }
});

// Active nav link highlighting based on scroll
const sections = document.querySelectorAll('section[id]');
function updateActiveNav() {
  let current = '';
  const scrollPosition = window.scrollY + 150;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  const navItems = document.querySelectorAll('.nav-links a');
  navItems.forEach(item => {
    item.classList.remove('active');
    if (item.getAttribute('href') === `#${current}`) {
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// Add custom style for active nav link
const style = document.createElement('style');
style.textContent = `
  .nav-links a.active {
    color: #8B4513;
  }
  .nav-links a.active:after {
    width: 100%;
  }
  .grid-item img {
    opacity: 1 !important;
    visibility: visible !important;
  }
`;
document.head.appendChild(style);

// Run all initialization functions when page loads
window.addEventListener('DOMContentLoaded', () => {
  forceImageLoad();
  setTimeout(setupLightbox, 200);
  setTimeout(forceImageLoad, 500);
});

// Final image check on full page load
window.addEventListener('load', () => {
  forceImageLoad();
  setupLightbox();
  
  // Double-check all images are visible
  const allImages = document.querySelectorAll('img');
  allImages.forEach(img => {
    if (!img.complete || img.naturalWidth === 0) {
      // Try to reload if image failed
      const src = img.src;
      if (src && !src.includes('undefined') && !src.includes('placeholder')) {
        img.src = src + '?t=' + Date.now();
      }
    }
  });
});

// Fix hero text visibility on mobile devices
function fixHeroTextOnMobile() {
  const heroTitle = document.querySelector('.hero-content h1');
  const heroSubtitle = document.querySelector('.hero-content p');
  
  if (window.innerWidth <= 768) {
    if (heroTitle) {
      heroTitle.style.background = 'none';
      heroTitle.style.color = '#FFD700';
      heroTitle.style.webkitBackgroundClip = 'unset';
      heroTitle.style.backgroundClip = 'unset';
    }
    if (heroSubtitle) {
      heroSubtitle.style.background = 'none';
      heroSubtitle.style.color = '#FFD700';
      heroSubtitle.style.webkitBackgroundClip = 'unset';
      heroSubtitle.style.backgroundClip = 'unset';
    }
  } else {
    if (heroTitle) {
      heroTitle.style.background = 'linear-gradient(135deg, #FFD700, #F0B90B, #FFD700)';
      heroTitle.style.webkitBackgroundClip = 'text';
      heroTitle.style.backgroundClip = 'text';
      heroTitle.style.color = 'transparent';
    }
    if (heroSubtitle) {
      heroSubtitle.style.background = 'linear-gradient(135deg, #FFD700, #F0B90B)';
      heroSubtitle.style.webkitBackgroundClip = 'text';
      heroSubtitle.style.backgroundClip = 'text';
      heroSubtitle.style.color = 'transparent';
    }
  }
}

// Run on load and resize
window.addEventListener('load', fixHeroTextOnMobile);
window.addEventListener('resize', fixHeroTextOnMobile);