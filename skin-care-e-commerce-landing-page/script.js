document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".hero-carousel");

  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
  const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
  const prevBtn = carousel.querySelector("[data-previous-prev");
  const nextBtn = carousel.querySelector("[data-carousel-next]");

  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isCurrent = i === currentIndex;
      slide.hidden = !isCurrent;
      slide.classList.toggle("is-active", isCurrent);
    });

    dots.forEach((dot, i) => {
      const isCurrent = i === currentIndex;
      dot.classList.toggle("is-active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(currentIndex + 1);
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
    });
  });
});
