// PAGE NAVIGATION
const navLinks = document.querySelectorAll("nav a");
const pages = document.querySelectorAll(".page");

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    const target = link.dataset.page;
    pages.forEach(p => p.classList.remove("active"));
    document.getElementById(target).classList.add("active");
  });
});

// RANDOM LOVE LETTERS
const loveLetters = [
  "You’re my sunshine on rainy days ☀️💗",
  "Every beat of my heart whispers your name 💞",
  "You make ordinary moments magical ✨",
  "If I could hold time, I’d freeze every second with you ❤️",
  "You are my favorite hello and hardest goodbye 💋"
];

const loveLetter = document.getElementById("loveLetter");
const newLetter = document.getElementById("newLetter");

function generateLoveLetter() {
  const random = Math.floor(Math.random() * loveLetters.length);
  loveLetter.textContent = loveLetters[random];
}

newLetter.addEventListener("click", generateLoveLetter);
generateLoveLetter();

// RANDOM QUOTES
const quotes = [
  "Love isn’t perfect, it’s real 💖",
  "You don’t find love, you build it 🌸",
  "Your smile is my favorite motivation 💫",
  "Keep shining, beautiful soul 🌞",
  "You’re the calm in my chaos 💕"
];

const quote = document.getElementById("quote");
const newQuote = document.getElementById("newQuote");

function generateQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  quote.textContent = quotes[random];
}

newQuote.addEventListener("click", generateQuote);
generateQuote();

// SLIDESHOW
let slideIndex = 0;
function showSlides() {
  const slides = document.querySelectorAll(".slides");
  slides.forEach(s => s.style.display = "none");
  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 4000);
}
showSlides();

// MUSIC PLAYER
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let isPlaying = false;

musicToggle.addEventListener("click", () => {
  if (!isPlaying) {
    bgMusic.play();
    musicToggle.textContent = "⏸ Pause Music";
    isPlaying = true;
  } else {
    bgMusic.pause();
    musicToggle.textContent = "🎶 Play Music";
    isPlaying = false;
  }
});

// FLOATING HEARTS
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 2 + 4 + "s";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 1000);

// TYPEWRITER EFFECT FOR ABOUT HER
const aboutText = document.getElementById("aboutText");
const aboutMessage = [
 "To My Pearl ❤️‍🔥❤️❤️",
  "Adenike Oluwanifemi Adetan [ASA❤️]",
"My love, I sincerely love and adore you - your personality, your heart, and everything that makes you uniquely you 😊. I find solace in talking to you, and each passing day of knowing you makes me want to know you more 🥰. I want to build a life with you, rooted in God, growing in our careers, and navigating life's journey together 💝.",
"You make me feel at ease, and I want to do right, not just by you, but with you 🥰. With your permission, dear ❤️, I'm proud to know you and meet you; you're the best gift I've received so far.",
"Thank you for being you and for loving me, choosing Christ ❤️‍🔥. I couldn't love you more, dear. On this special day, I may not have much to give, but I'll give my best to you because you're worth so much more than this, babe.",
"As you step into this new year...",
"May the Lord bless you and cause His face to shine upon you.",
"May He grant your heart's desires and mark this new season with greatness, higher achievements, blessings, and a closer intimacy and walk with God 🔥.",
"May the Lord exalt your head like that of a unicorn 🦄.",
"May He strengthen your feet and raise you above the reach of your enemies.",
"May He cause you to outrun all those who have gone ahead of you 🙏.",
"May His hand continually rest on you... IN JESUS' NAME, AMEN 🙏.",
"I hope this puts a warm smile on your face 😊.",
"You are loved, cherished, valued, and honored 😇. Muah 😘😘.",
"From your best 🥰,",
"Tobi ❤️🖤💝"
];

let typeIndex = 0;
let messageIndex = 0;
let typing = false;

function typeWriter() {
  if (messageIndex < aboutMessage.length) {
    if (typeIndex < aboutMessage[messageIndex].length) {
      aboutText.textContent += aboutMessage[messageIndex].charAt(typeIndex);
      typeIndex++;
      setTimeout(typeWriter, 50);
    } else {
      aboutText.textContent += "\n\n";
      messageIndex++;
      typeIndex = 0;
      setTimeout(typeWriter, 600);
    }
  } else {
    typing = false;
  }
}

// Trigger typing only when "About Her" is shown
document.querySelector('[data-page="about"]').addEventListener("click", () => {
  if (!typing) {
    aboutText.textContent = "";
    typing = true;
    typeIndex = 0;
    messageIndex = 0;
    typeWriter();
  }
});