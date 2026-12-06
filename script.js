const initials = document.querySelectorAll(".initial-link");

const revealObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  }
}, { threshold: 0.18 });

initials.forEach((letter) => revealObserver.observe(letter));
