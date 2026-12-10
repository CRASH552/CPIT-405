const apiKeyInput = document.getElementById("api-key");
const searchInput = document.getElementById("search-input");
const xhrBtn = document.getElementById("xhr-btn");
const fetchPromiseBtn = document.getElementById("fetch-promise-btn");
const fetchAsyncBtn = document.getElementById("fetch-async-btn");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

function getParams() {
    const accessKey = apiKeyInput.value.trim();
    const query = searchInput.value.trim();
    if (!accessKey) {
        statusEl.textContent = "Please enter your Unsplash Access Key.";
        return null;
    }
    if (!query) {
        statusEl.textContent = "Please enter a search keyword.";
        return null;
    }
    return {
        accessKey,
        url: `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=12`
    };
}

function renderPhotos(photos, methodLabel) {
    resultsEl.innerHTML = "";
    if (!photos || photos.length === 0) {
        statusEl.textContent = `No results found (${methodLabel}).`;
        return;
    }
    statusEl.textContent = `Loaded ${photos.length} photos using ${methodLabel}.`;

    photos.forEach((photo) => {
        const card = document.createElement("div");
        card.className = "photo-card";

        const img = document.createElement("img");
        img.src = photo.urls.small;
        img.alt = photo.alt_description || "Unsplash Photo";

        const caption = document.createElement("p");
        caption.textContent = `By ${photo.user.name}`;

        card.appendChild(img);
        card.appendChild(caption);
        resultsEl.appendChild(card);
    });
}

// 1. XMLHttpRequest (XHR)
function searchWithXHR() {
    const params = getParams();
    if (!params) return;

    statusEl.textContent = "Loading with XHR...";
    const xhr = new XMLHttpRequest();
    xhr.open("GET", params.url, true);
    xhr.setRequestHeader("Authorization", `Client-ID ${params.accessKey}`);

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            const data = JSON.parse(xhr.responseText);
            renderPhotos(data.results, "XHR");
        } else {
            statusEl.textContent = `XHR Error: ${xhr.status} ${xhr.statusText}`;
        }
    };

    xhr.onerror = function () {
        statusEl.textContent = "XHR Network Error.";
    };

    xhr.send();
}

// 2. Fetch with Promises
function searchWithFetchPromises() {
    const params = getParams();
    if (!params) return;

    statusEl.textContent = "Loading with Fetch (Promises)...";
    fetch(params.url, {
        headers: {
            Authorization: `Client-ID ${params.accessKey}`
        }
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            return response.json();
        })
        .then((data) => {
            renderPhotos(data.results, "Fetch (Promises)");
        })
        .catch((error) => {
            statusEl.textContent = `Fetch Promise Error: ${error.message}`;
        });
}

// 3. Fetch with Async/Await
async function searchWithFetchAsync() {
    const params = getParams();
    if (!params) return;

    statusEl.textContent = "Loading with Fetch (Async/Await)...";
    try {
        const response = await fetch(params.url, {
            headers: {
                Authorization: `Client-ID ${params.accessKey}`
            }
        });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        renderPhotos(data.results, "Fetch (Async/Await)");
    } catch (error) {
        statusEl.textContent = `Async/Await Error: ${error.message}`;
    }
}

xhrBtn.addEventListener("click", searchWithXHR);
fetchPromiseBtn.addEventListener("click", searchWithFetchPromises);
fetchAsyncBtn.addEventListener("click", searchWithFetchAsync);

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchWithFetchAsync();
    }
});
