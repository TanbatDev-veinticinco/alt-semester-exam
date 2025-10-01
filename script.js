let timer;
let seconds = 0;
let minutes = 0;
let hours = 0;
let milliseconds = 0;
let isRunning = false;

const watchDisplay = document.querySelector(".timer");
const mainBtn = document.querySelector(".start");
const clearBtn = document.querySelector(".clear");
const toggleBtn = document.querySelector("#toggleMode");
const main = document.querySelector("main");

// default mode for the theme
main.classList.add(".light-mode");

// This writes 00:00:00:00 on the screen like a stopwatch
function timeFormat(value, digits = 2) {
  return value.toString().padStart(digits, "0");
}

function timerDisplay() {
  watchDisplay.textContent =
    `${timeFormat(hours)}:` +
    `${timeFormat(minutes)}:` +
    `${timeFormat(seconds)}:` +
    `${timeFormat(milliseconds, 2)}`;
}

mainBtn.addEventListener("click", () => {
  if (isRunning) {
    clearInterval(timer);
    isRunning = false;
  } else {
    timer = setInterval(() => {
      milliseconds++;
      if (milliseconds === 100) {
        milliseconds = 0;
        seconds++;
      }
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      timerDisplay();
    }, 10);
    isRunning = true;
  }
});

// clear back to 00:00:00:00 at default
clearBtn.addEventListener("click", () => {
  clearInterval(timer);
  milliseconds = 0;
  seconds = 0;
  minutes = 0;
  hours = 0;
  isRunning = false;
  timerDisplay();
});


// dark & light mode
toggleBtn.addEventListener("click", () => {
  if (main.classList.contains("light-mode")) {
    main.classList.remove("light-mode");
    main.classList.add("dark-mode");
    toggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    main.classList.remove("dark-mode");
    main.classList.add("light-mode");
    toggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
});

// To dispaly the stopwatch
timerDisplay();
