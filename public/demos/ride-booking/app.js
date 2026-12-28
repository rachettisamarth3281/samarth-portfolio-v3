let state = {
  status: "IDLE", // IDLE | REQUESTED | ACCEPTED | ARRIVED | IN_RIDE | COMPLETED | CANCELLED
  fare: 120,
  cancelFee: 0,
  lastMsg: "",
  note: "Ready to book a ride from SVPM College to Pune Station."
};

function update(patch, announceMsg) {
  state = { ...state, ...patch };
  if (announceMsg) document.getElementById("liveRegion").textContent = announceMsg;
  render();
}

function render() {
  document.getElementById("riderState").textContent = state.status;
  document.getElementById("driverState").textContent = state.status;

  const r = document.getElementById("riderBody");
  const d = document.getElementById("driverBody");

  // RIDER VIEW
  if (state.status === "IDLE") {
    r.innerHTML = `
      <div class="card"><strong>Route:</strong> SVPM -> Pune Station<br><small>Est. Fare: ₹${state.fare} (Simulated)</small></div>
      <button class="btn btn-primary" onclick="bookRide()">Book Bike Ride (₹${state.fare})</button>
    `;
  } else if (state.status === "REQUESTED") {
    r.innerHTML = `
      <div class="card">Finding nearby Captain...<div class="rule-note">Free cancellation available before driver accepts.</div></div>
      <button class="btn btn-danger" onclick="riderCancel()">Cancel Ride (Free)</button>
    `;
  } else if (state.status === "ACCEPTED" || state.status === "ARRIVED") {
    r.innerHTML = `
      <div class="card">
        <strong>Captain Rahul</strong> is ${state.status === "ARRIVED" ? "at your pickup!" : "on the way."}<br>
        ${state.lastMsg ? `<small>Last note: "${state.lastMsg}"</small>` : ""}
        <div class="rule-note">Rule: Cancelling after driver accepts incurs a ₹25 fee (simulated).</div>
      </div>
      <div class="actions">
        <button class="btn" onclick="sendPreset('I am at the main gate')">Msg: "At main gate"</button>
        <button class="btn btn-danger" onclick="riderCancel()">Cancel (₹25 Fee)</button>
      </div>
    `;
  } else if (state.status === "IN_RIDE") {
    r.innerHTML = `<div class="card"><strong>Ride in progress...</strong><br><small>Destination: Pune Station</small></div>`;
  } else if (state.status === "COMPLETED") {
    r.innerHTML = `<div class="card"><strong>Ride Completed!</strong><br>Paid ₹${state.fare} (Simulated).</div>`;
  } else if (state.status === "CANCELLED") {
    r.innerHTML = `<div class="card"><strong>Ride Cancelled</strong><br>${state.note}<br><small>Cancel fee: ₹${state.cancelFee} (Simulated)</small></div>`;
  }

  // DRIVER VIEW
  if (state.status === "IDLE") {
    d.innerHTML = `<div class="card">Online &amp; waiting for ride requests...</div>`;
  } else if (state.status === "REQUESTED") {
    d.innerHTML = `
      <div class="card"><strong>New Request!</strong><br>Pickup: SVPM -> Pune Station (₹${state.fare})</div>
      <button class="btn btn-ok" onclick="driverAccept()">Accept Ride</button>
    `;
  } else if (state.status === "ACCEPTED") {
    d.innerHTML = `
      <div class="card"><strong>Heading to pickup</strong><br>${state.lastMsg ? `Rider says: "${state.lastMsg}"` : "No messages yet."}</div>
      <button class="btn btn-primary" onclick="driverArrive()">Mark Arrived</button>
    `;
  } else if (state.status === "ARRIVED") {
    d.innerHTML = `
      <div class="card"><strong>Waiting at pickup</strong><br>${state.lastMsg ? `Rider says: "${state.lastMsg}"` : ""}</div>
      <button class="btn btn-ok" onclick="startRide()">Start Ride</button>
    `;
  } else if (state.status === "IN_RIDE") {
    d.innerHTML = `
      <div class="card"><strong>On trip to Pune Station</strong></div>
      <button class="btn btn-ok" onclick="completeRide()">Complete Ride</button>
    `;
  } else if (state.status === "COMPLETED") {
    d.innerHTML = `<div class="card"><strong>Earned ₹${state.fare}</strong> (Simulated)</div>`;
  } else if (state.status === "CANCELLED") {
    d.innerHTML = `<div class="card"><strong>Ride Cancelled</strong><br>${state.note}</div>`;
  }
}

window.bookRide = () => update({ status: "REQUESTED", cancelFee: 0, lastMsg: "" }, "Ride requested");
window.driverAccept = () => update({ status: "ACCEPTED" }, "Driver accepted");
window.driverArrive = () => update({ status: "ARRIVED" }, "Driver arrived");
window.startRide = () => update({ status: "IN_RIDE" }, "Ride started");
window.completeRide = () => update({ status: "COMPLETED" }, "Ride completed");
window.sendPreset = (msg) => update({ lastMsg: msg }, "Message sent to driver");
window.riderCancel = () => {
  const fee = state.status === "REQUESTED" ? 0 : 25;
  update({ status: "CANCELLED", cancelFee: fee, note: fee ? "Cancelled after driver accepted." : "Cancelled before acceptance." }, "Ride cancelled");
};

document.getElementById("conflictBtn").addEventListener("click", () => {
  if (state.status === "IDLE" || state.status === "COMPLETED" || state.status === "CANCELLED") return;
  update({ status: "REQUESTED", note: "Driver cancelled — re-matching another Captain." }, "Driver cancelled; re-matching");
});

document.getElementById("resetBtn").addEventListener("click", () => {
  update({ status: "IDLE", cancelFee: 0, lastMsg: "", note: "" }, "Demo reset");
});

render();
