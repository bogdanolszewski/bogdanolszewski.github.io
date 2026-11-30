const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuButton && siteNav) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

const cursorGlow = document.querySelector(".cursor-glow");
const cursorGlowEnabled = window.matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);

if (cursorGlow && cursorGlowEnabled.matches) {
  let frame = 0;
  let clientX = 0;
  let clientY = 0;

  const hideCursorGlow = () => {
    if (frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
    document.body.classList.remove("cursor-glow-visible");
  };

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;

    clientX = event.clientX;
    clientY = event.clientY;
    if (frame) return;

    frame = window.requestAnimationFrame(() => {
      cursorGlow.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
      document.body.classList.add("cursor-glow-visible");
      frame = 0;
    });
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", hideCursorGlow);
  window.addEventListener("blur", hideCursorGlow);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) hideCursorGlow();
  });
}
