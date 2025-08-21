
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});
const typingText = document.querySelector('.typing-text');
const words = ["IT undergraduate.", "Web Developer.", "Programmer.", "Tech Enthusiast.", "Graphic designer."];
let wordIndex = 0;
let letterIndex = 0;


