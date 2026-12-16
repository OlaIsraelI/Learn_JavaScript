/* Script for Carousel control */
document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".hero-carousel");
  if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
    const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");

    if (slides.length > 0) {
      let currentIndex = 0;
      let timerId = null;
      const intervalMs = 5000;

      function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
          const isCurrent = i === currentIndex;
          slide.hidden = false;
          slide.classList.toggle("is-active", isCurrent);
          slide.setAttribute("aria-hidden", String(!isCurrent));
        });

        dots.forEach((dot, i) => {
          const isCurrent = i === currentIndex;
          dot.classList.toggle("is-active", isCurrent);
          dot.setAttribute("aria-selected", String(isCurrent));
        });
      }

      function startTimer() {
        stopTimer();
        timerId = window.setInterval(() => {
          showSlide(currentIndex + 1);
        }, intervalMs);
      }

      function stopTimer() {
        if (timerId !== null) {
          window.clearInterval(timerId);
          timerId = null;
        }
      }

      if (prevBtn) {
        prevBtn.addEventListener("click", () => {
          showSlide(currentIndex - 1);
          startTimer();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          showSlide(currentIndex + 1);
          startTimer();
        });
      }

      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
          showSlide(index);
          startTimer();
        });
      });

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
          stopTimer();
        } else {
          startTimer();
        }
      });

      showSlide(0);
      startTimer();
    }
  }

  /* Section 3: Favourite Heart Toggle */
  const favButtons = document.querySelectorAll(".fav-btn");
  favButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const isSaved = btn.getAttribute("aria-pressed") === "true";
      const nextState = !isSaved;
      btn.setAttribute("aria-pressed", String(nextState));

      const icon = btn.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-regular", !nextState);
        icon.classList.toggle("fa-solid", nextState);
      }
    });
  });

  /* Add Cart Feedback */
  const addCartButtons = document.querySelectorAll(".btn-add-cart");
  addCartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const originalText = btn.textContent;
      btn.textContent = "Added to Cart";
      window.setTimeout(() => {
        btn.textContent = originalText;
      }, 1400);
    });
  });
});

/* Section 4: Custom Testimony Slider */
document.addEventListener("DOMContentLoaded", () => {
  const testimonialsSection = document.querySelector(".testimonials-section");
  if (!testimonialsSection) return;

  const slides = Array.from(
    testimonialsSection.querySelectorAll(".testimonial-slide"),
  );
  const dots = Array.from(
    testimonialsSection.querySelectorAll("[data-testimonial-dot]"),
  );
  const prevBtn = testimonialsSection.querySelector("[data-testimonial-prev]");
  const nextBtn = testimonialsSection.querySelector("[data-testimonial-next]");

  if (slides.length === 0) return;

  let currentIndex = 0;
  let timerId = null;
  const intervalMs = 5000;

  function showTestimony(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const isCurrent = i === currentIndex;
      slide.hidden = !isCurrent;
      slide.classList.toggle("is-active", isCurrent);
      slide.setAttribute("aria-hidden", String(!isCurrent));
    });

    dots.forEach((dot, i) => {
      const isCurrent = i === currentIndex;
      dot.classList.toggle("is-active", isCurrent);
      dot.setAttribute("aria-selected", String(isCurrent));
    });
  }

  function startTimer() {
    stopTimer();
    timerId = window.setInterval(() => {
      showTestimony(currentIndex + 1);
    }, intervalMs);
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      showTestimony(currentIndex - 1);
      startTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      showTestimony(currentIndex + 1);
      startTimer();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showTestimony(index);
      startTimer();
    });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopTimer();
    } else {
      startTimer();
    }
  });

  showTestimony(0);
  startTimer();
});
