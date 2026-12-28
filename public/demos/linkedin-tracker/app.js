const APPLICATIONS = [
  { id: 1, role: "AI Automation Specialist Intern", company: "UpTalkk", daysAgo: 2, status: "interview", resume: "Resume_AI_Ops_v3.pdf", nextStep: "Assessment submitted · Reply due in 48h" },
  { id: 2, role: "Design Engineer Intern", company: "PixelCraft Labs", daysAgo: 5, status: "viewed", resume: "Resume_DesignEng_v2.pdf", nextStep: "Recruiter viewed profile 1 day ago" },
  { id: 3, role: "Product & Growth Intern", company: "AeroLeads", daysAgo: 16, status: "ghosted", resume: "Resume_Growth_v1.pdf", nextStep: "No response in 16 days · Follow-up recommended" },
  { id: 4, role: "UI/UX Design Intern", company: "Testline", daysAgo: 1, status: "applied", resume: "Resume_UIUX_v4.pdf", nextStep: "Application delivered · Avg response: 5 days" },
  { id: 5, role: "No-Code Automation Intern", company: "FlowStack", daysAgo: 19, status: "ghosted", resume: "Resume_AI_Ops_v3.pdf", nextStep: "No response in 19 days · Send 1-click nudge" },
];

let filter = "all";
let query = "";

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
        ${a.status === "ghosted"
          ? `<button class="btn btn-primary" onclick="copyFollowUp('${a.company}', '${a.role}', this)">Copy Follow-Up DM</button>`
          : `<button class="btn" onclick="alert('Resume sent: ${a.resume}')">View Sent CV</button>`
        }
      </div>
    </article>
  `).join("");
}

window.copyFollowUp = (company, role, btn) => {
  const msg = `Hi! I applied for the ${role} role at ${company} recently and wanted to briefly follow up. I've built live Make.com & Design Engineering projects and would love to contribute.`;
  navigator.clipboard?.writeText(msg);
  btn.textContent = "Copied DM ✓";
  document.getElementById("liveRegion").textContent = `Copied follow-up message for ${company}`;
  setTimeout(() => { btn.textContent = "Copy Follow-Up DM"; }, 2000);
};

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
