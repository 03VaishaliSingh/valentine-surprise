const HIS_NAME = "PRANNOY"; // <-- Change this

const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const typewriter = document.getElementById("typewriter");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const lovePage = document.getElementById("lovePage");
const bgMusic = document.getElementById("bgMusic");

setTimeout(() => {
  mainContent.classList.remove("hidden");
}, 4000);

/* TYPEWRITER EFFECT */
let text = `Hey ${HIS_NAME} ❤️`;
let index = 0;

function typeEffect() {
  if (index < text.length) {
    typewriter.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}

setTimeout(typeEffect, 4000);

/* RUNNING NO BUTTON */
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});

/* YES CLICK MAGIC */
yesBtn.addEventListener("click", () => {
  mainContent.style.display = "none";
  lovePage.classList.remove("hidden");

  bgMusic.volume = 1.0;
  bgMusic.currentTime = 0;

  bgMusic.play().then(() => {
    console.log("Music playing ❤️");
  }).catch(error => {
    console.log("Autoplay prevented:", error);
  });
});

