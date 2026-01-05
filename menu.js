const textElement = document.getElementById("text");

const lines = [
  "BOOTING SYSTEM...",
  "",
  "PROJECT : THE FOURTH PATIENT",
  "STATUS  : ACTIVE",
  "",
  "WARNING:",
  "Some sessions may be inaccessible.",
  "",
  "[ PRESS ENTER TO START SESSION ]"
];

let lineIndex = 0;
let charIndex = 0;
let currentLine = "";
let finished = false;

function typeText() {
  if (lineIndex < lines.length) {
    if (charIndex < lines[lineIndex].length) {
      currentLine += lines[lineIndex][charIndex];
      textElement.textContent += lines[lineIndex][charIndex];
      charIndex++;
      setTimeout(typeText, 35);
    } else {
      textElement.textContent += "\n";
      currentLine = "";
      charIndex = 0;
      lineIndex++;
      setTimeout(typeText, 300);
    }
  } else {
    finished = true;
  }
}

typeText();

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && finished) {
    window.location.href = "game.html"; // sambung ke game
  }
});
