// ===================================
// Navigation Functionality
// ===================================

const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

// Navbar scroll effect
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  // Add scrolled class for styling
  if (currentScroll > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  lastScroll = currentScroll;
});

// Mobile menu toggle
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
  document.body.style.overflow = navMenu.classList.contains("active")
    ? "hidden"
    : "";
});

// Close mobile menu when clicking on a link
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.style.overflow = "";
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!navbar.contains(e.target) && navMenu.classList.contains("active")) {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// ===================================
// Active Navigation Link on Scroll
// ===================================

const sections = document.querySelectorAll("section[id]");

function setActiveNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove("active"));
      if (navLink) {
        navLink.classList.add("active");
      }
    }
  });
}

window.addEventListener("scroll", setActiveNavLink);

// ===================================
// Smooth Scroll with Offset
// ===================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Skip if it's just "#"
    if (href === "#") {
      e.preventDefault();
      return;
    }

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      e.preventDefault();
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = targetElement.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ===================================
// Intersection Observer for Animations
// ===================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for fade-in animation
const animateOnScroll = document.querySelectorAll(
  ".skill-category, .project-card, .timeline-item, .service-card, .contact-card, .highlight-item"
);

animateOnScroll.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
  observer.observe(el);
});

// ===================================
// Typing Effect for Hero Section (Optional Enhancement)
// ===================================

function createTypingEffect() {
  const subtitleElement = document.querySelector(".hero-subtitle");
  if (!subtitleElement) return;

  const originalText = subtitleElement.textContent;
  subtitleElement.textContent = "";
  let charIndex = 0;

  function typeChar() {
    if (charIndex < originalText.length) {
      subtitleElement.textContent += originalText.charAt(charIndex);
      charIndex++;
      setTimeout(typeChar, 100);
    }
  }

  // Start typing after a short delay
  setTimeout(typeChar, 500);
}

// Uncomment to enable typing effect
// createTypingEffect();

// ===================================
// Skill Tags Hover Effect Enhancement
// ===================================

const skillTags = document.querySelectorAll(".skill-tag");

skillTags.forEach((tag) => {
  tag.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-4px) scale(1.05)";
  });

  tag.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)";
  });
});

// ===================================
// Dynamic Year in Footer
// ===================================

const footerYear = document.querySelector(".footer-bottom p");
if (footerYear) {
  const currentYear = new Date().getFullYear();
  footerYear.innerHTML = footerYear.innerHTML.replace("2025", currentYear);
}

// ===================================
// Parallax Effect for Hero Background
// ===================================

const heroOrbs = document.querySelectorAll(".gradient-orb");

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const parallaxSpeed = 0.5;

  heroOrbs.forEach((orb, index) => {
    const speed = parallaxSpeed * (index + 1);
    orb.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// ===================================
// Code Window Syntax Highlighting Animation
// ===================================

function animateCodeWindow() {
  const codeLines = document.querySelectorAll(".code-content code span");

  codeLines.forEach((line, index) => {
    line.style.opacity = "0";
    line.style.animation = `fadeIn 0.3s ease-out ${index * 0.1}s forwards`;
  });
}

// Add fadeIn animation
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateX(-10px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
`;
document.head.appendChild(style);

// Trigger code animation when page loads
window.addEventListener("load", () => {
  setTimeout(animateCodeWindow, 800);
});

// ===================================
// Performance: Debounce Scroll Events
// ===================================

function debounce(func, wait) {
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

// Apply debounce to scroll-heavy functions
const debouncedSetActiveNavLink = debounce(setActiveNavLink, 50);
window.addEventListener("scroll", debouncedSetActiveNavLink);

// ===================================
// Accessibility: Focus Management
// ===================================

// Add focus visible class for keyboard navigation
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    document.body.classList.add("keyboard-nav");
  }
});

document.addEventListener("mousedown", () => {
  document.body.classList.remove("keyboard-nav");
});

// Add keyboard navigation styles
const keyboardNavStyle = document.createElement("style");
keyboardNavStyle.textContent = `
    body:not(.keyboard-nav) *:focus {
        outline: none;
    }
    
    body.keyboard-nav *:focus {
        outline: 2px solid var(--color-primary);
        outline-offset: 4px;
    }
`;
document.head.appendChild(keyboardNavStyle);

// ===================================
// Easter Egg: Konami Code
// ===================================

let konamiCode = [];
const konamiPattern = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

document.addEventListener("keydown", (e) => {
  konamiCode.push(e.key);
  konamiCode = konamiCode.slice(-10);

  if (konamiCode.join("") === konamiPattern.join("")) {
    activateEasterEgg();
  }
});

function activateEasterEgg() {
  // Create a fun animation effect
  const orbs = document.querySelectorAll(".gradient-orb");
  orbs.forEach((orb) => {
    orb.style.animation =
      "float 2s ease-in-out infinite, rainbow 3s linear infinite";
  });

  // Add rainbow animation
  const rainbowStyle = document.createElement("style");
  rainbowStyle.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg) blur(80px); }
            100% { filter: hue-rotate(360deg) blur(80px); }
        }
    `;
  document.head.appendChild(rainbowStyle);

  // Show a message
  console.log("🎉 Easter egg activated! Enjoy the rainbow effect!");
}

// ===================================
// Loading Animation
// ===================================

window.addEventListener("load", () => {
  document.body.classList.add("loaded");

  // Fade in hero content
  const heroContent = document.querySelector(".hero-content");
  const heroImage = document.querySelector(".hero-image");

  if (heroContent) {
    heroContent.style.animation = "fadeInUp 0.8s ease-out";
  }

  if (heroImage) {
    heroImage.style.animation = "fadeInUp 0.8s ease-out 0.2s both";
  }
});

// ===================================
// Console Message
// ===================================

console.log(
  "%c👋 Hello, Developer!",
  "font-size: 20px; font-weight: bold; color: #6a5aff;"
);
console.log(
  "%cThanks for checking out my portfolio!",
  "font-size: 14px; color: #888;"
);
console.log(
  "%cBuilt with HTML, CSS, and Vanilla JavaScript",
  "font-size: 12px; color: #666;"
);
console.log(
  "%cTry the Konami Code for a surprise! ⬆️⬆️⬇️⬇️⬅️➡️⬅️➡️BA",
  "font-size: 12px; color: #6a5aff;"
);

// ===================================
// Initialize
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  // Set initial active nav link
  setActiveNavLink();

  // Add loaded class to body
  setTimeout(() => {
    document.body.classList.add("loaded");
  }, 100);
});
