document.addEventListener('DOMContentLoaded', () => {
  const guides = [
    { title: 'Before Your OPD Visit', tag: 'Queue Tip', body: 'Arrive 15 minutes before your estimated token time and keep your demo QR code ready.' },
    { title: 'Medication Safety', tag: 'Wellness', body: 'Follow prescribed dosages carefully and never stop antibiotics early without medical advice.' },
    { title: 'Emergency Warning Signs', tag: 'Urgent', body: 'Seek immediate emergency care for chest pain, severe breathlessness, or sudden weakness.' },
    { title: 'Hydration & Recovery', tag: 'General', body: 'Rest and drink plenty of fluids during recovery from seasonal viral illnesses.' }
  ];
  document.getElementById('guides-grid').innerHTML = guides.map(g => `
    <article class="card guide-card">
      <span class="badge badge-primary mb-2">${g.tag}</span>
      <h3>${g.title}</h3>
      <p class="text-muted" style="margin:0;">${g.body}</p>
    </article>
  `).join('');
});
