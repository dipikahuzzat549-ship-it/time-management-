(function (window) {
  const PREFIX = 'spqms_v1_';

  const DEFAULTS = {
    user: { role: 'patient', name: 'Dipika Huzzat (Demo)', id: 'PAT-1042' },
    doctors: [
      { id: 'DOC-1', name: 'Dr. Ananya Sen', specialty: 'General Medicine', room: 'OPD-101', status: 'Available', fee: 400 },
      { id: 'DOC-2', name: 'Dr. Rajesh Mukherjee', specialty: 'Cardiology', room: 'OPD-204', status: 'In Consultation', fee: 700 },
      { id: 'DOC-3', name: 'Dr. Priya Nair', specialty: 'Pediatrics', room: 'OPD-108', status: 'Available', fee: 500 },
      { id: 'DOC-4', name: 'Dr. Vikram Das', specialty: 'Orthopedics', room: 'OPD-302', status: 'Break', fee: 600 }
    ],
    queue: [
      { token: 'T-101', patient: 'Aarav Roy', doctorId: 'DOC-1', dept: 'General Medicine', slot: '10:00 AM', status: 'Completed', fee: 400, paid: true },
      { token: 'T-102', patient: 'Meera Ghosh', doctorId: 'DOC-1', dept: 'General Medicine', slot: '10:20 AM', status: 'Serving', fee: 400, paid: true },
      { token: 'T-103', patient: 'Dipika Huzzat (Demo)', doctorId: 'DOC-1', dept: 'General Medicine', slot: '10:40 AM', status: 'Waiting', fee: 400, paid: false },
      { token: 'T-104', patient: 'Rohan Das', doctorId: 'DOC-2', dept: 'Cardiology', slot: '11:00 AM', status: 'Waiting', fee: 700, paid: true }
    ],
    prescriptions: [
      { id: 'RX-2001', patient: 'Dipika Huzzat (Demo)', doctor: 'Dr. Ananya Sen', date: '2026-12-10', diagnosis: 'Seasonal Viral Fever', medicines: 'Paracetamol 500mg (1-0-1), Vitamin C 500mg (0-1-0)', notes: 'Hydrate well and rest for 3 days.' },
      { id: 'RX-2002', patient: 'Aarav Roy', doctor: 'Dr. Ananya Sen', date: '2026-12-18', diagnosis: 'Mild Gastritis', medicines: 'Pantoprazole 40mg (1-0-0 before meal)', notes: 'Avoid spicy food for 5 days.' }
    ],
    beds: [
      { id: 'B-101', ward: 'General Ward A', status: 'Occupied', patient: 'S. Banerjee' },
      { id: 'B-102', ward: 'General Ward A', status: 'Available', patient: '' },
      { id: 'B-103', ward: 'General Ward A', status: 'Available', patient: '' },
      { id: 'ICU-01', ward: 'ICU', status: 'Occupied', patient: 'R. Kapoor' },
      { id: 'ICU-02', ward: 'ICU', status: 'Maintenance', patient: '' },
      { id: 'ICU-03', ward: 'ICU', status: 'Available', patient: '' }
    ],
    feedbacks: [
      { id: 'FB-1', rating: 5, category: 'Queue System', comment: 'Live token tracking saved me an hour of waiting!', date: '2026-12-12' }
    ],
    emergencies: [],
    payments: [
      { id: 'PAY-901', token: 'T-101', amount: 400, method: 'UPI (Demo)', status: 'Paid', date: '2026-12-18' }
    ]
  };

  function safeParse(str, fallback) {
    try { return str ? JSON.parse(str) : fallback; } catch (e) { return fallback; }
  }

  function get(key) {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw === null) return structuredClone(DEFAULTS[key]);
      return safeParse(raw, structuredClone(DEFAULTS[key]));
    } catch (e) {
      return structuredClone(DEFAULTS[key]);
    }
  }

  function set(key, value) {
    try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) {}
    return value;
  }

  function resetAll() {
    Object.keys(DEFAULTS).forEach((k) => set(k, DEFAULTS[k]));
  }

  function toast(message, type = 'info') {
    let container = document.getElementById('spqms-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'spqms-toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const el = document.createElement('div');
    el.className = 'spqms-toast ' + type;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  function initSidebarToggle() {
    const btn = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (btn && sidebar) {
      btn.addEventListener('click', () => sidebar.classList.toggle('open'));
      document.addEventListener('click', (e) => {
        if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && !btn.contains(e.target)) {
          sidebar.classList.remove('open');
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initSidebarToggle);

  window.SPQMSStore = { get, set, resetAll, toast, DEFAULTS };
})(window);
