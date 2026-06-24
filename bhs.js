/* ============================================================
   BHS Page Interactions
   - 3D tilt-on-hover for every BHS image (4 sections)
   - Click-to-enlarge lightbox (Escape / click outside / X to close)
   - Fade-in on scroll for .bhs-fade elements
   - Scroll-spy: highlight active section in sticky jump bar
   - Smooth-scroll with offset for sticky header
   ============================================================ */

(() => {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------
     1. 3D TILT EFFECT (applied to every [data-tilt] image card)
     ------------------------------------------------------------ */
  const tiltEls = document.querySelectorAll(".bhs-image-wrap[data-tilt]");

  if (!prefersReducedMotion) {
    tiltEls.forEach((el) => attachTilt(el));
  }

  function attachTilt(el) {
    const MAX_TILT = 7; // degrees
    let frameId = null;
    let pendingX = 0;
    let pendingY = 0;

    const apply = () => {
      el.style.transform = `perspective(1000px) rotateX(${pendingY}deg) rotateY(${pendingX}deg) translateZ(0)`;
      frameId = null;
    };

    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      pendingX = (px - 0.5) * 2 * MAX_TILT;
      pendingY = -(py - 0.5) * 2 * MAX_TILT;
      if (!frameId) frameId = requestAnimationFrame(apply);
    });

    el.addEventListener("mouseenter", () => {
      el.style.transition = "box-shadow 0.5s ease";
    });

    el.addEventListener("mouseleave", () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = null;
      el.style.transition =
        "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.5s ease";
      el.style.transform = "";
    });
  }

  /* ------------------------------------------------------------
     2. LIGHTBOX (click any image to enlarge)
     ------------------------------------------------------------ */
  tiltEls.forEach((el) => {
    el.addEventListener("click", () => {
      const img = el.querySelector("img");
      if (!img) return;
      openLightbox(img.currentSrc || img.src, img.alt || "Image");
    });
  });

  function openLightbox(src, alt) {
    if (document.querySelector(".bhs-lightbox")) return;

    const overlay = document.createElement("div");
    overlay.className = "bhs-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", alt);
    overlay.innerHTML = `
      <button type="button" class="bhs-lightbox-close" aria-label="Close enlarged image">&times;</button>
      <img src="${src}" alt="${alt}" />
    `;
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => overlay.classList.add("show"));

    const close = () => {
      overlay.classList.remove("show");
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      setTimeout(() => overlay.remove(), 320);
    };

    const onKey = (e) => {
      if (e.key === "Escape") close();
    };

    overlay.addEventListener("click", (e) => {
      if (
        e.target === overlay ||
        e.target.classList.contains("bhs-lightbox-close")
      ) {
        close();
      }
    });

    document.addEventListener("keydown", onKey);
  }

  /* ------------------------------------------------------------
     3. FADE-IN ON SCROLL
     ------------------------------------------------------------ */
  const fadeTargets = document.querySelectorAll(".bhs-fade");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const fadeObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            fadeObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    fadeTargets.forEach((el) => fadeObs.observe(el));
  } else {
    fadeTargets.forEach((el) => el.classList.add("in-view"));
  }

  /* ------------------------------------------------------------
     4. SCROLL-SPY for sticky jump bar
     ------------------------------------------------------------ */
  const jumpLinks = document.querySelectorAll(".bhs-jumpbar a[data-jump]");
  const sections = Array.from(jumpLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const setActive = (id) => {
      jumpLinks.forEach((a) => {
        a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
      });
    };

    const spy = new IntersectionObserver(
      (entries) => {
        // pick the entry with greatest intersection ratio that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ------------------------------------------------------------
     5. SMOOTH SCROLL with sticky-header offset
     ------------------------------------------------------------ */
  jumpLinks.forEach((a) => {
    a.addEventListener("click", (e) => {
      const targetId = a.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      history.replaceState(null, "", targetId);
    });
  });
})();


