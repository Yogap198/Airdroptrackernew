// === LocalStorage Key ===
const STORAGE_KEY = "airdrop_data";

// === DOM Elements ===
const formElements = {
  project: document.getElementById("project"),
  category: document.getElementById("category"),
  status: document.getElementById("status"),
  wallet: document.getElementById("wallet"),
  source: document.getElementById("source"),
  reward: document.getElementById("reward"),
  cost: document.getElementById("cost"),
  note: document.getElementById("note"),
  addBtn: document.getElementById("add-btn"),
  tableBody: document.querySelector("#airdrop-table tbody"),
};

let editingIndex = null;

// === Load data on start ===
document.addEventListener("DOMContentLoaded", () => {
  loadData();
  setupThemeToggle();
});

// === Toggle Dark/Light Mode ===
function setupThemeToggle() {
  const toggleBtn = document.getElementById("toggle-mode");
  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });

  const currentTheme = localStorage.getItem("theme");
  if (currentTheme === "dark") {
    document.body.classList.add("dark");
  }
}

// === Add/Edit Data ===
formElements.addBtn.addEventListener("click", () => {
  const data = {
    project: formElements.project.value,
    category: formElements.category.value,
    status: formElements.status.value,
    wallet: formElements.wallet.value,
    source: formElements.source.value,
    reward: parseFloat(formElements.reward.value) || 0,
    cost: parseFloat(formElements.cost.value) || 0,
    net: 0,
    date: new Date().toLocaleDateString(),
    note: formElements.note.value
  };

  data.net = data.reward - data.cost;

  const list = getStoredData();

  if (editingIndex !== null) {
    list[editingIndex] = data;
    editingIndex = null;
    formElements.addBtn.textContent = "Tambah";
  } else {
    list.push(data);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  clearForm();
  loadData();
});

// === Load & Render Table ===
function loadData() {
  const list = getStoredData();
  formElements.tableBody.innerHTML = "";

  list.forEach((item, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.project}</td>
      <td>${item.category}</td>
      <td>${item.date}</td>
      <td>${item.status}</td>
      <td>${item.wallet}</td>
      <td><a href="${item.source}" target="_blank">Link</a></td>
      <td>$${item.reward.toFixed(2)}</td>
      <td>$${item.cost.toFixed(2)}</td>
      <td>$${item.net.toFixed(2)}</td>
      <td>
        <button class="edit-btn" onclick="editData(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteData(${index})">Hapus</button>
      </td>
    `;

    formElements.tableBody.appendChild(row);
  });

  updateCharts(list);
}

// === Edit Data ===
function editData(index) {
  const list = getStoredData();
  const data = list[index];

  formElements.project.value = data.project;
  formElements.category.value = data.category;
  formElements.status.value = data.status;
  formElements.wallet.value = data.wallet;
  formElements.source.value = data.source;
  formElements.reward.value = data.reward;
  formElements.cost.value = data.cost;
  formElements.note.value = data.note;

  editingIndex = index;
  formElements.addBtn.textContent = "Update";
}

// === Delete Data ===
function deleteData(index) {
  if (!confirm("Yakin ingin menghapus data ini?")) return;

  const list = getStoredData();
  list.splice(index, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  loadData();
}

// === Helpers ===
function getStoredData() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function clearForm() {
  Object.values(formElements).forEach((el) => {
    if (el.tagName === "INPUT" || el.tagName === "SELECT") {
      el.value = "";
    }
  });
  formElements.addBtn.textContent = "Tambah";
}