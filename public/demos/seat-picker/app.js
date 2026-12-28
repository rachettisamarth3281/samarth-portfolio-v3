const ROWS = [
  { row: "A", tier: "PLAT ₹350", price: 350, sold: [1, 6] },
  { row: "B", tier: "GOLD ₹240", price: 240, sold: [2] },
  { row: "C", tier: "GOLD ₹240", price: 240, sold: [] },
  { row: "D", tier: "SILV ₹160", price: 160, sold: [3, 4] },
];

let seats = [];
let selectedIds = [];
let alertMsg = "";

function initSeats() {
  seats = [];
  ROWS.forEach(r => {
    for (let c = 1; c <= 8; c++) {
      seats.push({
        id: `${r.row}${c}`,
        row: r.row,
        tier: r.tier,
        price: r.price,
        status: r.sold.includes(c) ? "sold" : "free"
      });
    }
  });
  selectedIds = [];
  alertMsg = "";
}

function render() {
  const grid = document.getElementById("seatGrid");
  grid.innerHTML = ROWS.map(r => {
    const rowSeats = seats.filter(s => s.row === r.row);
    return `
      <div class="seat-row">
        <span class="row-label">${r.tier}</span>
        ${rowSeats.map(s => {
          const isSel = selectedIds.includes(s.id);
          const cls = s.status === "sold" ? "sold" : isSel ? "selected" : s.status === "conflict" ? "conflict" : "";
          return `<button class="seat ${cls}" ${s.status === "sold" ? "disabled" : ""} onclick="toggleSeat('${s.id}')" aria-label="Seat ${s.id} ${s.tier} ${s.status}">${s.id}</button>`;
        }).join("")}
      </div>
    `;
  }).join("");

  const total = selectedIds.reduce((sum, id) => sum + seats.find(s => s.id === id).price, 0);
  document.getElementById("selectedText").textContent = `${selectedIds.length} SEATS: ${selectedIds.join(", ") || "NONE"}`;
  document.getElementById("totalText").textContent = `₹${total}`;

  const alertBox = document.getElementById("alertBox");
  alertBox.hidden = !alertMsg;
  alertBox.textContent = alertMsg;

  document.getElementById("conflictBtn").disabled = selectedIds.length === 0;
  document.getElementById("payBtn").disabled = selectedIds.length === 0;
}

window.toggleSeat = (id) => {
  alertMsg = "";
  if (selectedIds.includes(id)) {
    selectedIds = selectedIds.filter(x => x !== id);
  } else {
    if (selectedIds.length >= 6) {
      alertMsg = "Limit reached: You can book a maximum of 6 seats per order.";
      render();
      return;
    }
    selectedIds.push(id);
  }
  render();
};

document.getElementById("conflictBtn").addEventListener("click", () => {
  if (selectedIds.length === 0) return;
  const stolenId = selectedIds[0];
  const seat = seats.find(s => s.id === stolenId);
  seat.status = "sold";
  selectedIds = selectedIds.filter(x => x !== stolenId);
  const alt = seats.find(s => s.row === seat.row && s.status === "free" && !selectedIds.includes(s.id));
  if (alt) alt.status = "conflict";
  alertMsg = `${stolenId} was just booked by someone else. ${alt ? `${alt.id} is free at the same price (₹${seat.price}).` : "Please pick another seat."}`;
  render();
});

document.getElementById("payBtn").addEventListener("click", () => {
  selectedIds.forEach(id => { seats.find(s => s.id === id).status = "sold"; });
  alertMsg = `Booked ${selectedIds.join(", ")}! (Simulated payment)`;
  selectedIds = [];
  render();
});

document.getElementById("resetBtn").addEventListener("click", () => { initSeats(); render(); });

initSeats();
render();
