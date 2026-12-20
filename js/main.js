/* =============================================
   ANUGRAHA CONSTRUCTIONS – MAIN JS
   main.js
   ============================================= */

"use strict";

/* ---- PRELOADER ---- */
window.addEventListener("load", function () {
    const preloader = document.getElementById("preloader");

    if (preloader) {
        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";

        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
    }
});

/* ---- CUSTOM CURSOR ---- */
const cursorDot  = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  if (cursorDot) {
    cursorDot.style.left = mouseX + "px";
    cursorDot.style.top  = mouseY + "px";
  }
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  if (cursorRing) {
    cursorRing.style.left = ringX + "px";
    cursorRing.style.top  = ringY + "px";
  }
  requestAnimationFrame(animateRing);
}
animateRing();

/* ---- NAVBAR ---- */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");

  // Back to top
  const btn = document.getElementById("backToTop");
  if (btn) {
    if (window.scrollY > 500) btn.classList.add("visible");
    else btn.classList.remove("visible");
  }
});

hamburger?.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  mobileMenu.classList.toggle("open");
});

// Close mobile menu on link click
document.querySelectorAll(".mob-link").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    mobileMenu.classList.remove("open");
  });
});

/* ---- BACK TO TOP ---- */
document.getElementById("backToTop")?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ---- FLOATING PARTICLES ---- */
function createParticles() {
  const container = document.getElementById("particles");
  if (!container) return;

  const colors = ["#C9952A", "#E8B84B", "#ffffff", "#8B1A1A"];
  const count = 30;

  for (let i = 0; i < count; i++) {
    const p = document.createElement("div");
    p.classList.add("particle");
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.2 + 0.05};
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ---- SCROLL REVEAL (Intersection Observer) ---- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".scroll-reveal").forEach(el => {
  revealObserver.observe(el);
});

/* ---- COUNTER ANIMATION ---- */
function animateCounter(el) {
  const target = parseInt(el.getAttribute("data-target"));
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".stat-num").forEach(el => counterObserver.observe(el));

/* ---- TESTIMONIALS SLIDER ---- */
const track = document.getElementById("testiTrack");
const dotsContainer = document.getElementById("testiDots");
const cards = track?.querySelectorAll(".testi-card");
let currentSlide = 0;
let autoSlideInterval;

function buildDots() {
  if (!cards || !dotsContainer) return;
  cards.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "testi-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  if (!track || !cards) return;
  currentSlide = (index + cards.length) % cards.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll(".testi-dot").forEach((d, i) => {
    d.classList.toggle("active", i === currentSlide);
  });
}

function startAutoSlide() {
  autoSlideInterval = setInterval(() => goToSlide(currentSlide + 1), 4500);
}
function stopAutoSlide() { clearInterval(autoSlideInterval); }

document.getElementById("testiPrev")?.addEventListener("click", () => {
  stopAutoSlide(); goToSlide(currentSlide - 1); startAutoSlide();
});
document.getElementById("testiNext")?.addEventListener("click", () => {
  stopAutoSlide(); goToSlide(currentSlide + 1); startAutoSlide();
});

buildDots();
startAutoSlide();

/* ---- CONTACT FORM ---- */
document.getElementById("contactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = e.target.querySelector("button[type=submit]");
  const success = document.getElementById("formSuccess");
  if (btn) { btn.textContent = "Sending..."; btn.disabled = true; }
  setTimeout(() => {
    if (btn) { btn.textContent = "Send Enquiry →"; btn.disabled = false; }
    if (success) { success.classList.add("show"); }
    e.target.reset();
    setTimeout(() => success?.classList.remove("show"), 5000);
  }, 1200);
});

/* ---- SMOOTH ANCHOR SCROLL ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href");
    if (id === "#") return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ============================================
   PROJECT PHOTOS SYSTEM
   To add photos: call addProjectPhoto(config)
   ============================================ */

const projectsGrid = document.getElementById("projectsGrid");

