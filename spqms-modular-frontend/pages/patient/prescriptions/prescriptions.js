document.addEventListener('DOMContentLoaded', () => {
  const rxList = SPQMSStore.get('prescriptions');
  const wrap = document.getElementById('rx-list');
  wrap.innerHTML = rxList.map(r => `
    <article class="card rx-card">
      <div class="flex-between mb-2">
        <strong>${r.id} — ${r.diagnosis}</strong>
        <span class="badge badge-info">${r.date}</span>
      </div>
      <p class="text-muted" style="margin:0.2rem 0;">Doctor: <strong>${r.doctor}</strong> &middot; Patient: ${r.patient}</p>
      <p style="margin:0.5rem 0;"><strong>Medicines:</strong> ${r.medicines}</p>
      <p class="text-muted" style="margin:0;"><strong>Notes:</strong> ${r.notes}</p>
    </article>
  `).join('');
});
