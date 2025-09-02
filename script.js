// script.js
let logs = [];
const API_BASE = "http://localhost:5000/api";

// Load logs from backend on page load
window.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch(`${API_BASE}/logs`);
        const data = await response.json();
        logs = data.logs || [];
        displayLogs();
    } catch (error) {
        console.error("Failed to load logs:", error);
        // Fallback to local storage if backend is unavailable
        const savedLogs = localStorage.getItem('moodLogs');
        if (savedLogs) {
            logs = JSON.parse(savedLogs);
            displayLogs();
        }
    }
});

async function saveMood(mood) {
    const date = new Date().toLocaleString();
    logs.push({ date, mood });
    
    try {
        await fetch(`${API_BASE}/mood`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ mood })
        });
    } catch (error) {
        console.error("Failed to save mood to backend:", error);
        // Fallback to local storage
        localStorage.setItem('moodLogs', JSON.stringify(logs));
    }
    
    displayLogs();
}

async function saveJournal() {
    const entry = document.getElementById("journalEntry").value;
    if (entry.trim() === "") return alert("Write something first!");
    
    const date = new Date().toLocaleString();
    logs.push({ date, mood: "Journal Entry 📖", entry });
    
    try {
        await fetch(`${API_BASE}/journal`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ entry })
        });
    } catch (error) {
        console.error("Failed to save journal to backend:", error);
        // Fallback to local storage
        localStorage.setItem('moodLogs', JSON.stringify(logs));
    }
    
    document.getElementById("journalEntry").value = "";
    displayLogs();
}

function displayLogs() {
    const logDiv = document.getElementById("log");
    logDiv.innerHTML = logs.map(l => `
        <div class="log-entry">
            <strong>${l.date}</strong><br>
            <span>${l.mood}</span>
            ${l.entry ? `<p>${l.entry}</p>` : ""}
        </div>
    `).reverse().join("");
}