/**
 * Add a project photo to the gallery.
 * @param {Object} config
 * @param {string} config.src      - Image path (e.g. "images/project1.jpg")
 * @param {string} config.title    - Project name
 * @param {string} config.location - Location label
 * @param {boolean} [config.tall]  - If true, card spans 2 rows
 */
function addProjectPhoto({ src, title, location, tall = false }) {
  if (!projectsGrid) return;

  const card = document.createElement("div");
  card.className = "project-real-card scroll-reveal" + (tall ? " tall" : "");
  if (tall) card.style.gridRow = "span 2";
  card.style.height = tall ? "auto" : "220px";
  card.style.minHeight = tall ? "456px" : "220px";

  card.innerHTML = `
    <img src="${src}" alt="${title}" loading="lazy" />
    <div class="overlay">
      <div class="overlay-text">
        <h4>${title}</h4>
        <p>📍 ${location}</p>
      </div>
    </div>
  `;

  // Lightbox click
  card.addEventListener("click", () => openLightbox(src, title + " – " + location));

  projectsGrid.appendChild(card);
  revealObserver.observe(card);
}

/* ----
   EXAMPLE USAGE – Uncomment & fill in your actual image paths:

   addProjectPhoto({ src: "images/villa1.jpg",  title: "Residential Villa",       location: "JP Nagar, Bangalore",    tall: true  });
   addProjectPhoto({ src: "images/office1.jpg", title: "Commercial Office",       location: "Koramangala, Bangalore", tall: false });
   addProjectPhoto({ src: "images/interior1.jpg",title:"Living Room Interior",   location: "BDA Layout, Bangalore",  tall: false });
   addProjectPhoto({ src: "images/kitchen1.jpg",title: "Modular Kitchen",        location: "9th Phase, Bangalore",   tall: false });
   addProjectPhoto({ src: "images/duplex1.jpg", title: "Duplex Home",            location: "JP Nagar, Bangalore",    tall: true  });
   addProjectPhoto({ src: "images/reno1.jpg",   title: "Full Home Renovation",   location: "Bangalore South",        tall: false });

   ---- */

/* ---- LIGHTBOX ---- */
let lightboxEl = null;

function openLightbox(src, caption) {
  if (!lightboxEl) {
    lightboxEl = document.createElement("div");
    lightboxEl.className = "lightbox";
    lightboxEl.innerHTML = `
      <button class="lightbox-close" id="lbClose">✕</button>
      <img id="lbImg" src="" alt="" />
      <div class="lightbox-caption" id="lbCaption"></div>
    `;
    document.body.appendChild(lightboxEl);
    document.getElementById("lbClose").addEventListener("click", closeLightbox);
    lightboxEl.addEventListener("click", (e) => { if (e.target === lightboxEl) closeLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
  }
  document.getElementById("lbImg").src = src;
  document.getElementById("lbCaption").textContent = caption || "";
  lightboxEl.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxEl?.classList.remove("active");
  document.body.style.overflow = "";
}

/* ---- CURSOR: HIDE ON MOBILE ---- */
if (window.innerWidth < 768) {
  cursorDot?.remove();
  cursorRing?.remove();
  document.body.style.cursor = "default";
  document.querySelectorAll("*").forEach(el => {
    if (getComputedStyle(el).cursor === "none") el.style.cursor = "auto";
  });
}

/* ---- ACTIVE NAV HIGHLIGHT ON SCROLL ---- */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = "";
        if (link.getAttribute("href") === "#" + entry.target.id) {
          link.style.color = "var(--gold)";
        }
      });
    }
  });
}, { rootMargin: "-50% 0px -50% 0px" });

sections.forEach(s => sectionObserver.observe(s));

/* ---- LOG HINT FOR DEVELOPERS ---- */
console.log(`
%c🏗️ ANUGRAHA CONSTRUCTIONS WEBSITE
%cTo add project photos, call in browser console:
  addProjectPhoto({ src: "images/myPhoto.jpg", title: "Project Name", location: "City", tall: false })

Or add directly in main.js – see the EXAMPLE USAGE section.
`, "color:#C9952A;font-size:16px;font-weight:bold;", "color:#888;font-size:12px;");