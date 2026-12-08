document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".hero-carousel");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
  const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
  const prevBtn = carousel.querySelector("[data-carousel-prev]");
  const nextBtn = carousel.querySelector("[data-carousel-next]");

  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoPlayId = null;
  const intervalMs = 5000;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isCurrent = i === currentIndex;
      if (isCurrent) {
        slide.hidden = false;
        requestAnimationFrame(() => {
          slide.classList.add("is-active");
        });
      } else {
        slide.classList.remove("is-active");
        slide.hidden = true;
      }
    });

    dots.forEach((dot, i) => {
      const isCurrent = i === currentIndex;
      dot.classList.toggle("is-active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayId = setInterval(() => {
      showSlide(currentIndex + 1);
    }, intervalMs);
  }

  function stopAutoPlay() {
    if (autoPlayId !== null) {
      clearInterval(autoPlayId);
      autoPlayId = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showSlide(currentIndex - 1);
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showSlide(currentIndex + 1);
      startAutoPlay();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      startAutoPlay();
    });
  });

  carousel.addEventListener("mouseenter", stopAutoPlay);
  carousel.addEventListener("mouseleave", startAutoPlay);

  showSlide(0);
  startAutoPlay();
});
