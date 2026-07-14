// Menu mobile — abre/fecha a navegação em telas pequenas
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const headerInner = document.querySelector(".header-inner");

  if (toggle && headerInner) {
    toggle.addEventListener("click", () => {
      const isOpen = headerInner.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.textContent = isOpen ? "✕" : "☰";
    });
  }
});
