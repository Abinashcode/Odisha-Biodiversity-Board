/* ============================================================
   BMC Composition Page Interactions
   - 3D tilt-on-hover for the right image
   - Click-to-enlarge lightbox (Escape / click outside / X to close)
   - Fade-in on scroll for sections marked .bmc-fade
   ============================================================ */

(() => {
  "use strict";

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------
     1. 3D TILT EFFECT
     ------------------------------------------------------------ */
  const tiltEl = document.querySelector(".bmc-image-wrap[data-tilt]");
  if (tiltEl && !prefersReducedMotion) {
    const MAX_TILT = 7; // degrees
    let frameId = null;
    let pendingX = 0;
    let pendingY = 0;

    const apply = () => {
      tiltEl.style.transform = `perspective(1000px) rotateX(${pendingY}deg) rotateY(${pendingX}deg) translateZ(0)`;
      frameId = null;
    };

    tiltEl.addEventListener("mousemove", (e) => {
      const rect = tiltEl.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;   // 0..1
      const py = (e.clientY - rect.top) / rect.height;   // 0..1
      pendingX = (px - 0.5) * 2 * MAX_TILT;              // -MAX..+MAX
      pendingY = -(py - 0.5) * 2 * MAX_TILT;
      if (!frameId) frameId = requestAnimationFrame(apply);
    });

    tiltEl.addEventListener("mouseenter", () => {
      tiltEl.style.transition = "box-shadow 0.5s ease";
    });

    tiltEl.addEventListener("mouseleave", () => {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = null;
      tiltEl.style.transition =
        "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.5s ease";
      tiltEl.style.transform = "";
    });
  }

  /* ------------------------------------------------------------
     2. LIGHTBOX (click image to enlarge)
     ------------------------------------------------------------ */
  if (tiltEl) {
    tiltEl.addEventListener("click", () => {
      const img = tiltEl.querySelector("img");
      if (!img) return;
      openLightbox(img.currentSrc || img.src, img.alt || "Image");
    });
  }

  function openLightbox(src, alt) {
    if (document.querySelector(".bmc-lightbox")) return;

    const overlay = document.createElement("div");
    overlay.className = "bmc-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", alt);
    overlay.innerHTML = `
      <button type="button" class="bmc-lightbox-close" aria-label="Close enlarged image">&times;</button>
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
        e.target.classList.contains("bmc-lightbox-close")
      ) {
        close();
      }
    });

    document.addEventListener("keydown", onKey);
  }

  /* ------------------------------------------------------------
     3. FADE-IN ON SCROLL
     ------------------------------------------------------------ */
  const fadeTargets = document.querySelectorAll(".bmc-fade");
  if (fadeTargets.length === 0) return;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    fadeTargets.forEach((el) => obs.observe(el));
  } else {
    fadeTargets.forEach((el) => el.classList.add("in-view"));
  }
})();





// =================== Map start ===================

const districts = document.querySelectorAll('.district');
const districtKeys = document.querySelectorAll('.district-key');
const tooltip = document.getElementById('tooltip');
const tooltipOffset = 12;
// const districtPageUrl = 'https://www.odishabiodiversityboard.in/demo2/';
const districtPageUrl = 'angul-bmc.html';

function clearSelectedDistricts() {
  districts.forEach((district) => district.classList.remove('selected'));
  districtKeys.forEach((key) => key.classList.remove('is-active'));
}

function getDistrictByName(name) {
  const normalizedName = name.trim().toLowerCase();

  return Array.from(districts).find((district) => {
    const districtName = district.dataset.name.toLowerCase();
    const districtId = district.id.toLowerCase();

    return districtName === normalizedName || districtId === normalizedName;
  });
}

function moveTooltip(event) {
  tooltip.style.left = `${event.pageX + tooltipOffset}px`;
  tooltip.style.top = `${event.pageY + tooltipOffset}px`;
}

function openDistrictPage(name) {
//   const url = `${districtPageUrl}?district=${encodeURIComponent(name)}`;
// const url = `${districtPageUrl}angul`;
const url = `${districtPageUrl}`;
  window.open(url, '_blank', 'noopener');
}

function setActiveDistrictKey(name) {
  const normalizedName = name.trim().toLowerCase();

  districtKeys.forEach((key) => {
    const keyName = key.dataset.district.toLowerCase();
    key.classList.toggle('is-active', keyName === normalizedName);
  });
}

function highlightDistrict(name) {

  const district = getDistrictByName(name);

  if (!district) {
    return false;
  }

  clearSelectedDistricts();
  district.classList.add('selected');
  setActiveDistrictKey(district.id);
  return true;
}

function selectAndOpenDistrict(name) {
  highlightDistrict(name);
  openDistrictPage(name);
}

districts.forEach((district) => {
  district.addEventListener('click', () => {
    const districtName = district.dataset.name;

    selectAndOpenDistrict(districtName);
  });

  district.addEventListener('mouseover', (event) => {
    tooltip.textContent = district.dataset.name;
    tooltip.style.display = 'block';
    moveTooltip(event);
  });

  district.addEventListener('mousemove', moveTooltip);

  district.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
    clearSelectedDistricts();
  });
});

districtKeys.forEach((key) => {
  key.addEventListener('click', () => {
    selectAndOpenDistrict(key.dataset.district);
  });

  key.addEventListener('mouseover', () => {
    highlightDistrict(key.dataset.district);
  });

  key.addEventListener('focus', () => {
    highlightDistrict(key.dataset.district);
  });

  key.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
    clearSelectedDistricts();
  });

  key.addEventListener('blur', clearSelectedDistricts);
});

window.highlightDistrict = highlightDistrict;
window.openDistrictPage = openDistrictPage;


// ==================== Map End =====================//



/* OPEN MODAL */
document.querySelectorAll(".team_view_btn").forEach(button => {

    button.addEventListener("click", function(){

        let modalId = this.getAttribute("data-modal");

        let modal = document.getElementById(modalId);

        if(modal){
            modal.style.display = "flex";
        }

    });

});


/* CLOSE MODAL */
document.querySelectorAll(".team_close").forEach(closeBtn => {

    closeBtn.addEventListener("click", function(){

        this.closest(".team_modal").style.display = "none";

    });

});


/* CLOSE ON OUTSIDE CLICK */
window.addEventListener("click", function(e){

    document.querySelectorAll(".team_modal").forEach(modal => {

        if(e.target === modal){

            modal.style.display = "none";

        }

    });

});