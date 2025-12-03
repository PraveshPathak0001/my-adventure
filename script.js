let index = 0;
showSlides();

function showSlides() {
  let slides = document.querySelectorAll(".slide");

  slides.forEach(s => (s.style.opacity = 0));

  index++;
  if (index > slides.length) {
    index = 1;
  }

  slides[index - 1].style.opacity = 1;

  setTimeout(showSlides, 4000);
}
