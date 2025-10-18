let time = 0;
let interval = null;
let isRunning = false;

function startStop() {
  if (!isRunning) {
    isRunning = true;
    interval = setInterval(() => {
      time++;
      console.clear();
      console.log(`Time: ${time}s`);
    }, 1000);
  } else {
    isRunning = false;
    clearInterval(interval);
  }
}

function reset() {
  clearInterval(interval);
  time = 0;
  isRunning = false;
  console.clear();
  console.log("Time: 0s");
}

console.log("Stopwatch ready.");
console.log("Use startStop() to toggle and reset() to reset.");