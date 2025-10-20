// JavaScript to power the sliders and interactive components

document.addEventListener('DOMContentLoaded', () => {
  /* Hero slider */
  const slides = document.querySelectorAll('.slide');
  const sliderDotsContainer = document.getElementById('slider-dots');
  let currentSlide = 0;
  let slideInterval;

  // Create dots for the hero slider
  slides.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    dot.dataset.index = index;
    dot.addEventListener('click', () => {
      clearInterval(slideInterval);
      showSlide(parseInt(dot.dataset.index, 10));
      startAutoSlide();
    });
    sliderDotsContainer.appendChild(dot);
  });

  const dots = sliderDotsContainer.querySelectorAll('.dot');

  function showSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = index;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    const nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
  }

  function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 7000); // change slide every 7s
  }

  // Initialize slider
  showSlide(0);
  startAutoSlide();

  /* Testimonial slider */
  const testimonials = document.querySelectorAll('.testimonial');
  const testimonialDotsContainer = document.getElementById('testimonial-dots');
  let currentTestimonial = 0;
  let testimonialInterval;

  testimonials.forEach((_, index) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    dot.dataset.index = index;
    dot.addEventListener('click', () => {
      clearInterval(testimonialInterval);
      showTestimonial(parseInt(dot.dataset.index, 10));
      startAutoTestimonial();
    });
    testimonialDotsContainer.appendChild(dot);
  });

  const testimonialDots = testimonialDotsContainer.querySelectorAll('.dot');

  function showTestimonial(index) {
    testimonials[currentTestimonial].classList.remove('active');
    testimonialDots[currentTestimonial].classList.remove('active');
    currentTestimonial = index;
    testimonials[currentTestimonial].classList.add('active');
    testimonialDots[currentTestimonial].classList.add('active');
  }

  function nextTestimonial() {
    const nextIndex = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(nextIndex);
  }

  function startAutoTestimonial() {
    testimonialInterval = setInterval(nextTestimonial, 8000); // every 8s
  }

  // Initialize testimonial slider
  showTestimonial(0);
  startAutoTestimonial();

  /* Scroll reveal animations: simple fade-in effect */
  const observerOptions = {
    threshold: 0.15,
  };
  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(revealCallback, observerOptions);
  // Observe sections and cards for reveal
  document.querySelectorAll('.section, .service-card, .step, .testimonial').forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
});