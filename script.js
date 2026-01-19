(function () {
  // 1) Defina o checkout aqui (uma vez só)
  const CHECKOUT_URL = "https://pay.kiwify.com.br/60jx1n6";

  // Aplica em todos os botões/links com data-checkout
  document.querySelectorAll("[data-checkout]").forEach((el) => {
    el.setAttribute("href", CHECKOUT_URL);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  // Ano no rodapé
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Menu mobile
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-expanded", String(!isOpen));
      mobileMenu.hidden = isOpen;
    });

    mobileMenu.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      hamburger.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    });
  }

  // Scroll suave para âncoras internas
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;

    const href = a.getAttribute("href");
    if (!href || href.length < 2) return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // CTA fixo aparece depois do hero
  const sticky = document.getElementById("stickyCta");
  const hero = document.querySelector(".hero");
  if (sticky && hero) {
    const io = new IntersectionObserver(
      (entries) => {
        const heroVisible = entries[0]?.isIntersecting;
        sticky.classList.toggle("stickyCta--show", !heroVisible);
      },
      { threshold: 0.2 }
    );
    io.observe(hero);
  }

  // Lightbox
  const gallery = document.getElementById("gallery");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, altText) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = altText || "Imagem ampliada";
    lightbox.classList.add("lightbox--open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove("lightbox--open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  if (gallery) {
    gallery.addEventListener("click", (e) => {
      const btn = e.target.closest(".shot");
      if (!btn) return;

      const full = btn.getAttribute("data-full");
      const img = btn.querySelector("img");
      if (!full) return;

      openLightbox(full, img ? img.alt : "");
    });
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
})();
