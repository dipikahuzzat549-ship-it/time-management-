document.addEventListener('DOMContentLoaded', () => {
  function render() {
    const queue = SPQMSStore.get('queue');
    const payments = SPQMSStore.get('payments');
    const pendingEl = document.getElementById('pending-list');
    const pending = queue.filter(q => !q.paid);
    pendingEl.innerHTML = pending.length ? pending.map(q => `
      <div class="pay-item">
        <div><strong>${q.token} — ${q.dept}</strong><div class="text-muted" style="font-size:0.85rem;">${q.patient}</div></div>
        <button class="btn btn-primary btn-sm" data-pay="${q.token}">Pay Rs. ${q.fee}</button>
      </div>
    `).join('') : '<p class="text-muted">All demo tokens are paid.</p>';

    document.querySelectorAll('[data-pay]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tok = btn.getAttribute('data-pay');
        const q = queue.find(x => x.token === tok);
        if (!q) return;
        q.paid = true;
        SPQMSStore.set('queue', queue);
        payments.unshift({ id: 'PAY-' + (900 + payments.length + 1), token: q.token, amount: q.fee, method: 'UPI (Demo)', status: 'Paid', date: new Date().toISOString().slice(0, 10) });
        SPQMSStore.set('payments', payments);
        SPQMSStore.toast(`Demo payment successful for ${q.token}`, 'success');
        render();
      });
    });

    document.getElementById('payment-history').innerHTML = payments.map(p => `
      <tr><td>${p.id}</td><td>${p.token}</td><td>Rs. ${p.amount}</td><td>${p.method}</td><td><span class="badge badge-success">${p.status}</span></td><td>${p.date}</td></tr>
    `).join('');
  }
  render();
});
