// The pages of AngkaNusa, as HTML strings. The router in main.js drops one
// of these into #app and then draws its charts.

import { INDICATORS, PROVINCES, RELEASES, YEARS } from './data.js';
import { fmt } from './charts.js';

function card(ind) {
  return (
    '<a class="card" href="#/indikator/' +
    ind.id +
    '">' +
    '<span class="card-label">' +
    ind.title +
    '</span>' +
    '<span class="card-value">' +
    fmt(ind.value, ind.decimals) +
    ' <small>' +
    ind.unit +
    '</small></span>' +
    '<span class="card-change">' +
    ind.change +
    ' ' +
    ind.changeNote +
    '</span>' +
    '<span class="card-link">Lihat tren 2020-2024 &rarr;</span>' +
    '</a>'
  );
}

export function homeView() {
  const penduduk = INDICATORS.find((i) => i.id === 'penduduk');
  const top5 = PROVINCES.slice(0, 5).map((p) => ({
    label: p.name,
    value: p.pop,
  }));
  const releases = RELEASES.map(
    (r) =>
      '<li><time>' +
      r.date +
      '</time><strong>' +
      r.title +
      '</strong><span>' +
      r.text +
      '</span></li>',
  ).join('');
  return (
    '<section class="hero">' +
    '<p class="kicker">Statistik Indonesia &middot; Data 2024</p>' +
    '<h1>Angka resmi Indonesia,<br>dijelaskan dengan tenang.</h1>' +
    '<p class="lede">Tujuh indikator utama dari Badan Pusat Statistik (BPS), ' +
    'dengan tren lima tahun, sumber, dan konteksnya &mdash; tanpa jargon ' +
    'dan tanpa angka yang disembunyikan.</p>' +
    '</section>' +
    '<section><h2>Angka utama 2024</h2>' +
    '<div class="grid">' +
    INDICATORS.map(card).join('') +
    '</div></section>' +
    '<section><h2>Penduduk terus tumbuh</h2>' +
    '<p class="section-note">Jumlah penduduk Indonesia, 2020-2024, ' +
    'dalam juta jiwa. Sumber: BPS.</p>' +
    '<canvas id="chart-population" aria-label="Grafik jumlah penduduk 2020 sampai 2024"></canvas>' +
    '<p class="caption">Dari ' +
    fmt(penduduk.series[0], 1) +
    ' juta pada 2020 menjadi ' +
    fmt(penduduk.series[4], 1) +
    ' juta pada 2024.</p></section>' +
    '<section><h2>Lima provinsi terpadat</h2>' +
    '<p class="section-note">Jumlah penduduk 2024, dalam juta jiwa. ' +
    'Jawa Barat sendiri menampung 17,9 persen penduduk Indonesia.</p>' +
    '<canvas id="chart-provinces" aria-label="Grafik lima provinsi terpadat"></canvas>' +
    '<p><a class="button" href="#/provinsi">Lihat 10 provinsi terpadat &rarr;</a></p></section>' +
    '<section><h2>Rilis terbaru</h2><ul class="releases">' +
    releases +
    '</ul></section>' +
    '<section class="about-teaser"><h2>Tentang AngkaNusa</h2>' +
    '<p>AngkaNusa adalah situs penjelasan independen: ia merangkum angka-angka ' +
    'resmi BPS agar mudah dibaca, bukan situs resmi BPS. ' +
    '<a href="#/tentang">Cara kami bekerja &rarr;</a></p></section>'
  );
}

function rangeLine(ind) {
  const lo = Math.min(...ind.series);
  const hi = Math.max(...ind.series);
  const loYear = YEARS[ind.series.indexOf(lo)];
  const hiYear = YEARS[ind.series.indexOf(hi)];
  return (
    'Terendah ' +
    fmt(lo, ind.decimals) +
    ' ' +
    ind.unit +
    ' pada ' +
    loYear +
    ', tertinggi ' +
    fmt(hi, ind.decimals) +
    ' ' +
    ind.unit +
    ' pada ' +
    hiYear +
    '.'
  );
}

