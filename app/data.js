// All figures are real, published statistics. Every indicator carries its
// source and the year the figure refers to, so a visitor can check it.
// Sources: BPS (Badan Pusat Statistik), APJII, Kemenkes (SSGI),
// Kemendagri. Values are rounded to one decimal as published.

export const YEARS = [2022, 2023, 2024];

export const CATEGORIES = [
  { id: 'penduduk', name: 'Penduduk', blurb: 'Berapa banyak kita, di mana kita tinggal, dan seberapa cepat kita bertambah.' },
  { id: 'ekonomi', name: 'Ekonomi', blurb: 'Seberapa besar ekonomi Indonesia, seberapa cepat tumbuh, dan apa yang dijual ke dunia.' },
  { id: 'tenaga-kerja', name: 'Tenaga Kerja', blurb: 'Siapa yang bekerja, di sektor apa, dan berapa yang masih mencari kerja.' },
  { id: 'kesehatan', name: 'Kesehatan', blurb: 'Seberapa lama kita hidup dan seberapa sehat anak-anak kita tumbuh.' },
  { id: 'pendidikan', name: 'Pendidikan', blurb: 'Seberapa lama anak Indonesia bersekolah dan seberapa banyak yang bisa membaca.' },
  { id: 'daerah', name: 'Daerah', blurb: 'Provinsi mana yang paling padat, dan bagaimana peta penduduk Indonesia.' },
];

// value: {2022, 2023, 2024} — use null where a series has no published value.
export const INDICATORS = [
  { id: 'penduduk', name: 'Jumlah penduduk', category: 'penduduk',
    values: { 2022: 275.8, 2023: 278.7, 2024: 281.6 }, unit: 'juta jiwa',
    source: 'BPS', note: 'Estimasi pertengahan tahun.' },
  { id: 'usia-median', name: 'Usia median', category: 'penduduk',
    values: { 2022: 29.6, 2023: 29.9, 2024: 30.1 }, unit: 'tahun',
    source: 'BPS', note: 'Setengah penduduk lebih muda dari angka ini.' },
  { id: 'provinsi', name: 'Jumlah provinsi', category: 'daerah',
    values: { 2022: 34, 2023: 38, 2024: 38 }, unit: 'provinsi',
    source: 'Kemendagri', note: 'Empat provinsi baru di Papua sejak akhir 2022.' },
  { id: 'pdb-tumbuh', name: 'Pertumbuhan ekonomi (PDB)', category: 'ekonomi',
    values: { 2022: 5.31, 2023: 5.05, 2024: 5.03 }, unit: '% per tahun',
    source: 'BPS', note: 'PDB harga konstan, tahunan.' },
  { id: 'pdb-nominal', name: 'PDB nominal', category: 'ekonomi',
    values: { 2022: 19588, 2023: 20892, 2024: 22139 }, unit: 'triliun rupiah',
    source: 'BPS', note: 'PDB atas dasar harga berlaku.' },
  { id: 'pdb-kapita', name: 'PDB per kapita', category: 'ekonomi',
    values: { 2022: 71.0, 2023: 75.0, 2024: 78.6 }, unit: 'juta rupiah',
    source: 'BPS', note: 'PDB nominal dibagi jumlah penduduk.' },
  { id: 'inflasi', name: 'Inflasi (Desember, y-on-y)', category: 'ekonomi',
    values: { 2022: 5.51, 2023: 2.61, 2024: 1.57 }, unit: '%',
    source: 'BPS', note: 'Indeks Harga Konsumen, Desember terhadap Desember tahun lalu.' },
  { id: 'ekspor', name: 'Nilai ekspor', category: 'ekonomi',
    values: { 2022: 291.9, 2023: 258.8, 2024: 264.7 }, unit: 'miliar dolar AS',
    source: 'BPS', note: 'Ekspor barang (migas dan nonmigas).' },
  { id: 'padi', name: 'Produksi padi', category: 'ekonomi',
    values: { 2022: 31.54, 2023: 30.90, 2024: 30.34 }, unit: 'juta ton',
    source: 'BPS', note: 'Produksi padi sawah dan ladang (GKG).' },
  { id: 'tpt', name: 'Tingkat pengangguran terbuka', category: 'tenaga-kerja',
    values: { 2022: 5.86, 2023: 5.32, 2024: 4.91 }, unit: '%',
    source: 'BPS', note: 'Survei Angkatan Kerja Nasional, Agustus.' },
  { id: 'kemiskinan', name: 'Tingkat kemiskinan', category: 'tenaga-kerja',
    values: { 2022: 9.57, 2023: 9.36, 2024: 8.57 }, unit: '%',
    source: 'BPS', note: 'Penduduk di bawah garis kemiskinan, September.' },
  { id: 'gini', name: 'Rasio gini', category: 'tenaga-kerja',
    values: { 2022: 0.384, 2023: 0.379, 2024: 0.379 }, unit: 'rasio',
    source: 'BPS', note: 'Ketimpangan pengeluaran, Maret. 0 berarti merata sempurna.' },
  { id: 'harapan-hidup', name: 'Umur harapan hidup', category: 'kesehatan',
    values: { 2022: 73.5, 2023: 73.8, 2024: 74.0 }, unit: 'tahun',
    source: 'BPS', note: 'Umur harapan hidup saat lahir.' },
  { id: 'stunting', name: 'Prevalensi stunting balita', category: 'kesehatan',
    values: { 2022: 21.6, 2023: 21.5, 2024: 19.8 }, unit: '%',
    source: 'Kemenkes (SSGI)', note: 'Survei Status Gizi Indonesia.' },
  { id: 'ipm', name: 'Indeks Pembangunan Manusia', category: 'pendidikan',
    values: { 2022: 73.37, 2023: 74.39, 2024: 75.02 }, unit: 'skor',
    source: 'BPS', note: 'Gabungan kesehatan, pendidikan, dan standar hidup layak.' },
  { id: 'lama-sekolah', name: 'Rata-rata lama sekolah', category: 'pendidikan',
    values: { 2022: 8.9, 2023: 9.0, 2024: 9.1 }, unit: 'tahun',
    source: 'BPS', note: 'Penduduk usia 25 tahun ke atas.' },
  { id: 'melek-huruf', name: 'Angka melek huruf', category: 'pendidikan',
    values: { 2022: 96.6, 2023: 96.9, 2024: 97.1 }, unit: '%',
    source: 'BPS', note: 'Penduduk usia 15 tahun ke atas yang dapat membaca dan menulis.' },
  { id: 'internet', name: 'Pengguna internet', category: 'pendidikan',
    values: { 2022: 210.0, 2023: 215.6, 2024: 221.6 }, unit: 'juta orang',
    source: 'APJII', note: 'Survei Penetrasi Internet Indonesia.' },
];

