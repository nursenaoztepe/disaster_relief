const API_URL = "https://api.npoint.io/433d2b54b3c3bb324e23";

let helpData = [];
let myTasks = JSON.parse(localStorage.getItem("myTasks")) || [];

const helpList = document.getElementById("helpList");
const myTasksDiv = document.getElementById("myTasks");
const categoryButtons = document.getElementById("categoryButtons");
const offlineBanner = document.getElementById("offlineBanner");
const taskCount = document.getElementById("taskCount");

async function fetchData() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    helpData = data;

    localStorage.setItem("cachedData", JSON.stringify(data));

    renderCategories();
    renderList(helpData);

  } catch (error) {
    loadOfflineData();
  }
}

function loadOfflineData() {
  const cached = JSON.parse(localStorage.getItem("cachedData"));

  if (cached) {
    helpData = cached;
    renderCategories();
    renderList(helpData);
  }
}

function renderList(data) {
  helpList.innerHTML = "";

  data.forEach(item => {

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${item.baslik}</h3>
      <p>${item.aciklama}</p>
      <p><strong>Kategori:</strong> ${item.kategori}</p>
      <button onclick="takeTask('${item.baslik}')">
        Ben Üstleniyorum
      </button>
    `;

    helpList.appendChild(card);
  });
}

function renderCategories() {

  const categories = [...new Set(helpData.map(item => item.kategori))];

  categoryButtons.innerHTML = `
    <button onclick="renderList(helpData)">Tümü</button>
  `;

  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.innerText = cat;

    btn.onclick = () => {
      const filtered = helpData.filter(item => item.kategori === cat);
      renderList(filtered);
    };

    categoryButtons.appendChild(btn);
  });
}

function takeTask(title) {

  if (!myTasks.includes(title)) {
    myTasks.push(title);
    localStorage.setItem("myTasks", JSON.stringify(myTasks));
    renderMyTasks();
  }
}

function removeTask(title) {
  myTasks = myTasks.filter(task => task !== title);
  localStorage.setItem("myTasks", JSON.stringify(myTasks));
  renderMyTasks();
}

function renderMyTasks() {
  myTasksDiv.innerHTML = "";

  myTasks.forEach(task => {

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <p>${task}</p>
      <button onclick="removeTask('${task}')">
        Sil
      </button>
    `;

    myTasksDiv.appendChild(div);
  });
  taskCount.innerText = myTasks.length;
}

window.addEventListener("offline", () => {
  offlineBanner.classList.remove("hidden");
});

window.addEventListener("online", () => {
  offlineBanner.classList.add("hidden");
});

fetchData();
renderMyTasks();
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();

  const filtered = helpData.filter(item =>
    item.baslik.toLowerCase().includes(value) ||
    item.aciklama.toLowerCase().includes(value)
  );

  renderList(filtered);
});