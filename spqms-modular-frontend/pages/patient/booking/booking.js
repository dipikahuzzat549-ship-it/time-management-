document.addEventListener('DOMContentLoaded', () => {
  const doctors = SPQMSStore.get('doctors');
  const select = document.getElementById('doctor-select');
  const list = document.getElementById('doctor-list');

  select.innerHTML = doctors.map(d => `<option value="${d.id}">${d.name} — ${d.specialty} (Rs. ${d.fee})</option>`).join('');
  list.innerHTML = doctors.map(d => `
    <div class="doc-card">
      <div><strong>${d.name}</strong><div class="text-muted" style="font-size:0.85rem;">${d.specialty} &middot; ${d.room}</div></div>
      <span class="badge ${d.status === 'Available' ? 'badge-success' : 'badge-warning'}">${d.status}</span>
    </div>
  `).join('');

  document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const docId = select.value;
    const doc = doctors.find(d => d.id === docId);
    const patient = document.getElementById('patient-name').value.trim();
    const slot = document.getElementById('slot-select').value;
    const queue = SPQMSStore.get('queue');
    const nextNum = 101 + queue.length;
    const token = 'T-' + nextNum;
    queue.push({ token, patient, doctorId: doc.id, dept: doc.specialty, slot, status: 'Waiting', fee: doc.fee, paid: false });
    SPQMSStore.set('queue', queue);
    SPQMSStore.toast(`Booked token ${token} with ${doc.name} (Demo)`, 'success');
    e.target.reset();
  });
});
