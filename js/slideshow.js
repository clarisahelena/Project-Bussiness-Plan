// SLIDESHOW

let currentSlideIndex = 0;
const totalSlides = 3;
let slideInterval;
const slideDelay = 2000;

function initSlideshow() {
  showSlide(0);
  startAutoSlide();
}

function showSlide(index) {
  if (index >= totalSlides) currentSlideIndex = 0;
  else if (index < 0) currentSlideIndex = totalSlides - 1;
  else currentSlideIndex = index;

  const slides = document.getElementsByClassName("slide");
  const dots = document.getElementsByClassName("dot");

  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    slides[i].style.display = "none";
  }

  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }

  slides[currentSlideIndex].classList.add("active");
  slides[currentSlideIndex].style.display = "flex";

  if (dots[currentSlideIndex]) {
    dots[currentSlideIndex].classList.add("active");
  }
}

function nextSlide() {
  showSlide(currentSlideIndex + 1);
}

function startAutoSlide() {
  stopAutoSlide();
  slideInterval = setInterval(() => {
    nextSlide();
  }, slideDelay);
}

function stopAutoSlide() {
  if (slideInterval) {
    clearInterval(slideInterval);
    slideInterval = null;
  }
}

function currentSlide(n) {
  stopAutoSlide();
  showSlide(n - 1);
  setTimeout(() => {
    startAutoSlide();
  }, 4000);
}
