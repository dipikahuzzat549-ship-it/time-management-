document.addEventListener('DOMContentLoaded', () => {
  const queue = SPQMSStore.get('queue');
  const tbody = document.getElementById('history-tbody');
  const filter = document.getElementById('status-filter');
  function render() {
    const val = filter.value;
    const rows = val === 'All' ? queue : queue.filter(q => q.status === val);
    tbody.innerHTML = rows.map(q => `
      <tr>
        <td><strong>${q.token}</strong></td>
        <td>${q.patient}</td>
        <td>${q.dept}</td>
        <td>${q.slot}</td>
        <td><span class="badge ${q.status === 'Completed' ? 'badge-success' : q.status === 'Serving' ? 'badge-info' : 'badge-warning'}">${q.status}</span></td>
        <td>${q.paid ? '<span class="badge badge-success">Paid</span>' : '<span class="badge badge-danger">Unpaid</span>'}</td>
      </tr>
    `).join('');
  }
  filter.addEventListener('change', render);
  render();
});
