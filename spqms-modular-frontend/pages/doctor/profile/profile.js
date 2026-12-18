document.addEventListener('DOMContentLoaded', () => {
  const doctors = SPQMSStore.get('doctors');
  const me = doctors[0];
  document.getElementById('doc-name').value = me.name;
  document.getElementById('doc-specialty').value = me.specialty;
  document.getElementById('doc-room').value = me.room;
  document.getElementById('doc-status').value = me.status;

  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    me.name = document.getElementById('doc-name').value.trim();
    me.specialty = document.getElementById('doc-specialty').value.trim();
    me.room = document.getElementById('doc-room').value.trim();
    me.status = document.getElementById('doc-status').value;
    SPQMSStore.set('doctors', doctors);
    SPQMSStore.toast('Doctor profile updated in localStorage.', 'success');
  });
});
