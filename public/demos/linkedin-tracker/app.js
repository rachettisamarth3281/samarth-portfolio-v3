const STORAGE_KEY = "app_pulse_2sided_v1";

const DEFAULT_APPS = [
  { id: 1, role: "AI Automation Specialist Intern", company: "UpTalkk", daysAgo: 2, status: "applied", resume: "Resume_AI_Ops_v3.pdf" },
  { id: 2, role: "Design Engineer Intern", company: "PixelCraft", daysAgo: 5, status: "viewed", resume: "Resume_DesignEng_v2.pdf" },
  { id: 3, role: "Product & Growth Intern", company: "AeroLeads", daysAgo: 16, status: "ghosted", resume: "Resume_Growth_v1.pdf" },
];

let APPLICATIONS = JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(DEFAULT_APPS);

function saveAndRender(msg) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(APPLICATIONS));
  if (msg) document.getElementById("liveRegion").textContent = msg;
  render();
}

function render() {
  const interviews = APPLICATIONS.filter(a => a.status === "interview").length;
  document.getElementById("statsText").textContent = `${APPLICATIONS.length} Apps · ${interviews} Interview`;

  // LEFT: APPLICANT VIEW
  document.getElementById("applicantList").innerHTML = APPLICATIONS.map(a => {
    const canWithdraw = a.status === "applied";
    return `
      <article class="app-card status-${a.status}">
        <div class="role">${a.role} · <span style="color:var(--accent)">${a.company}</span></div>
        <div class="meta">Sent: <code>${a.resume}</code> · Status: <b>${a.status.toUpperCase()}</b></div>
        <div class="actions">
          ${a.status === "ghosted"
            ? `<button class="btn btn-primary" onclick="copyDM('${a.company}','${a.role}',this)">Copy Follow-Up DM</button>`
            : ``}
          <button class="btn" ${canWithdraw ? "" : "disabled"} onclick="withdrawApp(${a.id})">
            ${canWithdraw ? "Withdraw" : "🔒 Withdraw Locked"}
          </button>
        </div>
      </article>
    `;
  }).join("");

  // RIGHT: RECRUITER ATS VIEW
  document.getElementById("recruiterList").innerHTML = APPLICATIONS.map(a => `
    <article class="app-card status-${a.status}">
      <div class="role">Candidate: Samarth R. · <span style="color:#60a5fa">${a.role}</span></div>
      <div class="meta">${a.company} · Resume: <code>${a.resume}</code> · State: <b>${a.status.toUpperCase()}</b></div>
      <div class="actions">
        ${a.status === "withdrawn"
          ? `<span class="meta">Applicant withdrew before review.</span>`
          : `
            <button class="btn" onclick="setStatus(${a.id}, 'viewed')">Mark Viewed</button>
            <button class="btn btn-ok" onclick="setStatus(${a.id}, 'interview')">Shortlist</button>
            <button class="btn" onclick="setStatus(${a.id}, 'ghosted')">Simulate 14d Ghost</button>
          `}
      </div>
    </article>
  `).join("");
}

window.setStatus = (id, status) => {
  const app = APPLICATIONS.find(a => a.id === id);
  if (app) {
    app.status = status;
    saveAndRender(`Recruiter marked ${app.company} as ${status}`);
  }
};

window.withdrawApp = (id) => {
  const app = APPLICATIONS.find(a => a.id === id);
  if (app && app.status === "applied") {
    app.status = "withdrawn";
    saveAndRender(`Withdrew application from ${app.company}`);
  }
};

window.copyDM = (company, role, btn) => {
  navigator.clipboard?.writeText(`Hi! Following up on my ${role} application at ${company}.`);
  btn.textContent = "Copied ✓";
  setTimeout(() => { btn.textContent = "Copy Follow-Up DM"; }, 1800);
};

document.getElementById("addAppBtn").addEventListener("click", () => {
  const role = prompt("Role title:");
  if (!role || !role.trim()) return;
  const company = prompt("Company name:") || "Startup";
  APPLICATIONS.unshift({ id: Date.now(), role: role.trim(), company: company.trim(), daysAgo: 0, status: "applied", resume: "Resume_v3.pdf" });
  saveAndRender("Added new application");
});

document.getElementById("resetBtn").addEventListener("click", () => {
  APPLICATIONS = structuredClone(DEFAULT_APPS);
  saveAndRender("Demo reset");
});

render();
