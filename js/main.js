/* ============================================================
   Restoran Santap Corner — Main Script
   ============================================================ */

(function () {
  "use strict";

  /* ----- DOM Elements ----- */
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const backToTop = document.getElementById("backToTop");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const galleryItems = document.querySelectorAll(".gallery-item img");
  const revealElements = document.querySelectorAll(".reveal");
  const sections = document.querySelectorAll("section[id]");

  /* ============================
     Mobile Navigation Toggle
     ============================ */
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("active");
    navToggle.setAttribute("aria-expanded", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  /* Close mobile menu when a link is clicked */
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  /* ============================
     Navbar Background on Scroll
     ============================ */
  function handleNavScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  /* ============================
     Active Navigation Highlight
     ============================ */
  function highlightActiveNav() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === "#" + id) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  /* ============================
     Back to Top Button
     ============================ */
  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add("visible");
    } else {
      backToTop.classList.remove("visible");
    }
  }

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ============================
     Scroll Event (combined)
     ============================ */
  let ticking = false;

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleNavScroll();
        highlightActiveNav();
        handleBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  });

  /* Trigger on load */
  handleNavScroll();
  highlightActiveNav();

  /* ============================
     Scroll Reveal (Intersection Observer)
     ============================ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ============================
     Gallery Lightbox
     ============================ */
  let currentGalleryIndex = 0;
  const galleryImages = Array.from(galleryItems);

  function openLightbox(index) {
    currentGalleryIndex = index;
    const img = galleryImages[index];
    /* Use a higher-res version by swapping width param */
    const src = img.src.replace(/w=\d+/, "w=1400");
    lightboxImg.src = src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showPrev() {
    currentGalleryIndex =
      (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    const img = galleryImages[currentGalleryIndex];
    lightboxImg.src = img.src.replace(/w=\d+/, "w=1400");
    lightboxImg.alt = img.alt;
  }

  function showNext() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    const img = galleryImages[currentGalleryIndex];
    lightboxImg.src = img.src.replace(/w=\d+/, "w=1400");
    lightboxImg.alt = img.alt;
  }

  galleryImages.forEach((img, i) => {
    img.parentElement.addEventListener("click", () => openLightbox(i));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", showPrev);
  lightboxNext.addEventListener("click", showNext);

  /* Close lightbox on backdrop click */
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* Keyboard navigation */
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });

  /* ============================
     Lazy Loading (native + fallback)
     ============================ */
  if ("loading" in HTMLImageElement.prototype) {
    /* Browser supports native lazy loading — already set in HTML */
  } else {
    /* Fallback: use Intersection Observer for lazy loading */
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    const lazyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          lazyObserver.unobserve(img);
        }
      });
    });
    lazyImages.forEach((img) => lazyObserver.observe(img));
  }
})();
