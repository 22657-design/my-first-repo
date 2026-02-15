/* SCROLL ANIMATION */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".fade-in").forEach(el => {
  observer.observe(el);
});

/* TYPING EFFECT */
const text = "Stembayo Student | Networking | Linux | Cloud | AI Engineer";
let index = 0;
const speed = 60;

function typeEffect() {
  const el = document.getElementById("typing");
  if (!el) return;

  if (index < text.length) {
    el.textContent += text.charAt(index);
    index++;
    setTimeout(typeEffect, speed);
  }
}

typeEffect();
