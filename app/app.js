// Site behaviour: boot, header search, the purchasing-power calculator and
// the sortable province table. All data comes from data.js; nothing here
// fetches anything from the network.

import { CPI_FACTOR_2022_TO_2024, PROVINCES } from './data.js';
import { renderPage } from './router.js';

const state = { year: 2024 };

function setActiveNav() {
  const hash = window.location.hash || '#/';
  document.querySelectorAll('.site-nav a').forEach((a) => {
    const target = a.getAttribute('href');
    a.classList.toggle('active', target === hash || (target === '#/' && (hash === '#/' || hash === '')));
  });
}

function wireCalculator() {
  const form = document.getElementById('calc-form');
  if (!form) return;
  const result = document.getElementById('calc-result');
  const run = () => {
    const amount = Number(document.getElementById('amount').value);
    if (!Number.isFinite(amount) || amount < 0) {
      result.textContent = 'Masukkan jumlah rupiah yang valid (0 atau lebih).';
      return;
    }
    const converted = Math.round(amount * CPI_FACTOR_2022_TO_2024);
    const fmt = (n) => `Rp${n.toLocaleString('id-ID')}`;
    result.textContent = `${fmt(amount)} pada 2022 setara dengan ${fmt(converted)} pada 2024.`;
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    run();
  });
  run();
}

function wireSearch() {
  const form = document.getElementById('search-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = document.getElementById('q').value.trim();
    window.location.hash = `#/cari${q ? `?q=${encodeURIComponent(q)}` : ''}`;
  });
}

function wireProvinceTable() {
  const table = document.getElementById('province-table');
  if (!table) return;
  const body = table.querySelector('tbody');
  let sorted = [...PROVINCES].sort((a, b) => b.pop - a.pop);
  let direction = -1;
  let key = 'pop';
  const paint = () => {
    body.innerHTML = sorted
      .map((p) => `<tr><td>${p.name}</td><td class="num">${String(p.pop).replace('.', ',')}</td><td class="num">${((p.pop / 281.6) * 100).toFixed(1).replace('.', ',')}%</td></tr>`)
      .join('');
  };
  table.querySelectorAll('th button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextKey = btn.dataset.sort;
      if (nextKey === key) {
        direction = -direction;
      } else {
        key = nextKey;
        direction = nextKey === 'pop' ? -1 : 1;
      }
      sorted = [...PROVINCES].sort((a, b) => {
        if (key === 'pop') return direction * (a.pop - b.pop);
        return direction * a.name.localeCompare(b.name, 'id');
      });
      paint();
    });
  });
}

function boot() {
  renderPage(state);
  wireCalculator();
  wireSearch();
  wireProvinceTable();
  setActiveNav();
  window.addEventListener('hashchange', () => {
    renderPage(state);
    wireCalculator();
    wireSearch();
    wireProvinceTable();
    setActiveNav();
  });
}

document.addEventListener('DOMContentLoaded', boot);
