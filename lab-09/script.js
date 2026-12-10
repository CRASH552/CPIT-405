// Student ID: 2336829
// Student Name: Abdullah Hedaya

const loadFetchBtn = document.getElementById("load-fetch");
const loadXhrBtn = document.getElementById("load-xhr");
const statusEl = document.getElementById("status");
const tableBody = document.getElementById("table-body");

function renderRows(records) {
    tableBody.innerHTML = "";
    records.forEach((row) => {
        const tr = document.createElement("tr");
        const tdName = document.createElement("td");
        tdName.textContent = row.Name;
        const tdTotal = document.createElement("td");
        tdTotal.textContent = row.Total;
        tr.appendChild(tdName);
        tr.appendChild(tdTotal);
        tableBody.appendChild(tr);
    });
}

async function fetchJsonData() {
    statusEl.textContent = "Requesting api.php via fetch...";
    try {
        const response = await fetch("api.php");
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        console.log("JSON from PHP (fetch):", data);
        renderRows(data);
        statusEl.textContent = "Loaded successfully! Check browser console for JSON output.";
    } catch (err) {
        statusEl.textContent = `Request failed: ${err.message}`;
    }
}

function xhrJsonData() {
    statusEl.textContent = "Requesting api.php via XMLHttpRequest...";
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "api.php", true);
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            const data = JSON.parse(xhr.responseText);
            console.log("JSON from PHP (XHR):", data);
            renderRows(data);
            statusEl.textContent = "Loaded successfully! Check browser console for JSON output.";
        } else {
            statusEl.textContent = `Request failed: HTTP ${xhr.status}`;
        }
    };
    xhr.onerror = function () {
        statusEl.textContent = "Request failed due to a network error.";
    };
    xhr.send();
}

loadFetchBtn.addEventListener("click", fetchJsonData);
loadXhrBtn.addEventListener("click", xhrJsonData);
