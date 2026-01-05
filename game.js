const textEl = document.getElementById("gameText");

let sessionIndex = 0;
let charIndex = 0;
let isTyping = false;
let currentText = "";

function typeSessionText() {
  if (charIndex < currentText.length) {
    isTyping = true;
    textEl.textContent += currentText[charIndex];
    charIndex++;
    setTimeout(typeSessionText, 20);
  } else {
    isTyping = false;
  }
}

function startSession() {
  textEl.textContent = "";
  charIndex = 0;
  currentText = sessions[sessionIndex].text;
  typeSessionText();
}

// mulai dari sesi pertama
startSession();

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !isTyping) {
    sessionIndex++;

    if (sessionIndex < sessions.length) {
      startSession();
    }
  }
});
