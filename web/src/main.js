import './style.css';

const tbody = document.getElementById('catalog-body');
const statusEl = document.getElementById('status');
const searchInput = document.getElementById('search-input');
const resetBtn = document.getElementById('reset-btn');
const versionEl = document.getElementById('app-version');

function formatPrice(value) {
  return `${Number(value).toFixed(2)} ₽`;
}

function renderRows(items) {
  tbody.innerHTML = '';
  for (const item of items) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.id}</td>
      <td>${item.name}</td>
      <td>${item.category || '—'}</td>
      <td>${formatPrice(item.price)}</td>
    `;
    tbody.appendChild(tr);
  }
  statusEl.textContent = `Найдено товаров: ${items.length}`;
}

async function loadProducts(query = '') {
  const url = query.length >= 2 ? `/products/search?q=${encodeURIComponent(query)}` : '/products';
  statusEl.textContent = 'Загрузка...';
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderRows(data);
  } catch (err) {
    statusEl.textContent = `Ошибка загрузки: ${err.message}`;
  }
}

async function loadVersion() {
  try {
    const res = await fetch('/version');
    if (res.ok) {
      const data = await res.json();
      versionEl.textContent = `v${data.version}`;
    }
  } catch {
    // ignore
  }
}

searchInput.addEventListener('input', () => {
  loadProducts(searchInput.value.trim());
});

resetBtn.addEventListener('click', () => {
  searchInput.value = '';
  loadProducts('');
});

loadVersion();
loadProducts('');
