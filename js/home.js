const STORAGE_KEY = "elixir_recent_searches";

let recentSearches = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let editIndex = null;

function saveAndShowRecent() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recentSearches));
    const container = document.getElementById("recent-searches");
    const clearButton = document.getElementById("clear-history-button");
    let html = "";

    for (let i = 0; i < recentSearches.length; i++) {
        html += `
            <div class="quick-tag" onclick="selectRecent(${i})">
                <span>${recentSearches[i]}</span>
                <span class="edit-tag" onclick="editRecent(event, ${i})">✎</span>
                <span class="remove-tag" onclick="deleteRecent(event, ${i})">×</span>
            </div>
        `;
    }

    container.innerHTML = html;

    if (recentSearches.length > 0) {
        clearButton.classList.remove("hidden");
    } else {
        clearButton.classList.add("hidden");
    }
}

function showAnswer(text) {
    const response = document.getElementById("search-response");
    const q = text.toLowerCase();

    if (q.includes("precio")) {
        response.textContent = "Nuestras prendas van desde 35 € en accesorios hasta 120 € en chaquetas.";
    } else if (q.includes("oferta")) {
        response.textContent = "Tienes un 15% de descuento en la Colección Principal por tiempo limitado.";
    } else if (q.includes("lanzamiento") || q.includes("proximo")) {
        response.textContent = "El próximo lanzamiento incluye la Chaqueta Reversible y las Elixir Spiders Jerseys.";
    } else {
        response.textContent = `Resultados mostrados para: "${text}".`;
    }
}

function selectPreset(text) {
    document.getElementById("search-input").value = text;
    showAnswer(text);
}

function selectRecent(index) {
    document.getElementById("search-input").value = recentSearches[index];
    showAnswer(recentSearches[index]);
}

function editRecent(event, index) {
    event.stopPropagation();
    document.getElementById("search-input").value = recentSearches[index];
    document.getElementById("search-button").textContent = "Guardar";
    editIndex = index;
}

function deleteRecent(event, index) {
    event.stopPropagation();
    recentSearches.splice(index, 1);
    saveAndShowRecent();
}

function clearAllHistory() {
    recentSearches = [];
    editIndex = null;
    document.getElementById("search-button").textContent = "Buscar";
    saveAndShowRecent();
}

document.getElementById("search-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const input = document.getElementById("search-input");
    const text = input.value.trim();

    if (!text) return;

    if (editIndex !== null) {
        recentSearches[editIndex] = text;
        editIndex = null;
        document.getElementById("search-button").textContent = "Buscar";
    } else {
        recentSearches.push(text);
    }

    showAnswer(text);
    saveAndShowRecent();
});

saveAndShowRecent();
