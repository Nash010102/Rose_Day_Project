const garden = document.getElementById("garden");
const messageBox = document.getElementById("messageBox");
const messageText = document.getElementById("messageText");
const roseCountText = document.getElementById("roseCount");

let roseCount = 0;

const messages = [
  "Every time you smile, something in me softens. Loving you feels natural, like breathing its effortless but necessary 🌸",
  "This rose is beautiful, but it still can’t compete with the way you make my heart feel safe, warm, and full 💕",
  "Out of all the people in this world, I somehow found you, and that will always be my favorite miracle Mochi Girl🌹",
  "You don’t just make my days better, you make my life feel like it finally makes sense 💖",
  "Even on my worst days, the thought of you is enough to pull me back to myself 😌",
  "This rose is for the girl who turned ordinary moments into memories I’ll keep forever ❤️",
  "You are the quiet happiness I never knew I was searching for",
  "This project is small compared to what you mean to me, but every line was written with you in my heart. Happy Rose Day, my Mochi"
];

// Create roses
for (let i = 0; i < 8; i++) {
  const rose = document.createElement("div");
  rose.classList.add("rose");
  rose.innerHTML = "🌹";

rose.addEventListener('click', () => {
  if (!rose.classList.contains('bloomed')) {
    rose.classList.add('bloomed');
    rose.innerHTML = '🌸';
    
    // Use the current count to pick the message (0 to 7)
    const currentMsg = messages[roseCount]; 
    roseCount++; 
    
    if (!playing) {
      music.play();
      playing = true;
    }
    
    roseCountText.textContent = roseCount;

    if (roseCount === 8) {
      alert('All roses bloomed 🌹 Just like my feelings for you Mochi Bum Bum❤️');
    }

    // Display the sequential message
    messageText.textContent = currentMsg;
    messageBox.style.display = 'block';
  }
});


  garden.appendChild(rose);
}

// Music toggle
const music = document.getElementById("bgMusic");
let playing = false;

function toggleMusic() {
  if (!music) return;

  if (!playing) {
    music.play().catch(() => {
      alert("Tap anywhere on the page first, then press 🎵");
    });
    playing = true;
  } else {
    music.pause();
    playing = false;
  }
}
