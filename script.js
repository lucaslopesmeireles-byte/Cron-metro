let timer;
let isRunning = false;
let seconds = 0;
let lapCount = 0;

function formatTime(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateDisplay() {
    document.getElementById('display').textContent = formatTime(seconds);
}

function start() {
    if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
            seconds++;
            updateDisplay();
        }, 1000);
    }
}

function pause() {
    isRunning = false;
    clearInterval(timer);
}

function reset() {
    isRunning = false;
    clearInterval(timer);
    seconds = 0;
    lapCount = 0;
    updateDisplay();
    document.getElementById('laps').innerHTML = '';
}

function lap() {
    if (seconds > 0) {
        lapCount++;
        const lapsContainer = document.getElementById('laps');
        
        if (lapCount === 1) {
            lapsContainer.innerHTML = '<h2>Voltas</h2>';
        }
        
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        lapItem.innerHTML = `
            <span class="lap-number">Volta ${lapCount}</span>
            <span>${formatTime(seconds)}</span>
        `;
        lapsContainer.appendChild(lapItem);
    }
}