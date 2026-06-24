
// New Slider




const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".control-dot");
let activeIndex = 0;
let slideTimer;

function showSlide(nextIndex) {
  slides[activeIndex].classList.remove("is-active");
  slides[activeIndex].setAttribute("aria-hidden", "true");
  dots[activeIndex].classList.remove("is-active");

  activeIndex = nextIndex;

  slides[activeIndex].classList.add("is-active");
  slides[activeIndex].setAttribute("aria-hidden", "false");
  dots[activeIndex].classList.add("is-active");
}

function queueNextSlide() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => {
    const nextIndex = (activeIndex + 1) % slides.length;
    showSlide(nextIndex);
  }, 5000);
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    queueNextSlide();
  });
});

queueNextSlide();
