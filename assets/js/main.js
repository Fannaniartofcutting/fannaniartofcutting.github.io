/*
 * Konfigurasi website
 * Isi nomorWhatsApp dengan kode negara dan nomor tanpa tanda +, spasi, atau strip.
 * Nomor WhatsApp Fannani AOC: 6282217429900. Ganti jika nomor berubah.
 */
const nomorWhatsApp = "6282217429900";

document.documentElement.classList.add("js");

const revealTargets = document.querySelectorAll(
  ".section-heading, .service-card, .service-showcase-card, .immersive-service-card, .cnc-material-showcase, .cnc-material-card, .cnc-prep-list article, .cnc-faq-list details, .feature-card, .project-card, .process-visual, .process-copy, .order-step, .contact-form, .contact-method, .callout-list, .two-col > *"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal");
    element.style.setProperty("--reveal-delay", `${(index % 4) * 90}ms`);
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    menuButton.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka menu");
      menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const quoteForm = document.querySelector("#quote-form");
if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const feedback = document.querySelector("#form-feedback");
    const cleanNumber = nomorWhatsApp.replace(/\D/g, "");

    if (!cleanNumber) {
      feedback.textContent = "Nomor WhatsApp belum diatur. Pengelola situs perlu mengisi nomorWhatsApp di assets/js/main.js.";
      feedback.classList.remove("success");
      return;
    }

    const formData = new FormData(quoteForm);
    const message = [
      "Halo, saya ingin konsultasi kebutuhan produksi.",
      `Nama: ${formData.get("nama")}`,
      `Layanan: ${formData.get("layanan")}`,
      `Kebutuhan: ${formData.get("detail")}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    feedback.textContent = "Pesan konsultasi siap dikirim melalui WhatsApp.";
    feedback.classList.add("success");
  });
}

const parallaxLayers = document.querySelectorAll("[data-parallax-speed]");
const reduceMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (parallaxLayers.length && !reduceMotionPreference.matches) {
  let parallaxFrame = 0;

  const updateParallax = () => {
    parallaxLayers.forEach((layer) => {
      const section = layer.closest(".order-section");
      if (!section) return;

      const bounds = section.getBoundingClientRect();
      const sectionCenter = bounds.top + bounds.height / 2;
      const distanceFromCenter = sectionCenter - window.innerHeight / 2;
      const speed = Number(layer.dataset.parallaxSpeed) || 0;
      const offset = Math.max(-120, Math.min(120, distanceFromCenter * speed));
      layer.style.setProperty("--parallax-y", `${offset.toFixed(1)}px`);
    });

    parallaxFrame = 0;
  };

  const requestParallaxUpdate = () => {
    if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(updateParallax);
  };

  window.addEventListener("scroll", requestParallaxUpdate, { passive: true });
  window.addEventListener("resize", requestParallaxUpdate);
  requestParallaxUpdate();
}