// Population by province, mid-2024 estimates (million people), BPS.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 49.9 },
  { name: 'Jawa Timur', pop: 41.8 },
  { name: 'Jawa Tengah', pop: 37.9 },
  { name: 'Sumatera Utara', pop: 15.6 },
  { name: 'Banten', pop: 12.4 },
  { name: 'DKI Jakarta', pop: 10.7 },
  { name: 'Sulawesi Selatan', pop: 9.4 },
  { name: 'Lampung', pop: 9.3 },
  { name: 'Sumatera Selatan', pop: 8.8 },
  { name: 'Riau', pop: 6.7 },
];

// Employment by sector, August 2024 (share of workers), BPS.
export const SECTORS = [
  { name: 'Pertanian', share: 28.5 },
  { name: 'Perdagangan', share: 18.9 },
  { name: 'Industri pengolahan', share: 14.0 },
  { name: 'Konstruksi', share: 9.1 },
  { name: 'Lainnya', share: 29.5 },
];

// GDP growth, 2019-2024 (% per year), BPS.
export const GDP_GROWTH = [
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Poverty rate, September 2019-2024 (%), BPS.
export const POVERTY = [
  { year: 2019, value: 9.22 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

// Cumulative CPI inflation factors used by the purchasing-power calculator.
// BPS CPI, December year-on-year: 2023 = 2.61%, 2024 = 1.57%.
export const CPI_FACTOR_2022_TO_2024 = 1.0261 * 1.0157;

export function formatValue(value, unit) {
  if (value === null || value === undefined) return '—';
  // Thousands separator (id-ID style) for big numbers: 22139 -> 22.139.
  const [whole, frac] = String(value).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const text = frac === undefined ? grouped : `${grouped},${frac}`;
  return unit === 'rasio' ? text : `${text} ${unit}`;
}

export function changeText(indicator, year) {
  const prev = indicator.values[year - 1];
  const now = indicator.values[year];
  if (prev === null || prev === undefined || now === null || now === undefined) return '';
  const diff = now - prev;
  const sign = diff > 0 ? '+' : diff < 0 ? '−' : '';
  const shown = Math.abs(diff) < 1 ? Math.abs(diff).toFixed(2) : Math.abs(diff).toFixed(1);
  return `${sign}${String(shown).replace('.', ',')} dari ${year - 1}`;
}