export function indicatorView(ind) {
  const rows = YEARS.map(
    (y, i) =>
      '<tr><td>' +
      y +
      '</td><td>' +
      fmt(ind.series[i], ind.decimals) +
      ' ' +
      ind.unit +
      '</td></tr>',
  ).join('');
  return (
    '<section><p class="breadcrumb"><a href="#/">&larr; Semua indikator</a></p>' +
    '<p class="kicker">Indikator &middot; ' +
    ind.release +
    '</p>' +
    '<h1>' +
    ind.title +
    '</h1>' +
    '<p class="big-value">' +
    fmt(ind.value, ind.decimals) +
    ' <small>' +
    ind.unit +
    '</small></p>' +
    '<p class="lede">' +
    ind.change +
    ' ' +
    ind.changeNote +
    '. ' +
    rangeLine(ind) +
    '</p>' +
    '<canvas id="chart-indicator" aria-label="Grafik tren 2020 sampai 2024"></canvas>' +
    '<h2>Angka 2020-2024</h2>' +
    '<table><thead><tr><th>Tahun</th><th>Nilai</th></tr></thead><tbody>' +
    rows +
    '</tbody></table>' +
    (ind.extra ? '<p class="note">' + ind.extra + '</p>' : '') +
    '<h2>Apa artinya</h2><p>' +
    ind.meaning +
    '</p>' +
    '<p class="source">Sumber: ' +
    ind.source +
    '. ' +
    ind.release +
    '.</p></section>'
  );
}

export function provincesView() {
  const rows = PROVINCES.map(
    (p, i) =>
      '<tr><td>' +
      (i + 1) +
      '</td><td>' +
      p.name +
      '</td><td>' +
      fmt(p.pop, 2) +
      '</td><td>' +
      fmt(p.share, 1) +
      ' %</td></tr>',
  ).join('');
  return (
    '<section><p class="breadcrumb"><a href="#/">&larr; Beranda</a></p>' +
    '<p class="kicker">Demografi &middot; 2024</p>' +
    '<h1>Sepuluh provinsi terpadat</h1>' +
    '<p class="lede">Dari 281,6 juta penduduk Indonesia pada 2024, ' +
    '55,93 persen tinggal di Pulau Jawa. Tiga provinsi teratas saja ' +
    'menampung hampir separuh penduduk negeri.</p>' +
    '<canvas id="chart-all-provinces" aria-label="Grafik sepuluh provinsi terpadat"></canvas>' +
    '<table><thead><tr><th>#</th><th>Provinsi</th><th>Penduduk (juta)</th><th>Pangsa</th></tr></thead>' +
    '<tbody>' +
    rows +
    '</tbody></table>' +
    '<p class="source">Sumber: BPS, Jumlah penduduk menurut provinsi, 2024. ' +
    'Pangsa dihitung terhadap total nasional 281,6 juta jiwa.</p></section>'
  );
}

export function aboutView() {
  return (
    '<section><p class="breadcrumb"><a href="#/">&larr; Beranda</a></p>' +
    '<p class="kicker">Tentang</p>' +
    '<h1>Cara AngkaNusa bekerja</h1>' +
    '<p class="lede">AngkaNusa merangkum angka-angka resmi Badan Pusat ' +
    'Statistik (BPS) menjadi halaman yang mudah dibaca.</p>' +
    '<h2>Apa yang kami tampilkan</h2>' +
    '<p>Setiap indikator menunjukkan angka terbaru, tren lima tahun ' +
    '2020-2024, dan sumbernya. Angka yang ditampilkan adalah angka ' +
    'yang BPS rilis; kami tidak mengubah, membulatkan ulang, atau ' +
    'menambahkan proyeksi sendiri.</p>' +
    '<h2>Apa yang bukan kami</h2>' +
    '<p>AngkaNusa bukan situs resmi BPS dan tidak berafiliasi dengan BPS. ' +
    'Untuk data mentah, tabel lengkap, dan publikasi asli, silakan merujuk ' +
    'langsung ke rilis resmi BPS yang kami cantumkan sebagai sumber di ' +
    'setiap halaman.</p>' +
    '<h2>Metode</h2>' +
    '<p>Semua angka diambil dari rilis BPS: Berita Resmi Statistik, ' +
    'publikasi Sakernas, Profil Kemiskinan, dan Indeks Pembangunan Manusia. ' +
    'Tahun dan nama rilis dicantumkan di setiap halaman indikator.</p></section>'
  );
}

export function missingView() {
  return (
    '<section><h1>Halaman tidak ditemukan</h1>' +
    '<p class="lede">Alamat ini tidak ada di AngkaNusa.</p>' +
    '<p><a class="button" href="#/">Kembali ke beranda &rarr;</a></p></section>'
  );
}
