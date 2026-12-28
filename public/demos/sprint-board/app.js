const STORAGE_KEY = "sprint_board_tasks_v1";

const DEFAULT_TASKS = [
  { id: 1, title: "Design tokens setup", desc: "Define colours, spacing, and radius in :root", priority: "high", status: "todo" },
  { id: 2, title: "Build toolbar with Flexbox", desc: "Align title left and buttons right", priority: "med", status: "todo" },
  { id: 3, title: "3-column CSS Grid", desc: "Make columns stack on mobile screens", priority: "low", status: "doing" },
];

let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_TASKS;
let currentFilter = "all";
let searchQuery = "";

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function announce(msg) {
  const live = document.getElementById("live-status");
  if (live) live.textContent = msg;
}

function createTaskCard(task, index) {
  const card = document.createElement("article");
  card.className = `card card-${task.priority || 'med'}`;

  const prevStatus = task.status === "done" ? "doing" : task.status === "doing" ? "todo" : null;
  const nextStatus = task.status === "todo" ? "doing" : task.status === "doing" ? "done" : null;

  card.innerHTML = `
    <div class="card-top">
      <span class="task-id">#${String(index + 1).padStart(2, '0')} · ${(task.priority || 'med').toUpperCase()}</span>
      <button class="btn-delete" aria-label="Delete ${task.title}" title="Delete">✕</button>
    </div>
    <h3>${task.title}</h3>
    <p>${task.desc}</p>
    <div class="card-actions">
      ${prevStatus ? `<button class="btn btn-secondary btn-sm btn-prev">← ${prevStatus.toUpperCase()}</button>` : ""}
      ${nextStatus ? `<button class="btn btn-secondary btn-sm btn-next">${nextStatus.toUpperCase()} →</button>` : ""}
    </div>
  `;

  card.querySelector(".btn-delete").addEventListener("click", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    saveTasks();
    announce(`Deleted ${task.title}`);
    renderBoard();
  });

  const prevBtn = card.querySelector(".btn-prev");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      task.status = prevStatus;
      saveTasks();
      announce(`Moved ${task.title} to ${prevStatus}`);
      renderBoard();
    });
  }

  const nextBtn = card.querySelector(".btn-next");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      task.status = nextStatus;
      saveTasks();
      announce(`Moved ${task.title} to ${nextStatus}`);
      renderBoard();
    });
  }

  return card;
}

function renderBoard() {
  const statuses = ["todo", "doing", "done"];

  statuses.forEach((status) => {
    const container = document.getElementById(`${status}-list`);
    const countBadge = document.getElementById(`${status}-count`);
    const column = container.parentElement;

    if (currentFilter !== "all" && currentFilter !== status) {
      column.style.display = "none";
      return;
    }
    column.style.display = "block";

    const filtered = tasks.filter(
      (t) =>
        t.status === status &&
        (t.title.toLowerCase().includes(searchQuery) || t.desc.toLowerCase().includes(searchQuery))
    );

    countBadge.textContent = filtered.length;
    container.innerHTML = "";

    if (filtered.length === 0) {
      container.innerHTML = `<div class="empty-state">No tasks yet (empty state)</div>`;
    } else {
      filtered.forEach((task, idx) => container.appendChild(createTaskCard(task, idx)));
    }
  });
}

// Accessible Modal Management
const modal = document.getElementById("taskModal");
const addBtn = document.getElementById("addTaskBtn");
const cancelBtn = document.getElementById("cancelModalBtn");
const taskForm = document.getElementById("taskForm");
const titleInput = document.getElementById("taskTitle");

function openModal() {
  modal.hidden = false;
  titleInput.focus();
}

function closeModal() {
  modal.hidden = true;
  taskForm.reset();
  addBtn.focus();
}

addBtn.addEventListener("click", openModal);
cancelBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;
  const desc = document.getElementById("taskDesc").value.trim() || "No description";
  const priority = document.getElementById("taskPriority").value;

  tasks.push({ id: Date.now(), title, desc, priority, status: "todo" });
  saveTasks();
  announce(`Added ${title} to To Do`);
  closeModal();
  renderBoard();
});

document.getElementById("filterBtn").addEventListener("click", (e) => {
  const order = ["all", "todo", "doing", "done"];
  currentFilter = order[(order.indexOf(currentFilter) + 1) % order.length];
  e.target.textContent = `Filter: ${currentFilter.toUpperCase()}`;
  renderBoard();
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value.toLowerCase().trim();
  renderBoard();
});

renderBoard();
