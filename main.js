// LocalStorage keys
const KEY_A = "dominoes_history_A";
const KEY_B = "dominoes_history_B";

// DOM elements
const totalAText = document.getElementById("totalAText");
const totalBText = document.getElementById("totalBText");
const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");
const historyAEl = document.getElementById("historyA");
const historyBEl = document.getElementById("historyB");
const addABtn = document.getElementById("addABtn");
const addBBtn = document.getElementById("addBBtn");
const clearDataBtn = document.getElementById("clearDataBtn");

// Read array from localStorage (or default)
function loadHistory(key, defaultValue) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return defaultValue;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return defaultValue;
    return parsed.map(Number).filter((n) => !Number.isNaN(n));
  } catch {
    return defaultValue;
  }
}

// Save array to localStorage
function saveHistory(key, arr) {
  localStorage.setItem(key, JSON.stringify(arr));
}

// Compute sum
function sum(values) {
  return values.reduce((acc, n) => acc + n, 0);
}



// Render history list
function renderHistory(container, values) {
  container.innerHTML = "";
  if (values.length === 0) {
    const empty = document.createElement("div");
    empty.className = "text-gray-400 text-sm";
    empty.textContent = "No entries yet.";
    container.appendChild(empty);
    return;
  }

  values
    .slice() // copy
    .reverse() // show newest on top
    .forEach((value) => {
      const row = document.createElement("div");
      row.className =
        "py-1 border-b last:border-b-0 border-gray-100 text-sm";
      row.textContent = value;
      container.appendChild(row);
    });
}

// Load initial data (with default mock to match your design)
let historyA = loadHistory(KEY_A, [19, 18, 45, 35]);
let historyB = loadHistory(KEY_B, [14, 18, 55, 32]);

function renderAll() {
  // Render totals
  totalAText.textContent = "Total A: " + sum(historyA);
  totalBText.textContent = "Total B: " + sum(historyB);

  // Render histories
  renderHistory(historyAEl, historyA);
  renderHistory(historyBEl, historyB);
}

// Add number to A
addABtn.addEventListener("click", () => {
  const value = Number(inputA.value);
  if (Number.isNaN(value) || inputA.value.trim() === "") {
    inputA.focus();
    return;
  }
  historyA.push(value);
  saveHistory(KEY_A, historyA);
  inputA.value = "";
  renderAll();
});

// Add number to B
addBBtn.addEventListener("click", () => {
  const value = Number(inputB.value);
  if (Number.isNaN(value) || inputB.value.trim() === "") {
    inputB.focus();
    return;
  }
  historyB.push(value);
  saveHistory(KEY_B, historyB);
  inputB.value = "";
  renderAll();
});

// Clear all data (A + B)
clearDataBtn.addEventListener("click", () => {
  historyA = [];
  historyB = [];
  saveHistory(KEY_A, historyA);
  saveHistory(KEY_B, historyB);
  renderAll();
});

// Initial render
renderAll();