/* ============================================================
   Awareness Programmes — Activity Tracker Interactions
   - Animated number counters (count-up on view)
   - Animated progress bars (fill on view)
   - Filter chips (filter timeline by category)
   - Timeline rail fill (driven by scroll position)
   - Fade-in on scroll
   ============================================================ */

(() => {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------
     1. ANIMATED COUNTERS (stat cards + progress labels)
     ------------------------------------------------------------ */
  function animateCounter(el, target, duration = 1400) {
    if (prefersReducedMotion) {
      el.textContent = target.toLocaleString();
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      el.textContent = Math.round(target * eased).toLocaleString();
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function initCounters() {
    const counters = document.querySelectorAll("[data-counter]");
    if (!counters.length) return;

    if (!("IntersectionObserver" in window)) {
      counters.forEach((el) =>
        animateCounter(el, parseInt(el.dataset.counter, 10) || 0)
      );
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.dataset.counter, 10) || 0;
            animateCounter(el, target);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((el) => obs.observe(el));
  }

  /* ------------------------------------------------------------
     2. PROGRESS BARS (fill on view)
     ------------------------------------------------------------ */
  function initProgressBars() {
    const bars = document.querySelectorAll(".awp-progress-fill[data-progress]");
    if (!bars.length) return;

    if (!("IntersectionObserver" in window)) {
      bars.forEach((b) => (b.style.width = b.dataset.progress + "%"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const b = entry.target;
            requestAnimationFrame(() => {
              b.style.width = b.dataset.progress + "%";
            });
            obs.unobserve(b);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((b) => obs.observe(b));
  }

  /* ------------------------------------------------------------
     3. FILTER CHIPS (filter timeline by category)
     ------------------------------------------------------------ */
  function initFilters() {
    const chips = document.querySelectorAll(".awp-chip");
    const items = document.querySelectorAll(".awp-item");
    const empty = document.querySelector(".awp-empty");
    if (!chips.length || !items.length) return;

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chips.forEach((c) => {
          c.classList.remove("is-active");
          c.setAttribute("aria-selected", "false");
        });
        chip.classList.add("is-active");
        chip.setAttribute("aria-selected", "true");

        const filter = chip.dataset.filter;
        let visible = 0;

        items.forEach((item) => {
          const cat = item.dataset.category;
          const show = filter === "all" || cat === filter;
          item.classList.toggle("is-hidden", !show);
          if (show) visible++;
        });

        if (empty) empty.hidden = visible > 0;

        // Re-flow rail fill after layout changes
        requestAnimationFrame(updateRailFill);
      });
    });
  }

  /* ------------------------------------------------------------
     4. TIMELINE RAIL FILL (scroll-driven progress)
     ------------------------------------------------------------ */
  let railEl, railFill;

  function updateRailFill() {
    if (!railEl || !railFill) return;
    const rect = railEl.getBoundingClientRect();
    const railTop = rect.top;
    const railHeight = railEl.offsetHeight;
    const triggerPoint = window.innerHeight * 0.5; // mid-viewport line

    // distance from rail's top to the trigger line
    const traveled = triggerPoint - railTop;
    const progress = Math.max(0, Math.min(1, traveled / railHeight));
    railFill.style.height = progress * 100 + "%";
  }

  function initRail() {
    railEl = document.querySelector(".awp-rail");
    railFill = document.querySelector(".awp-rail-fill");
    if (!railEl || !railFill) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateRailFill();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateRailFill, { passive: true });
    updateRailFill();
  }

  /* ------------------------------------------------------------
     5. FADE-IN ON SCROLL
     ------------------------------------------------------------ */
  function initFade() {
    const fadeTargets = document.querySelectorAll(".awp-fade");
    if (!fadeTargets.length) return;

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      fadeTargets.forEach((el) => el.classList.add("in-view"));
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    fadeTargets.forEach((el) => obs.observe(el));
  }

  /* ------------------------------------------------------------
     INIT
     ------------------------------------------------------------ */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* ------------------------------------------------------------
     6. MEDIA CAROUSELS (per-programme slides, smooth fade)
     Edit AWP_PROGRAMMES below — each entry matches data-awp-programme on the HTML article.
     ------------------------------------------------------------ */
  const AWP_PROGRAMMES = [
    {
      id: "nature-walk",
      title: "Nature Walk for Students",
      images: [
        { src: "./assets/awreness/demo-aws-img (3).jpeg", alt: "Mahendragiri valley forest landscape for nature walks" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Flame lily in forest undergrowth" },
        { src: "./assets/awreness/demo-aws-img (2).jpeg", alt: "Ceropegia candelabrum rare climber" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Forest hills and rocky landscape" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Wild orchid on mossy tree bark" },
      ],
    },
    {
      id: "waterbird-census",
      title: "Asian Waterbird Census",
      images: [
        { src: "./assets/awreness/demo-aws-img (2).png", alt: "Indian Spot-billed Ducks on wetland" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Brown-headed Gull with fish on water" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Satkosia Gorge Ramsar wetland site" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Egyptian vulture at wetland habitat" },
        {
          src: "./assets/awreness/no-img-slide.jpg",
          alt: "Black-naped Monarch bird in forest",
        },
      ],
    },
    {
      id: "radio-phase-1",
      title: "Radio Programmes — All India Radio, Cuttack",
      images: [
        { src: "./assets/awreness/demo-aws-img (1).jpeg", alt: "Odisha Biodiversity Board headquarters" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Odisha Biodiversity Board organogram" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Eastern Ghats biodiversity landscape" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Community awareness session illustration" },
      ],
    },
    {
      id: "radio-phase-2",
      title: "Radio Programmes — Phase 2",
      images: [
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Khandadhar waterfall and watershed landscape" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Buffalo in pond — agro-biodiversity" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Village community meeting illustration" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Biodiversity Management Committee outreach" },
      ],
    },
    {
      id: "tv-pallishree",
      title: 'Television — "Pallishree" on Doordarshan',
      images: [
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Flame lily — agricultural plant diversity" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Gloriosa superba state flora" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Livestock at water source in rural landscape" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Forest orchid species" },
      ],
    },
    {
      id: "print-media",
      title: "Print & Electronic Media Coverage",
      images: [
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Mahendragiri valley conservation feature" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Khandadhar waterfall regional coverage" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Rare plant species documentation" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Coastal flora Pentatropis capensis" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Orchid biodiversity article illustration" },
      ],
    },
    {
      id: "capsule-course",
      title: "Capsule Course on Biodiversity Conservation",
      images: [
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Ceropegia candelabrum field identification" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Pentatropis capensis plant morphology" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Gnetum ula plant specimen" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Horseshoe crab faunal study" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Alphonsea maderaspatna botanical sample" },
      ],
    },
    {
      id: "capacity-forest",
      title: "Frontline Staff of Forest Department",
      images: [
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Forest landscape for frontline staff training" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Protected forest terrain" },
        { src: "./assets/bmc-img/bmc-img-3.png", alt: "Forest department training illustration" },
        { src: "./assets/slide/banner4.jpeg", alt: "Wildlife in natural habitat" },
      ],
    },
    {
      id: "capacity-bmc",
      title: "Members of Biodiversity Management Committees",
      images: [
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Biodiversity Management Committee structure" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "BMC community awareness programme" },
        { src: "./assets/bmc-img/bmc-img-1.png", alt: "Village circle meeting for BMC members" },
        { src: "./assets/bmc-img/bmc-img-2.png", alt: "Grassroots biodiversity education session" },
      ],
    },
    {
      id: "eco-guides",
      title: "Training for Eco-guides & Naturalists",
      images: [
        { src: "./assets/awreness/demo-aws-img (1).jpeg", alt: "Satkosia Gorge ecotourism Ramsar site" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Gupteswar ecotourism destination" },
        { src: "./assets/Gandhamardan.png", alt: "Gandhamardan hill ecotourism landscape" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Asian elephant in forest habitat" },
        { src: "./assets/awreness/no-img-slide.jpg", alt: "Gharial crocodile in river ecosystem" },
      ],
    },
  ];

  const AWP_DEFAULT_IMAGES = [
    { src: "./assets/awreness/no-img-slide.jpg", alt: "Awareness programme gallery photo" },
    { src: "./assets/awreness/no-img-slide.jpg", alt: "Awareness programme gallery photo" },
    { src: "./assets/awreness/no-img-slide.jpg", alt: "Awareness programme gallery photo" },
  ];

  const AWP_PROGRAMMES_BY_ID = Object.fromEntries(
    AWP_PROGRAMMES.map((programme) => [programme.id, programme])
  );

  function getProgrammeSlides(programmeId) {
    const programme = programmeId && AWP_PROGRAMMES_BY_ID[programmeId];
    const images = programme && programme.images;
    return images && images.length ? images : AWP_DEFAULT_IMAGES;
  }

  const AWP_CAROUSEL_INTERVAL = 4500;
  const AWP_CAROUSEL_FADE_MS = 700;

  function buildCarousel(mediaEl, titleHint, slides) {
    const carousel = document.createElement("div");
    carousel.className = "awp-carousel";
    carousel.setAttribute("data-awp-carousel", "");

    const viewport = document.createElement("div");
    viewport.className = "awp-carousel-viewport";

    slides.forEach((slide, index) => {
      const slideEl = document.createElement("div");
      slideEl.className = "awp-carousel-slide" + (index === 0 ? " is-active" : "");
      slideEl.setAttribute("role", "group");
      slideEl.setAttribute("aria-roledescription", "slide");
      slideEl.setAttribute("aria-label", `${index + 1} of ${slides.length}`);

      const img = document.createElement("img");
      img.src = slide.src;
      img.alt = titleHint ? `${titleHint} — ${slide.alt}` : slide.alt;
      img.loading = index === 0 ? "lazy" : "lazy";
      slideEl.appendChild(img);
      viewport.appendChild(slideEl);
    });

    const dots = document.createElement("div");
    dots.className = "awp-carousel-dots";
    dots.setAttribute("role", "tablist");
    dots.setAttribute("aria-label", "Image slides");

    slides.forEach((_, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "awp-carousel-dot" + (index === 0 ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-label", `Show image ${index + 1}`);
      dot.setAttribute("aria-selected", index === 0 ? "true" : "false");
      dots.appendChild(dot);
    });

    carousel.appendChild(viewport);
    carousel.appendChild(dots);
    return carousel;
  }

  function initMediaCarousels() {
    const mediaBlocks = document.querySelectorAll(".awp-media");
    if (!mediaBlocks.length) return;

    const carousels = [];

    mediaBlocks.forEach((media) => {
      const loneImg = media.querySelector(":scope > img");
      if (!loneImg || media.querySelector(".awp-carousel")) return;

      const item = media.closest(".awp-item");
      const programmeId = item && item.dataset.awpProgramme;
      const programme = programmeId && AWP_PROGRAMMES_BY_ID[programmeId];
      const slides = getProgrammeSlides(programmeId);
      const titleHint =
        (programme && programme.title) || loneImg.getAttribute("alt") || "Programme";
      const carousel = buildCarousel(media, titleHint, slides);
      loneImg.replaceWith(carousel);
      carousels.push(carousel);
    });

    carousels.forEach((carousel) => {
      const slides = [...carousel.querySelectorAll(".awp-carousel-slide")];
      const dots = [...carousel.querySelectorAll(".awp-carousel-dot")];
      let active = 0;
      let timer = null;
      let fading = false;

      function setActive(index) {
        const next = ((index % slides.length) + slides.length) % slides.length;
        if (next === active || fading) return;

        fading = true;
        slides[active].classList.remove("is-active");
        dots[active].classList.remove("is-active");
        dots[active].setAttribute("aria-selected", "false");

        slides[next].classList.add("is-active");
        dots[next].classList.add("is-active");
        dots[next].setAttribute("aria-selected", "true");
        active = next;

        window.setTimeout(() => {
          fading = false;
        }, prefersReducedMotion ? 0 : AWP_CAROUSEL_FADE_MS);
      }

      function next() {
        setActive(active + 1);
      }

      function startAutoplay() {
        if (prefersReducedMotion || slides.length < 2) return;
        stopAutoplay();
        timer = window.setInterval(next, AWP_CAROUSEL_INTERVAL);
      }

      function stopAutoplay() {
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
      }

      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
          setActive(index);
          startAutoplay();
        });
      });

      carousel.addEventListener("mouseenter", stopAutoplay);
      carousel.addEventListener("mouseleave", startAutoplay);
      carousel.addEventListener("focusin", stopAutoplay);
      carousel.addEventListener("focusout", (e) => {
        if (!carousel.contains(e.relatedTarget)) startAutoplay();
      });

      startAutoplay();
    });
  }

  function boot() {
    initFade();
    initCounters();
    initProgressBars();
    initFilters();
    initRail();
    initMediaCarousels();
  }
})();
