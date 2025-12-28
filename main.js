var index = 0;
var slides = document.getElementsByClassName("slide");

function showSlide() {
  slides[index].classList.add("show");
}

function hideSlide() {
  slides[index].classList.remove("show");
}

function next() {
  hideSlide();

  index = index + 1;
  if (index == slides.length) {
    index = 0;
  }

  showSlide();
}

function prev() {
  hideSlide();

  index = index - 1;
  if (index < 0) {
    index = slides.length - 1;
  }

  showSlide();
}
