let timer;          
let timeLeft = 0;    // Time in seconds

function startTimer() {
    clearInterval(timer); // reset old timer

    // Get input values
    let hours = parseInt(document.getElementById("hoursInput").value) || 0;
    let minutes = parseInt(document.getElementById("minutesInput").value) || 0;
    let seconds = parseInt(document.getElementById("secondsInput").value) || 0;

    timeLeft = hours * 3600 + minutes * 60 + seconds;

    if (timeLeft <= 0) {
        document.getElementById("display").innerText = "Please enter a valid time.";
        return;
    }

    updateDisplay();

    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();

        if (timeLeft <= 0) {
            clearInterval(timer);
            document.getElementById("display").innerText = "Time's up!";
        }
    }, 1000);
}

function updateDisplay() {
    let hrs = Math.floor(timeLeft / 3600);
    let mins = Math.floor((timeLeft % 3600) / 60);
    let secs = timeLeft % 60;

    document.getElementById("display").innerText = 
        `Time: ${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function resetTimer() {
    clearInterval(timer);
    document.getElementById("hoursInput").value = "0";
    document.getElementById("minutesInput").value = "0";
    document.getElementById("secondsInput").value = "0";
    document.getElementById("display").innerText = "Time: 00:00:00";
}
