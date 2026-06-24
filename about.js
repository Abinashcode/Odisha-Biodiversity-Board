const nodes = document.querySelectorAll(".hover-glow");
nodes.forEach((node) => {
  node.addEventListener("mouseenter", () => {
    node.classList.add("active");
  });
  node.addEventListener("mouseleave", () => {
    node.classList.remove("active");
  });
});

function observeRevealElements(selector) {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) {
    return;
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const delay = Number(entry.target.dataset.revealDelay || 0);
        window.setTimeout(() => {
          entry.target.classList.add("visible");
        }, delay);

        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

observeRevealElements(".fade-in-up");
observeRevealElements(".about-reveal");

const readToggleBtn = document.getElementById("readToggleBtn");
const moreContent = document.getElementById("moreContent");

if (readToggleBtn && moreContent) {
  readToggleBtn.addEventListener("click", () => {
    const isExpanded = moreContent.classList.toggle("expanded");
    readToggleBtn.classList.toggle("expanded", isExpanded);
    readToggleBtn.textContent = isExpanded ? "Show Less" : "Read More";
    readToggleBtn.setAttribute("aria-expanded", String(isExpanded));
  });
}

const bhsButtons = document.querySelectorAll("[data-bhs-target]");
const bhsPanels = document.querySelectorAll(".bhs-panel");

if (bhsButtons.length > 0 && bhsPanels.length > 0) {
  bhsButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.getAttribute("data-bhs-target");
      const targetPanel = document.getElementById(targetId);
      if (!targetPanel) {
        return;
      }

      const shouldOpen = !targetPanel.classList.contains("open");

      bhsButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-expanded", "false");
      });

      bhsPanels.forEach((panel) => {
        panel.classList.remove("open");
      });

      if (shouldOpen) {
        button.classList.add("active");
        button.setAttribute("aria-expanded", "true");
        targetPanel.classList.add("open");
        targetPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
}
