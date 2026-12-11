(() => {
  const sidebar = document.getElementById("sidebar");
  const toggle = document.querySelector(".menu-toggle");
  const crumb = document.getElementById("breadcrumb-current");
  const items = document.querySelectorAll(".nav-item");

  // Navegación: marca la sección activa y actualiza el breadcrumb
  items.forEach((item) => {
    item.addEventListener("click", () => {
      items.forEach((i) => i.removeAttribute("aria-current"));
      item.setAttribute("aria-current", "page");
      crumb.textContent = item.dataset.label;
      sidebar.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Menú móvil
  toggle.addEventListener("click", () => {
    const open = sidebar.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") sidebar.classList.remove("is-open");
  });
})();
