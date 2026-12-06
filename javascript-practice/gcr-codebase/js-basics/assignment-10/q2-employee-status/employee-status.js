// Q2 - Employee Status Dashboard using XMLHttpRequest + PATCH
// Run JSON Server on port 3002: json-server --watch db.json --port 3002

const API_URL = "http://localhost:3002/employees";

function showError(message) {
    let errBox = document.getElementById("errorMsg");
    errBox.textContent = message;
    errBox.style.display = "block";
}

function clearError() {
    document.getElementById("errorMsg").style.display = "none";
}

// fetch all employees using XMLHttpRequest
function loadEmployees() {
    let xhr = new XMLHttpRequest();
    xhr.open("GET", API_URL, true);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let employees = JSON.parse(xhr.responseText);
            renderTable(employees);
        } else {
            showError("Could not load employees.");
        }
    };

    xhr.onerror = function () {
        showError("Network error: Make sure JSON Server is running on port 3002.");
    };

    xhr.send();
}

function renderTable(employees) {
    let tbody = document.getElementById("empTableBody");
    tbody.innerHTML = "";

    employees.forEach(function (emp) {
        let tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td><span class="badge ${emp.status}" id="badge-${emp.id}">${emp.status}</span></td>
            <td><button onclick="toggleStatus(${emp.id}, '${emp.status}')" id="btn-${emp.id}">Toggle Status</button></td>
        `;
        tbody.appendChild(tr);
    });
}

// toggle status optimistically and send PATCH request
function toggleStatus(id, currentStatus) {
    clearError();
    let newStatus = currentStatus === "active" ? "inactive" : "active";

    let badge = document.getElementById("badge-" + id);
    let btn = document.getElementById("btn-" + id);

    // update UI immediately
    badge.textContent = newStatus;
    badge.className = "badge " + newStatus;
    btn.setAttribute("onclick", `toggleStatus(${id}, '${newStatus}')`);

    let xhr = new XMLHttpRequest();
    xhr.open("PATCH", API_URL + "/" + id, true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {
        if (xhr.status < 200 || xhr.status >= 300) {
            revertUI(id, currentStatus);
        }
    };

    xhr.onerror = function () {
        revertUI(id, currentStatus);
    };

    xhr.send(JSON.stringify({ status: newStatus }));
}

function revertUI(id, oldStatus) {
    let badge = document.getElementById("badge-" + id);
    let btn = document.getElementById("btn-" + id);

    badge.textContent = oldStatus;
    badge.className = "badge " + oldStatus;
    btn.setAttribute("onclick", `toggleStatus(${id}, '${oldStatus}')`);
    showError("Failed to update status for employee ID " + id + ". Reverted changes.");
}

loadEmployees();
