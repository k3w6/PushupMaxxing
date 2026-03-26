// State management
let history = JSON.parse(localStorage.getItem('pushupHistory')) || [];

// DOM Elements
const dailyMaxEl = document.getElementById('daily-max');
const streakEl = document.getElementById('streak');
const pushupInput = document.getElementById('pushup-input');
const logBtn = document.getElementById('log-btn');
const historyList = document.getElementById('history-list');

// Initialize App
function init() {
    updateStats();
    renderHistory();
}

// Update UI Stats
function updateStats() {
    const today = new Date().toLocaleDateString();
    const todayLogs = history.filter(log => log.date === today);
    const maxToday = todayLogs.length > 0 ? Math.max(...todayLogs.map(l => l.count)) : 0;
    
    dailyMaxEl.innerText = maxToday;
    streakEl.innerText = calculateStreak();
}

// Calculate Streak (Consecutive days with at least one log)
function calculateStreak() {
    if (history.length === 0) return 0;

    const uniqueDates = [...new Set(history.map(log => log.date))].sort((a, b) => new Date(b) - new Date(a));
    let streak = 0;
    let currentDate = new Date();
    
    for (let i = 0; i < uniqueDates.length; i++) {
        const logDate = new Date(uniqueDates[i]);
        const diffDays = Math.floor((currentDate - logDate) / (1000 * 60 * 60 * 24));
        
        if (diffDays === streak || (i === 0 && diffDays === 1)) {
            streak++;
        } else if (diffDays > streak) {
            break;
        }
    }
    return streak;
}

// Log Pushups
function logPushups() {
    const count = parseInt(pushupInput.value);
    if (!count || count <= 0) {
        alert("Please enter a valid number of pushups!");
        return;
    }

    const newLog = {
        count: count,
        date: new Date().toLocaleDateString(),
        timestamp: new Date().getTime()
    };

    history.unshift(newLog); // Add to beginning
    localStorage.setItem('pushupHistory', JSON.stringify(history));
    
    pushupInput.value = '';
    updateStats();
    renderHistory();

    // Visual feedback
    logBtn.innerText = "LOGGED!";
    logBtn.style.background = "linear-gradient(135deg, #00C851, #007E33)";
    setTimeout(() => {
        logBtn.innerText = "SUBMIT REP MAX";
        logBtn.style.background = "";
    }, 1500);
}

// Render History List
function renderHistory() {
    if (history.length === 0) return;

    historyList.innerHTML = history.slice(0, 10).map(log => `
        <div class="history-item">
            <span class="history-date">${log.date}</span>
            <span class="history-count">${log.count} Reps</span>
        </div>
    `).join('');
}

// Event Listeners
logBtn.addEventListener('click', logPushups);
pushupInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') logPushups();
});

// Run Init
init();
