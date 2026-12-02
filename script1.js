// Mobile Navigation

let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  let isOpen = navLinks.classList.contains("active");

  menuBtn.innerHTML = isOpen ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close menu after clicking a link

let links = document.querySelectorAll("#navLinks a");

links.forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");
    menuBtn.innerHTML = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Typing Animation

let words = ["Software Developer", "Java Developer", "Web Developer"];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typingEffect() {
  let currentWord = words[wordIndex];
  let typingElement = document.getElementById("typing");

  if (isDeleting) {
    typingElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 60 : 120;

  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1200;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    speed = 400;
  }

  setTimeout(typingEffect, speed);
}

typingEffect();

// Contact Form

let contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  alert("Thank you! Your message has been submitted.");

  contactForm.reset();
});
