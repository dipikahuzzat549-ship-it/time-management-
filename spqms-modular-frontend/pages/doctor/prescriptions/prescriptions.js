document.addEventListener('DOMContentLoaded', () => {
  function render() {
    const rx = SPQMSStore.get('prescriptions');
    document.getElementById('doc-rx-list').innerHTML = rx.map(r => `
      <div class="card" style="padding:0.9rem;">
        <div class="flex-between"><strong>${r.id} — ${r.patient}</strong><span class="badge badge-info">${r.date}</span></div>
        <div class="text-muted" style="font-size:0.86rem;">${r.diagnosis} &middot; ${r.medicines}</div>
      </div>
    `).join('');
  }
  document.getElementById('rx-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const rx = SPQMSStore.get('prescriptions');
    rx.unshift({
      id: 'RX-' + (2001 + rx.length),
      patient: document.getElementById('rx-patient').value.trim(),
      doctor: 'Dr. Ananya Sen',
      date: new Date().toISOString().slice(0, 10),
      diagnosis: document.getElementById('rx-diagnosis').value.trim(),
      medicines: document.getElementById('rx-medicines').value.trim(),
      notes: document.getElementById('rx-notes').value.trim()
    });
    SPQMSStore.set('prescriptions', rx);
    SPQMSStore.toast('Prescription saved (Demo).', 'success');
    e.target.reset();
    render();
  });
  render();
});
