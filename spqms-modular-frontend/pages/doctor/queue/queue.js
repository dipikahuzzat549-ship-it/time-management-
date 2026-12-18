document.addEventListener('DOMContentLoaded', () => {
  function render() {
    const queue = SPQMSStore.get('queue');
    document.getElementById('doctor-queue-tbody').innerHTML = queue.map((q, idx) => `
      <tr>
        <td><strong>${q.token}</strong></td>
        <td>${q.patient}</td>
        <td>${q.dept}</td>
        <td>${q.slot}</td>
        <td><span class="badge ${q.status === 'Serving' ? 'badge-info' : q.status === 'Completed' ? 'badge-success' : 'badge-warning'}">${q.status}</span></td>
        <td class="q-actions">
          ${q.status !== 'Serving' && q.status !== 'Completed' ? `<button class="btn btn-accent btn-sm" data-action="serve" data-idx="${idx}">Call Next</button>` : ''}
          ${q.status === 'Serving' ? `<button class="btn btn-primary btn-sm" data-action="done" data-idx="${idx}">Complete</button>` : ''}
        </td>
      </tr>
    `).join('');

    document.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-idx'));
        const action = btn.getAttribute('data-action');
        if (action === 'serve') {
          queue.forEach(item => { if (item.status === 'Serving') item.status = 'Completed'; });
          queue[idx].status = 'Serving';
          SPQMSStore.toast(`Now calling ${queue[idx].token}`, 'info');
        } else {
          queue[idx].status = 'Completed';
          SPQMSStore.toast(`Marked ${queue[idx].token} completed`, 'success');
        }
        SPQMSStore.set('queue', queue);
        render();
      });
    });
  }
  render();
});
