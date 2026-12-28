const STORAGE_KEY = "app_pulse_v1";

const DEFAULT_APPS = [
  { id: 1, role: "AI Automation Specialist Intern", company: "UpTalkk", daysAgo: 2, status: "interview", resume: "Resume_AI_Ops_v3.pdf", nextStep: "Assessment submitted · Reply due in 48h" },
  { id: 2, role: "Relationship Manager (PO)", company: "ICICI Bank", daysAgo: 3, status: "interview", resume: "ICICI_Resume.doc", nextStep: "Aptitude test dates pending" },
  { id: 3, role: "Product & Growth Intern", company: "AeroLeads", daysAgo: 16, status: "ghosted", resume: "Resume_Growth_v1.pdf", nextStep: "No response in 16 days · Follow-up recommended" },
];

let APPLICATIONS = JSON.parse(localStorage.getItem(STORAGE_KEY)) || DEFAULT_APPS;
let filter = "all";
let query = "";

function saveApps() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(APPLICATIONS));
}

function renderStats() {
  const total = APPLICATIONS.length;
  const ghosted = APPLICATIONS.filter(a => a.status === "ghosted").length;
  const interviews = APPLICATIONS.filter(a => a.status === "interview").length;
  document.getElementById("statsBar").innerHTML = `
    <div class="stat-box"><div class="stat-num">${total}</div><div class="stat-lbl">Applied</div></div>
    <div class="stat-box"><div class="stat-num">${interviews}</div><div class="stat-lbl">Interview</div></div>
    <div class="stat-box"><div class="stat-num" style="color:var(--danger)">${ghosted}</div><div class="stat-lbl">Ghosted</div></div>
  `;
}

function renderList() {
  const list = document.getElementById("appList");
  const items = APPLICATIONS.filter(a =>
    (filter === "all" || a.status === filter) &&
    (a.role.toLowerCase().includes(query) || a.company.toLowerCase().includes(query))
  );

  if (items.length === 0) {
    list.innerHTML = `<div class="empty">No applications match this filter.</div>`;
    return;
  }

  list.innerHTML = items.map(a => `
    <article class="app-card status-${a.status}">
      <div>
        <div class="role">${a.role} · <span style="color:var(--accent)">${a.company}</span></div>
        <div class="meta">Applied ${a.daysAgo}d ago · Sent: <code>${a.resume}</code></div>
        <div class="timeline">STATUS: ${a.status.toUpperCase()} — ${a.nextStep}</div>
      </div>
      <div class="actions">
        <select class="btn" onchange="updateStatus(${a.id}, this.value)" aria-label="Change status">
          <option value="applied" ${a.status === 'applied' ? 'selected' : ''}>Applied</option>
          <option value="viewed" ${a.status === 'viewed' ? 'selected' : ''}>Viewed</option>
          <option value="interview" ${a.status === 'interview' ? 'selected' : ''}>Interview</option>
          <option value="ghosted" ${a.status === 'ghosted' ? 'selected' : ''}>Ghosted</option>
        </select>
        ${a.status === "ghosted"
          ? `<button class="btn btn-primary" onclick="copyFollowUp('${a.company}', '${a.role}', this)">Copy Follow-Up DM</button>`
          : ``
        }
        <button class="btn" onclick="deleteApp(${a.id})" title="Delete">✕</button>
      </div>
    </article>
  `).join("");
}

window.updateStatus = (id, newStatus) => {
  const app = APPLICATIONS.find(a => a.id === id);
  if (app) {
    app.status = newStatus;
    saveApps();
    renderStats();
    renderList();
  }
};

window.deleteApp = (id) => {
  APPLICATIONS = APPLICATIONS.filter(a => a.id !== id);
  saveApps();
  renderStats();
  renderList();
};

window.copyFollowUp = (company, role, btn) => {
  const msg = `Hi! I applied for the ${role} role at ${company} recently and wanted to briefly follow up. I've built live Make.com & Design Engineering projects and would love to contribute.`;
  navigator.clipboard?.writeText(msg);
  btn.textContent = "Copied DM ✓";
  document.getElementById("liveRegion").textContent = `Copied follow-up message for ${company}`;
  setTimeout(() => { btn.textContent = "Copy Follow-Up DM"; }, 2000);
};

document.getElementById("addAppBtn").addEventListener("click", () => {
  const role = prompt("Role title (e.g. Design Engineer Intern):");
  if (!role || !role.trim()) return;
  const company = prompt("Company name:") || "Company";
  const resume = prompt("Resume file sent (e.g. Resume_v3.pdf):") || "Resume.pdf";
  APPLICATIONS.unshift({
    id: Date.now(),
    role: role.trim(),
    company: company.trim(),
    daysAgo: 0,
    status: "applied",
    resume: resume.trim(),
    nextStep: "Just applied · Track response"
  });
  saveApps();
  renderStats();
  renderList();
});

document.getElementById("filterPills").addEventListener("click", (e) => {
  if (!e.target.classList.contains("pill")) return;
  document.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
  e.target.classList.add("active");
  filter = e.target.dataset.filter;
  renderList();
});

document.getElementById("searchBox").addEventListener("input", (e) => {
  query = e.target.value.toLowerCase().trim();
  renderList();
});

renderStats();
renderList();
