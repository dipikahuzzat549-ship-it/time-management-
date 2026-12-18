document.addEventListener('DOMContentLoaded', () => {
  function render() {
    const queue = SPQMSStore.get('queue');
    const serving = queue.find(q => q.status === 'Serving') || queue[0];
    const waiting = queue.filter(q => q.status === 'Waiting');
    const mine = waiting[0] || serving;

    document.getElementById('now-serving').textContent = serving ? serving.token : '--';
    document.getElementById('my-token').textContent = mine ? mine.token : '--';
    document.getElementById('my-meta').textContent = mine ? `${mine.dept} • ${mine.slot} • ${mine.status}` : 'No active token';
    document.getElementById('ahead-count').textContent = waiting.length;
    document.getElementById('est-time').textContent = (waiting.length * 15) + ' mins';
  }
  render();
  document.getElementById('refresh-token').addEventListener('click', () => {
    render();
    SPQMSStore.toast('Live queue status refreshed.', 'info');
  });
});
