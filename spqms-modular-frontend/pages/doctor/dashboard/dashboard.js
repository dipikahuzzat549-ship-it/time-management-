document.addEventListener('DOMContentLoaded', () => {
  const queue = SPQMSStore.get('queue');
  const beds = SPQMSStore.get('beds');
  const rx = SPQMSStore.get('prescriptions');
  document.getElementById('d-waiting').textContent = queue.filter(q => q.status === 'Waiting').length;
  document.getElementById('d-completed').textContent = queue.filter(q => q.status === 'Completed').length;
  document.getElementById('d-beds').textContent = beds.filter(b => b.status === 'Available').length;
  document.getElementById('d-rx').textContent = rx.length;
});
