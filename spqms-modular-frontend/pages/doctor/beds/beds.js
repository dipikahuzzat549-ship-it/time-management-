document.addEventListener('DOMContentLoaded', () => {
  function render() {
    const beds = SPQMSStore.get('beds');
    document.getElementById('beds-grid').innerHTML = beds.map((b, i) => `
      <div class="card bed-card">
        <div class="flex-between">
          <strong>${b.id}</strong>
          <span class="badge ${b.status === 'Available' ? 'badge-success' : b.status === 'Occupied' ? 'badge-danger' : 'badge-warning'}">${b.status}</span>
        </div>
        <div class="text-muted" style="font-size:0.86rem;">${b.ward}</div>
        <div style="font-size:0.86rem;">${b.patient ? 'Patient: ' + b.patient : 'No patient assigned'}</div>
        <button class="btn btn-secondary btn-sm mt-1" data-toggle="${i}">Cycle Status</button>
      </div>
    `).join('');

    document.querySelectorAll('[data-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-toggle'));
        const order = ['Available', 'Occupied', 'Maintenance'];
        const next = order[(order.indexOf(beds[i].status) + 1) % order.length];
        beds[i].status = next;
        if (next !== 'Occupied') beds[i].patient = '';
        else if (!beds[i].patient) beds[i].patient = 'Assigned (Demo)';
        SPQMSStore.set('beds', beds);
        SPQMSStore.toast(`Bed ${beds[i].id} marked ${next}`, 'info');
        render();
      });
    });
  }
  render();
});
