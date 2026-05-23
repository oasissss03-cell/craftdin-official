const nav = document.querySelector(".nav");
const menuButton = document.querySelector(".menu-button");
const modalBackdrop = document.querySelector(".modal-backdrop");
const modalTitle = document.querySelector("#modalTitle");
const modalKicker = document.querySelector("#modalKicker");
const closeModal = document.querySelector(".close-modal");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll("[data-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    const mode = button.dataset.modal;
    modalTitle.textContent = mode === "register" ? "Create your CraftdIn account" : "Log in to CraftdIn";
    modalKicker.textContent = mode === "register" ? "Join the network" : "Welcome back";
    modalBackdrop.hidden = false;
  });
});

function hideModal() {
  modalBackdrop.hidden = true;
}

closeModal?.addEventListener("click", hideModal);
modalBackdrop?.addEventListener("click", (event) => {
  if (event.target === modalBackdrop) hideModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modalBackdrop.hidden) hideModal();
});

function setupFilterGroup({ groupSelector, itemSelector, searchSelector }) {
  const group = document.querySelector(groupSelector);
  const search = document.querySelector(searchSelector);
  const items = document.querySelectorAll(itemSelector);
  if (!group || !items.length) return;

  let activeFilter = "all";

  function applyFilters() {
    const query = search?.value.trim().toLowerCase() || "";
    items.forEach((item) => {
      const categories = item.dataset.category || "";
      const categoryMatch = activeFilter === "all" || categories.split(" ").includes(activeFilter);
      const textMatch = item.textContent.toLowerCase().includes(query);
      item.classList.toggle("hidden", !(categoryMatch && textMatch));
    });
  }

  group.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      group.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      applyFilters();
    });
  });

  search?.addEventListener("input", applyFilters);
}

setupFilterGroup({
  groupSelector: '[data-filter-group="server"]',
  itemSelector: ".server-card",
  searchSelector: "#serverSearch"
});

setupFilterGroup({
  groupSelector: '[data-filter-group="talent"]',
  itemSelector: ".talent-row",
  searchSelector: "#talentSearch"
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll("[data-count]").forEach((number) => {
      const target = Number(number.dataset.count);
      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        number.textContent = Math.round(target * eased).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
      }

      requestAnimationFrame(tick);
    });
    statObserver.unobserve(entry.target);
  });
}, { threshold: 0.45 });

document.querySelectorAll(".stats").forEach((element) => statObserver.observe(element));
