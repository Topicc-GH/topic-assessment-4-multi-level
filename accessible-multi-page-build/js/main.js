const navToggle = document.querySelector("[data-nav-toggle]");
const primaryLinks = document.querySelector("#primary-links");
const menuToggles = Array.from(document.querySelectorAll("[data-menu-toggle]"));

function closeMenu(button, restoreFocus) {
  const panel = document.getElementById(button.getAttribute("aria-controls"));
  button.setAttribute("aria-expanded", "false");
  panel.hidden = true;

  if (restoreFocus) {
    button.focus();
  }
}

function closeAllMenus(restoreFocus) {
  menuToggles.forEach((button) => {
    if (button.getAttribute("aria-expanded") === "true") {
      closeMenu(button, restoreFocus);
    }
  });
}

menuToggles.forEach((button) => {
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    closeAllMenus(false);

    if (!isOpen) {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      panel.hidden = false;
      button.setAttribute("aria-expanded", "true");
      panel.querySelector("a").focus();
    }
  });
});

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  primaryLinks.dataset.open = String(!isOpen);

  if (isOpen) {
    closeAllMenus(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") {
    return;
  }

  const openToggle = menuToggles.find((button) => button.getAttribute("aria-expanded") === "true");
  if (openToggle) {
    closeMenu(openToggle, true);
  } else if (navToggle.getAttribute("aria-expanded") === "true") {
    navToggle.click();
    navToggle.focus();
  }
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-bar") && !event.target.closest("[data-nav-toggle]")) {
    closeAllMenus(false);

    if (navToggle.getAttribute("aria-expanded") === "true") {
      navToggle.setAttribute("aria-expanded", "false");
      primaryLinks.dataset.open = "false";
    }
  }
});

primaryLinks.addEventListener("click", (event) => {
  if (event.target.closest("a") && navToggle.getAttribute("aria-expanded") === "true") {
    navToggle.setAttribute("aria-expanded", "false");
    primaryLinks.dataset.open = "false";
  }
});

