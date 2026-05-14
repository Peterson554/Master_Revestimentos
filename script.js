const header = document.querySelector("[data-header]");
const heroMedia = document.querySelector(".hero-media");
const counters = document.querySelectorAll("[data-counter]");

// Alterna o estilo do cabeçalho quando a página sai do topo.
const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
};

// Move levemente a imagem do hero para criar o efeito parallax.
const updateParallax = () => {
  if (!heroMedia) return;
  const offset = Math.min(window.scrollY * 0.18, 120);
  heroMedia.style.setProperty("--parallax", `${offset}px`);
};

window.addEventListener("scroll", () => {
  updateHeader();
  updateParallax();
});

updateHeader();
updateParallax();

// Formata os contadores no padrão brasileiro.
const formatNumber = (value) => new Intl.NumberFormat("pt-BR").format(value);

// Anima cada número do zero até o valor final declarado no HTML.
const animateCounter = (element) => {
  const target = Number(element.dataset.counter);
  const duration = 1400;
  const start = performance.now();

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    element.textContent = `${element.dataset.prefix || ""}${formatNumber(value)}`;

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  };

  requestAnimationFrame(tick);
};

// Dispara os contadores apenas quando a seção de números aparece na tela.
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.45 }
);

counters.forEach((counter) => observer.observe(counter));
