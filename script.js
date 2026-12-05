
// ==================================
// EDIT YOUR PERSONAL DETAILS HERE
// ==================================

const recipientName = "Princess";

const message = `Hi, love! Happy 2nd monthsary! ♡

Today is December 2, and its Sunday. I hope you have a great day when you open your eyes. I hope your day is filled with happiness and blessings. Its also the first Sunday of the month, so simba ka, okay? <3

I hope you can appreciate what I prepared for you. I know its nothing much, just a simple letter, but I made it with love. Kung pumaldo ako, I promise I'll give you the things you want and the things that make you happy. For now, I hope you appreciate this little something from me.

I know Im not the greatest boyfriend, and sometimes I dont know how to express my feelings properly. But please know that Im always trying my best to make you feel loved and appreciated. I may not have everything to give you right now, but I want to make more memories with you and give you more reasons to smile.

Thank you for staying with me and for making these past two months special. Im happy that I get to experience these little moments with you.

Happy 2nd monthsary again, my love. I love you always, pam.♡`;

const signature = "-Carl";

// ==================================
// LANDING PAGE TITLE
// ==================================

document.getElementById("main-title").textContent =
  `Happy Monthsary, ${recipientName}`;

// ==================================
// FALLING PETALS
// ==================================

const petalContainer = document.getElementById("petals");

const petalColors = [
  "#e9bdca",
  "#d9c8e8",
  "#e8d9c5",
  "#c5d2b9"
];

for (let i = 0; i < 22; i++) {
  const petal = document.createElement("div");

  petal.classList.add("petal");

  petal.style.left = Math.random() * 100 + "%";
  petal.style.background =
    petalColors[Math.floor(Math.random() * petalColors.length)];

  petal.style.animationDuration =
    (8 + Math.random() * 10) + "s";

  petal.style.animationDelay =
    (Math.random() * 10) + "s";

  petal.style.opacity = 0.3 + Math.random() * 0.4;

  petalContainer.appendChild(petal);
}

// ==================================
// ENVELOPE AND LETTER
// ==================================

const envelope = document.getElementById("open-letter");
const letterOverlay = document.getElementById("letter-overlay");
const closeButton = document.getElementById("close-letter");

const typedMessage = document.getElementById("typed-message");
const signatureElement = document.getElementById("signature");

let typingTimer = null;
let typingIndex = 0;

// Typewriter effect
function startTyping() {
  clearInterval(typingTimer);

  typingIndex = 0;
  typedMessage.textContent = "";
  signatureElement.textContent = "";

  typingTimer = setInterval(() => {
    if (typingIndex < message.length) {
      typedMessage.textContent += message.charAt(typingIndex);
      typingIndex++;
    } else {
      clearInterval(typingTimer);
      signatureElement.textContent = signature;
    }
  }, 35);
}

// Open the envelope and show the letter
envelope.addEventListener("click", () => {
  envelope.classList.add("open");

  setTimeout(() => {
    letterOverlay.classList.add("show");
    letterOverlay.setAttribute("aria-hidden", "false");
    startTyping();
  }, 650);
});

// Close the letter
function closeLetter() {
  letterOverlay.classList.remove("show");
  letterOverlay.setAttribute("aria-hidden", "true");
  envelope.classList.remove("open");

  clearInterval(typingTimer);
}

closeButton.addEventListener("click", closeLetter);

// Close when clicking outside the letter
letterOverlay.addEventListener("click", (event) => {
  if (event.target === letterOverlay) {
    closeLetter();
  }
});

// Close with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLetter();
  }
});
