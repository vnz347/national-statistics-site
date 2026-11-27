// Hash routing and page rendering. Each route is a real page of the site:
// the dashboard, one page per statistics topic, a search page and a
// purchasing-power calculator. Pages are rendered from data.js, so the
// numbers on screen always match the tables and the charts.

import { YEARS, CATEGORIES, INDICATORS, PROVINCES, SECTORS, GDP_GROWTH, POVERTY, CPI_FACTOR_2022_TO_2024, formatValue, changeText } from './data.js';
import { barChart, lineChart, donutChart, donutLegend } from './charts.js';

function kpiCard(indicator, year) {
  const change = changeText(indicator, year);
  return `<article class="kpi">
    <h3>${indicator.name}</h3>
    <p class="kpi-value">${formatValue(indicator.values[year], indicator.unit)}</p>
    <p class="kpi-meta">${change ? `${change} · ` : ''}${indicator.source}, ${year}</p>
    <p class="kpi-note">${indicator.note}</p>
  </article>`;
}

function indicatorRow(indicator, year) {
  return `<tr>
    <td>${indicator.name}</td>
    <td class="num">${formatValue(indicator.values[year], indicator.unit)}</td>
    <td>${indicator.source}, ${year}</td>
    <td>${indicator.note}</td>
  </tr>`;
}

function yearButtons(year) {
  return `<div class="year-picker" role="group" aria-label="Pilih tahun">
    ${YEARS.map((y) => `<button type="button" data-year="${y}" class="${y === year ? 'active' : ''}" aria-pressed="${y === year}">${y}</button>`).join('')}
  </div>`;
}

function dashboard(year) {
  const headline = INDICATORS.filter((i) => ['penduduk', 'pdb-tumbuh', 'tpt', 'kemiskinan', 'ipm', 'inflasi'].includes(i.id));
  const topProvinces = PROVINCES.map((p) => ({ label: p.name, value: p.pop, text: `${String(p.pop).replace('.', ',')} jt` }));
  return `
  <section class="hero">
    <p class="eyebrow">Statistik Indonesia · Data resmi, sumber tercantum</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Penduduk, ekonomi, tenaga kerja, kesehatan, dan pendidikan — dari Badan Pusat Statistik dan sumber resmi lainnya, dengan tahun dan sumber di setiap angka.</p>
    ${yearButtons(year)}
  </section>
  <section class="kpis" aria-label="Angka utama">
    ${headline.map((i) => kpiCard(i, year)).join('')}
  </section>
  <section class="grid-2">
    <article class="card">
      <h2>Pertumbuhan ekonomi, 2019–${year}</h2>
      <p class="card-note">PDB harga konstan, % per tahun. Kontraksi 2020 adalah pandemi COVID-19.</p>
      ${lineChart(GDP_GROWTH, { format: (v) => `${String(v).replace('.', ',')}%` })}
      <p class="source-line">Sumber: BPS.</p>
    </article>
    <article class="card">
      <h2>Provinsi terpadat, ${year}</h2>
      <p class="card-note">Sepuluh provinsi dengan penduduk terbanyak, juta jiwa. Tiga provinsi di Jawa menampung lebih dari separuh penduduk Indonesia.</p>
      ${barChart(topProvinces)}
      <p class="source-line">Sumber: BPS, estimasi pertengahan tahun ${year}.</p>
      <p><a href="#/daerah">Lihat semua provinsi →</a></p>
    </article>
  </section>
  <section class="card">
    <h2>Jelajahi menurut topik</h2>
    <ul class="topic-list">
      ${CATEGORIES.map((c) => `<li><a href="#/${c.id}"><strong>${c.name}</strong><span>${c.blurb}</span></a></li>`).join('')}
    </ul>
  </section>`;
}

