const slides = document.querySelectorAll(".hero-slide");
const nextHeroBtn = document.querySelector(".hero-nav-button.next");
const prevHeroBtn = document.querySelector(".hero-nav-button.prev");
const indicators = document.querySelectorAll(".indicator");

if (slides.length > 0) {
  let currentSlide = 0;
  const totalSlides = slides.length;
  const delay = 6000;
  let autoplay;

  function showSlide(index) {
    slides.forEach((slide, i) => slide.classList.toggle("active", i === index));
    indicators.forEach((dot, i) => dot.classList.toggle("active", i === index));
    currentSlide = index;
  }

  function nextSlide() {
    showSlide((currentSlide + 1) % totalSlides);
  }

  function prevSlide() {
    showSlide((currentSlide - 1 + totalSlides) % totalSlides);
  }

  if (nextHeroBtn && prevHeroBtn) {
    nextHeroBtn.addEventListener("click", () => {
      nextSlide();
      resetAutoplay();
    });
    prevHeroBtn.addEventListener("click", () => {
      prevSlide();
      resetAutoplay();
    });
  }

  indicators.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      showSlide(i);
      resetAutoplay();
    });
  });

  function startAutoplay() {
    autoplay = setInterval(nextSlide, delay);
  }

  function resetAutoplay() {
    clearInterval(autoplay);
    startAutoplay();
  }

  showSlide(0);
  startAutoplay();
  
 
}




