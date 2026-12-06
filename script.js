const section = document.querySelector(".transformation");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function updatePaintProgress() {
  if (!section || reducedMotion.matches) return;

  const distance = section.offsetHeight - window.innerHeight;
  const travelled = Math.max(0, -section.getBoundingClientRect().top);
  const progress = distance > 0 ? Math.min(1, Math.max(0, travelled / distance)) : 0;

  section.style.setProperty("--progress", progress.toFixed(4));
}

let ticking = false;
function requestPaintUpdate() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updatePaintProgress();
    ticking = false;
  });
}

window.addEventListener("scroll", requestPaintUpdate, { passive: true });
window.addEventListener("resize", requestPaintUpdate);
updatePaintProgress();
