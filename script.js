
// ==================================
// EDIT YOUR PERSONAL DETAILS HERE
// ==================================

const recipientName = "Love";

const message = `Hi, love! Happy 2nd monthsary! ♡

Today is December 2, and it's Sunday. I hope you have a good day when you wake up. I hope your day is full of happiness and blessings. It's also the first Sunday of the month, so simba ka, okay? <3

I hope you like what I prepared for you. I know it's not much, just a simple letter, but I made it with love. Kung pumaldo ako, I promise I'll give you the things you want and everything you deserve. For now, I hope you appreciate this little gift from me.

I know I'm not the best boyfriend, and sometimes I don't know how to show my feelings. But I hope you know that I'm always trying my best to make you happy. I may not have much to give you right now, but when I become successful, I want to give you everything you deserve.

For now, I hope you support my dreams and goals. I'm at a point in my life where I'm trying to build my future. Sometimes I feel tired, lost, and confused. There are even times when I don't understand myself. When that happens, I hope you'll stay by my side and try to understand me.

I hope you won't get tired of me, even on the days when I'm not at my best. I'm afraid that someday, when things between us are no longer as exciting as before, you might find someone else. I hope we continue to choose each other, even when things feel simple and ordinary. Please don't fall in love with someone else, love. I want it to be us.

I know I still have a lot to learn as your boyfriend. I hope we can support each other, understand each other, and stay together through good and bad days. I want to see us reach our dreams and enjoy our success together.

Thank you for staying with me and making these past two months special. I'm really happy to have you in my life. I may not have everything right now, but I'll keep doing my best for us.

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
