document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const prevArrow = document.querySelector(".prev-arrow");
  const nextArrow = document.querySelector(".next-arrow");

  let currentIndex = 1;

  function updateSlider() {
    slides.forEach((slide, index) => {
      slide.classList.remove("active", "prev", "next");

      if (index === currentIndex) {
        slide.classList.add("active");
      } else if (index === (currentIndex - 1 + slides.length) % slides.length) {
        // The item before the active one
        slide.classList.add("prev");
      } else if (index === (currentIndex + 1) % slides.length) {
        slide.classList.add("next");
      }
    });

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  function goToNextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
  }

  function goToPrevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
  }

  nextArrow.addEventListener("click", goToNextSlide);
  prevArrow.addEventListener("click", goToPrevSlide);

  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      const index = parseInt(e.target.dataset.index);
      currentIndex = index;
      updateSlider();
    });
  });

  updateSlider();
});
//form validation
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");

  let valid = true;

  nameError.textContent = "";
  emailError.textContent = "";

  if (name.length < 3 || name.length > 15) {
    nameError.textContent = "Name must be 3–15 characters.";
    valid = false;
  }

  if (email === "") {
    emailError.textContent = "Please enter your email.";
    valid = false;
  }

  if (valid) {
    alert("Message sent successfully!");
    this.reset();
  }
});
