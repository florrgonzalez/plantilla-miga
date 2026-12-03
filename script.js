
// ==============================
// MIGA — INTERACCIONES
// ==============================


// MENÚ MOBILE

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuToggle && nav) {

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );
  });

  // Cerrar menú al seleccionar una sección

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    });
  });

  // Cerrar menú al pasar a escritorio

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      nav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    }
  });

}


// ANIMACIONES AL HACER SCROLL

const revealElements = document.querySelectorAll(`
  .section-meta,
  .manifesto-content,
  .category-card,
  .menu-heading,
  .menu-category,
  .menu-note,
  .favorite-card,
  .statement-inner,
  .gallery-heading,
  .gallery-photo,
  .space-grid,
  .agenda-heading,
  .agenda-item,
  .community-grid,
  .instagram-grid,
  .visit-grid,
  .visit-map
`);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}


// APARICIÓN ESCALONADA

const staggerGroups = [
  ".categories .category-card",
  ".favorites-grid .favorite-card",
  ".gallery-grid .gallery-photo",
  ".agenda-list .agenda-item"
];

staggerGroups.forEach(selector => {

  document.querySelectorAll(selector).forEach((element, index) => {
    element.style.transitionDelay = `${index * 120}ms`;
  });

});


// NAVEGACIÓN DE LA CARTA

const menuTabs = document.querySelectorAll(".menu-tab");

menuTabs.forEach(tab => {

  tab.addEventListener("click", () => {

    menuTabs.forEach(item => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

  });

});


// CAMBIAR PESTAÑA SEGÚN LA SECCIÓN VISIBLE

const menuSections = document.querySelectorAll(".menu-category");

if ("IntersectionObserver" in window) {

  const menuObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        const activeTab = document.querySelector(
          `.menu-tab[href="#${entry.target.id}"]`
        );

        if (activeTab) {

          menuTabs.forEach(tab => {
            tab.classList.remove("active");
          });

          activeTab.classList.add("active");

        }

      }

    });

  }, {
    rootMargin: "-20% 0px -60% 0px"
  });

  menuSections.forEach(section => {
    menuObserver.observe(section);
  });

}


// CERRAR FAQ O ELEMENTOS AL HACER CLICK
// (Preparado para futuras secciones desplegables)


// AÑO AUTOMÁTICO

const yearElements = document.querySelectorAll("[data-year]");

yearElements.forEach(element => {
  element.textContent = new Date().getFullYear();
});


// EFECTO EN EL HEADER AL HACER SCROLL

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

  if (!header) return;

  if (window.scrollY > 80) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }

});


// PAUSAR LA CINTA CUANDO EL USUARIO INTERACTÚA

const marquee = document.querySelector(".marquee");

if (marquee) {

  marquee.addEventListener("mouseenter", () => {
    marquee.querySelector(".marquee-track").style.animationPlayState = "paused";
  });

  marquee.addEventListener("mouseleave", () => {
    marquee.querySelector(".marquee-track").style.animationPlayState = "running";
  });

}
