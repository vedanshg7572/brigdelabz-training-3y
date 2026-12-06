// Q5 - College Timetable Viewer using Fetch API
// Run JSON Server on port 3005: json-server --watch db.json --port 3005

const API_URL = "http://localhost:3005/timetable";

let daySelect = document.getElementById("daySelect");
let container = document.getElementById("timetableContainer");

async function loadTimetable(day) {
    try {
        let response = await fetch(API_URL + "?day=" + encodeURIComponent(day));
        if (!response.ok) {
            throw new Error("Server error");
        }

        let classes = await response.json();
        renderTimetable(classes);
    } catch (error) {
        container.innerHTML = "<p class='empty-msg'>Could not load timetable. Check JSON Server on port 3005.</p>";
    }
}

function renderTimetable(classes) {
    container.innerHTML = "";

    if (classes.length === 0) {
        container.innerHTML = "<p class='empty-msg'>No classes today.</p>";
        return;
    }

    classes.forEach(function (item) {
        let card = document.createElement("div");
        card.className = "class-card";
        card.innerHTML = `
            <h3>${item.subject}</h3>
            <p><strong>Faculty:</strong> ${item.faculty}</p>
            <p><strong>Time:</strong> ${item.time}</p>
        `;
        container.appendChild(card);
    });
}

daySelect.addEventListener("change", function () {
    loadTimetable(this.value);
});

// load Monday timetable on page load
loadTimetable(daySelect.value);
