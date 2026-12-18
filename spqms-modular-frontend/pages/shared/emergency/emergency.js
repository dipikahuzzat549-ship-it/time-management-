document.addEventListener('DOMContentLoaded', () => {
  function render() {
    const items = SPQMSStore.get('emergencies');
    document.getElementById('sos-log').innerHTML = items.length ? items.map(e => `
      <tr><td>${e.id}</td><td>${e.type}</td><td>${e.location}</td><td><span class="badge badge-danger">${e.status}</span></td><td>${e.time}</td></tr>
    `).join('') : '<tr><td colspan="5" class="text-muted">No simulated emergency requests yet.</td></tr>';
  }
  document.getElementById('sos-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const items = SPQMSStore.get('emergencies');
    items.unshift({
      id: 'SOS-' + (100 + items.length + 1),
      type: document.getElementById('sos-type').value,
      location: document.getElementById('sos-location').value.trim(),
      status: 'Logged (Demo)',
      time: new Date().toLocaleTimeString()
    });
    SPQMSStore.set('emergencies', items);
    SPQMSStore.toast('Emergency request logged locally (Demo only).', 'warning');
    e.target.reset();
    render();
  });
  render();
});