function categoryPage(category, year) {
  const items = INDICATORS.filter((i) => i.category === category.id);
  let extra = '';
  if (category.id === 'ekonomi') {
    extra = `<article class="card">
      <h2>Pertumbuhan ekonomi, 2019–${year}</h2>
      ${lineChart(GDP_GROWTH, { format: (v) => `${String(v).replace('.', ',')}%` })}
      <p class="source-line">Sumber: BPS. Pertumbuhan PDB harga konstan.</p>
    </article>
    <article class="card">
      <h2>Kemiskinan menurun, 2019–${year}</h2>
      ${lineChart(POVERTY, { format: (v) => `${String(v).replace('.', ',')}%` })}
      <p class="source-line">Sumber: BPS, September tiap tahun.</p>
    </article>`;
  }
  if (category.id === 'tenaga-kerja') {
    extra = `<article class="card">
      <h2>Di mana orang Indonesia bekerja</h2>
      <div class="donut-wrap">
        ${donutChart(SECTORS.map((s) => ({ name: s.name, value: s.share })))}
        <ul class="legend">${donutLegend(SECTORS.map((s) => ({ name: s.name, value: s.share })))}</ul>
      </div>
      <p class="source-line">Sumber: BPS, Survei Angkatan Kerja Nasional, Agustus ${year}.</p>
    </article>`;
  }
  if (category.id === 'daerah') {
    const rows = [...PROVINCES].sort((a, b) => b.pop - a.pop);
    extra = `<article class="card">
      <h2>Penduduk menurut provinsi, ${year}</h2>
      <p class="card-note">Klik judul kolom untuk mengurutkan.</p>
      <table class="sortable" id="province-table">
        <thead><tr><th><button type="button" data-sort="name">Provinsi</button></th><th><button type="button" data-sort="pop">Penduduk (juta)</button></th><th>Bagian dari Indonesia</th></tr></thead>
        <tbody>
          ${rows.map((p) => `<tr><td>${p.name}</td><td class="num">${String(p.pop).replace('.', ',')}</td><td class="num">${((p.pop / 281.6) * 100).toFixed(1).replace('.', ',')}%</td></tr>`).join('')}
        </tbody>
      </table>
      <p class="source-line">Sumber: BPS, estimasi pertengahan tahun ${year}. Sepuluh provinsi teratas ditampilkan; seluruh 38 provinsi menyusul dalam pembaruan berikutnya.</p>
    </article>`;
  }
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/">Beranda</a> · ${category.name}</p>
    <h1>${category.name}</h1>
    <p class="lede">${category.blurb}</p>
    ${yearButtons(year)}
  </section>
  <section class="card">
    <h2>Angka kunci ${year}</h2>
    <table>
      <thead><tr><th>Indikator</th><th>Nilai</th><th>Sumber</th><th>Catatan</th></tr></thead>
      <tbody>${items.map((i) => indicatorRow(i, year)).join('')}</tbody>
    </table>
  </section>
  ${extra}`;
}

function searchPage(query, year) {
  const q = (query || '').trim().toLowerCase();
  const hits = q
    ? INDICATORS.filter((i) => `${i.name} ${i.source} ${i.note} ${i.category}`.toLowerCase().includes(q))
    : INDICATORS;
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/">Beranda</a> · Cari</p>
    <h1>Cari indikator</h1>
    <p class="lede">Cari di antara ${INDICATORS.length} indikator — nama, sumber, atau catatan.</p>
    <form class="search-form" id="search-form" role="search">
      <label for="q">Kata kunci</label>
      <input type="search" id="q" name="q" value="${q.replace(/"/g, '&quot;')}" placeholder="mis. penduduk, inflasi, BPS…" autocomplete="off">
      <button type="submit">Cari</button>
    </form>
  </section>
  <section class="card">
    <h2>${q ? `${hits.length} hasil untuk “${q}”` : `Semua ${hits.length} indikator`}</h2>
    ${hits.length === 0
      ? '<p>Tidak ada indikator yang cocok. Coba kata lain, misalnya “penduduk” atau “BPS”.</p>'
      : `<table>
        <thead><tr><th>Indikator</th><th>Nilai ${year}</th><th>Sumber</th><th>Catatan</th></tr></thead>
        <tbody>${hits.map((i) => indicatorRow(i, year)).join('')}</tbody>
      </table>`}
  </section>`;
}

function calculatorPage() {
  return `
  <section class="page-head">
    <p class="eyebrow"><a href="#/">Beranda</a> · Kalkulator</p>
    <h1>Kalkulator daya beli</h1>
    <p class="lede">Berapa nilai uang tahun 2022 dalam rupiah tahun 2024? Kalkulator ini memakai inflasi resmi BPS: 2,61% pada 2023 dan 1,57% pada 2024.</p>
  </section>
  <section class="card">
    <form id="calc-form">
      <label for="amount">Jumlah uang tahun 2022 (rupiah)</label>
      <input type="number" id="amount" name="amount" min="0" step="1000" value="100000" inputmode="numeric">
      <button type="submit">Hitung nilai 2024</button>
    </form>
    <p class="calc-result" id="calc-result" aria-live="polite"></p>
    <p class="source-line">Rumus: jumlah × 1,0261 × 1,0157 = jumlah × ${CPI_FACTOR_2022_TO_2024.toFixed(4).replace('.', ',')}. Sumber inflasi: BPS, IHK Desember y-on-y.</p>
  </section>
  <section class="card">
    <h2>Membaca hasilnya</h2>
    <p>Kalau Rp100.000 pada 2022 setara dengan sekitar Rp104.200 pada 2024, artinya harga-harga naik sekitar 4,2% dalam dua tahun itu — dan Rp100.000 pada 2024 membeli lebih sedikit daripada Rp100.000 pada 2022.</p>
  </section>`;
}

export function renderPage(state) {
  const view = document.getElementById('view');
  const hash = window.location.hash || '#/';
  const [path, queryString] = hash.slice(2).split('?');
  const params = new URLSearchParams(queryString || '');
  const year = state.year;
  if (path === '' || path === '/') {
    view.innerHTML = dashboard(year);
  } else if (path === 'cari') {
    view.innerHTML = searchPage(params.get('q') || '', year);
  } else if (path === 'kalkulator') {
    view.innerHTML = calculatorPage();
  } else {
    const category = CATEGORIES.find((c) => c.id === path);
    view.innerHTML = category ? categoryPage(category, year) : dashboard(year);
  }
  document.querySelectorAll('.year-picker button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.year = Number(btn.dataset.year);
      renderPage(state);
      window.dispatchEvent(new CustomEvent('year-changed'));
    });
  });
  window.scrollTo(0, 0);
}

export { CATEGORIES };
