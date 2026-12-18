document.addEventListener('DOMContentLoaded', () => {
  function render() {
    const items = SPQMSStore.get('feedbacks');
    document.getElementById('fb-list').innerHTML = items.map(f => `
      <div class="fb-item">
        <div class="flex-between"><strong>${f.category}</strong><span class="badge badge-success">${f.rating} / 5</span></div>
        <p style="margin:0.4rem 0;">${f.comment}</p>
        <small class="text-muted">${f.date}</small>
      </div>
    `).join('');
  }
  document.getElementById('fb-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const items = SPQMSStore.get('feedbacks');
    items.unshift({
      id: 'FB-' + (items.length + 1),
      rating: document.getElementById('fb-rating').value,
      category: document.getElementById('fb-category').value,
      comment: document.getElementById('fb-comment').value.trim(),
      date: new Date().toISOString().slice(0, 10)
    });
    SPQMSStore.set('feedbacks', items);
    SPQMSStore.toast('Thank you! Feedback saved in demo storage.', 'success');
    e.target.reset();
    render();
  });
  render();
});
