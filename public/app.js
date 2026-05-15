const API = 'http://localhost:3000/api/incidents';
let incidents = [];
let selectedId = null;

async function load() {
  const r = await fetch(API);
  incidents = await r.json();
  render();
}

function render() {
  const list = document.getElementById('list');
  list.innerHTML = '';
  incidents.forEach(t => {
    const d = document.createElement('div');
    d.className = `task-item ${t.completed ? 'completed' : ''}`;
    d.innerHTML = `<span>${t.description}</span>`;
    d.onclick = () => showDetail(t.id);
    list.appendChild(d);
  });
}

function showDetail(id) {
  const t = incidents.find(x => x.id === id);
  selectedId = id;
  document.getElementById('desc').value = t.description || '';
  document.getElementById('detail').style.display = 'flex';
}

function newIncident() {
  selectedId = null;
  document.getElementById('desc').value = '';
  document.getElementById('detail').style.display = 'flex';
}

async function save() {
  const data = {
    description: document.getElementById('desc').value,
  };
  const method = selectedId ? 'PUT' : 'POST';
  const url = selectedId ? `${API}/${selectedId}` : API;
  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  load();
}

async function remove() {
  if (!selectedId) return;
  await fetch(`${API}/${selectedId}`, { method: 'DELETE' });
  document.getElementById('detail').style.display = 'none';
  load();
}

load();
