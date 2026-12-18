document.addEventListener('DOMContentLoaded', () => {
  let role = 'patient';
  const btnP = document.getElementById('role-patient');
  const btnD = document.getElementById('role-doctor');
  btnP.addEventListener('click', () => { role = 'patient'; btnP.className = 'btn btn-primary btn-sm'; btnD.className = 'btn btn-secondary btn-sm'; });
  btnD.addEventListener('click', () => { role = 'doctor'; btnD.className = 'btn btn-primary btn-sm'; btnP.className = 'btn btn-secondary btn-sm'; });

  document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('auth-email').value.split('@')[0] || 'Demo User';
    SPQMSStore.set('user', { role, name, id: role === 'doctor' ? 'DOC-1' : 'PAT-1042' });
    SPQMSStore.toast(`Signed in as ${role} (Demo)`, 'success');
    setTimeout(() => {
      window.location.href = role === 'doctor'
        ? '../../doctor/dashboard/dashboard.html'
        : '../../patient/dashboard/dashboard.html';
    }, 500);
  });
});
