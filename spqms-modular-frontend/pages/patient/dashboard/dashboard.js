document.addEventListener('DOMContentLoaded', () => {
  const queue = SPQMSStore.get('queue');
  const rx = SPQMSStore.get('prescriptions');
  const active = queue.find(q => q.status === 'Waiting' || q.status === 'Serving') || null;
  document.getElementById('stat-active-token').textContent = active ? active.token : 'None';
  document.getElementById('stat-waiting-count').textContent = queue.filter(q => q.status === 'Waiting').length;
  document.getElementById('stat-rx-count').textContent = rx.length;
  document.getElementById('stat-est-wait').textContent = (queue.filter(q => q.status === 'Waiting').length * 15) + ' min';

  const tbody = document.getElementById('upcoming-tbody');
  tbody.innerHTML = queue.slice(0, 5).map(q => `
    <tr>
      <td><strong>${q.token}</strong></td>
      <td>${q.dept}</td>
      <td>${q.slot}</td>
      <td><span class="badge ${q.status === 'Serving' ? 'badge-success' : q.status === 'Waiting' ? 'badge-warning' : 'badge-neutral'}">${q.status}</span></td>
    </tr>
  `).join('');
});
