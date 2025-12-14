let startTime;
let elapsedTime = 0;
let timerInterval;

// Show stopwatch after 2 seconds
setTimeout(() => {
    document.getElementById("intro").style.display = "none";
    document.getElementById("stopwatch").style.display = "block";
}, 2000);

// Start stopwatch
function startTimer() {
    startTime = Date.now() - elapsedTime;

    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime;
        document.getElementById("time").innerText =
            (elapsedTime / 1000).toFixed(2);
    }, 10);
}

// Stop stopwatch
function stopTimer() {
    clearInterval(timerInterval);
}

// Reset stopwatch
function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    document.getElementById("time").innerText = "0.00";
}
