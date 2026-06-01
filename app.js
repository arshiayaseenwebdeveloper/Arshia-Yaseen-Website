
// =========================
// SHOW MORE PROJECTS
// =========================
function toggleProjects() {
  let more = document.getElementById("moreProjects");
  let btn = document.getElementById("showBtn");

  if (more.style.display === "none" || more.style.display === "") {
    more.style.display = "block";
    btn.innerText = "Show Less";
  } else {
    more.style.display = "none";
    btn.innerText = "Show More";
  }
}


// =========================
// FADE-IN ON SCROLL
// =========================
const faders = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  faders.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
});


// =========================
// SINGLE TYPING EFFECT (FIXED)
// =========================
const roles = ["Front-End Developer", "Web Designer", "Creative Coder"];

let roleIndex = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {
  let element = document.getElementById("typing");

  currentText = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  element.innerHTML = currentText.substring(0, charIndex);

  if (!isDeleting && charIndex === currentText.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1000);
  } 
  else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 200);
  } 
  else {
    setTimeout(typeEffect, isDeleting ? 50 : 100);
  }
}

typeEffect();


// =========================
// SCROLL TO TOP BUTTON
// =========================
let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  if (window.scrollY > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

function topFunction() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
