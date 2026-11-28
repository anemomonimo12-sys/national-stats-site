// The figures AngkaNusa shows. Every number below comes from a Badan Pusat
// Statistics (BPS) release, with the year and the release named on the page
// that shows it. No figure here is invented: where a series is shown, all
// five years 2020-2024 come from the same BPS series.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const INDICATORS = [
  {
    id: 'penduduk',
    title: 'Jumlah Penduduk',
    short: 'Penduduk',
    unit: 'juta jiwa',
    value: 281.6,
    decimals: 1,
    change: '+0,99%',
    changeNote: 'dari 278,7 juta pada 2023',
    series: [270.2, 272.7, 275.8, 278.7, 281.6],
    source: 'BPS, Proyeksi Penduduk Pertengahan Tahun',
    release: 'Rilis BPS, 2024',
    meaning:
      'Indonesia tetap negara berpenduduk terbesar keempat di dunia. ' +
      'Pertumbuhan penduduk melambat dari 1,25 persen per tahun pada 2010-2020 ' +
      'menjadi sekitar 1 persen per tahun pada 2020-2024, dan lebih dari ' +
      'separuh penduduk tinggal di Pulau Jawa.',
  },
  {
    id: 'ekonomi',
    title: 'Pertumbuhan Ekonomi (PDB)',
    short: 'Ekonomi',
    unit: '% per tahun',
    value: 5.03,
    decimals: 2,
    change: '-0,02 poin',
    changeNote: 'dari 5,05 persen pada 2023',
    series: [-2.07, 3.7, 5.31, 5.05, 5.03],
    source: 'BPS, Berita Resmi Statistik 5 Februari 2025',
    release: 'Rilis BPS, 5 Februari 2025',
    extra:
      'PDB atas dasar harga berlaku 2024: Rp22.139 triliun; ' +
      'PDB per kapita: US$4.942.',
    meaning:
      'Setelah kontraksi 2,07 persen pada 2020, ekonomi tumbuh di atas 5 persen ' +
      'tiga tahun berturut-turut. Konsumsi rumah tangga dan investasi menjadi ' +
      'penopang utama, sementara ekspor barang tetap surplus.',
  },
  {
    id: 'inflasi',
    title: 'Inflasi (year on year)',
    short: 'Inflasi',
    unit: '%',
    value: 1.57,
    decimals: 2,
    change: '-1,04 poin',
    changeNote: 'dari 2,61 persen pada 2023',
    series: [1.68, 1.87, 5.51, 2.61, 1.57],
    source: 'BPS, Berita Resmi Statistik 2 Januari 2025',
    release: 'Rilis BPS, 2 Januari 2025',
    meaning:
      'Inflasi 2024 sebesar 1,57 persen adalah yang terendah dalam lima tahun ' +
      'terakhir dan berada di bawah sasaran Bank Indonesia. Lonjakan 2022 ' +
      'sebesar 5,51 persen terjadi setelah penyesuaian harga BBM bersubsidi.',
  },
  {
    id: 'pengangguran',
    title: 'Tingkat Pengangguran Terbuka',
    short: 'Pengangguran',
    unit: '% angkatan kerja',
    value: 4.91,
    decimals: 2,
    change: '-0,41 poin',
    changeNote: 'dari 5,32 persen pada Agustus 2023',
    series: [7.07, 6.49, 5.86, 5.32, 4.91],
    source: 'BPS, Sakernas Agustus 2024',
    release: 'Rilis BPS, 5 November 2024',
    extra:
      'Angkatan kerja Agustus 2024: 152,11 juta orang; ' +
      'penganggur: 7,47 juta orang.',
    meaning:
      'Tingkat pengangguran terbuka turun setiap tahun sejak puncak pandemi ' +
      '7,07 persen pada Agustus 2020, dan pada Agustus 2024 sudah di bawah ' +
      'level sebelum pandemi (5,23 persen pada 2019).',
  },
  {
    id: 'kemiskinan',
    title: 'Tingkat Kemiskinan',
    short: 'Kemiskinan',
    unit: '% penduduk',
    value: 9.03,
    decimals: 2,
    change: '-0,33 poin',
    changeNote: 'dari 9,36 persen pada Maret 2023',
    series: [10.19, 9.71, 9.57, 9.36, 9.03],
    source: 'BPS, Profil Kemiskinan Maret 2024',
    release: 'Rilis BPS, 2024',
    extra:
      'Pada September 2024 tingkat kemiskinan tercatat 8,57 persen; ' +
      'rasio gini September 2024: 0,379.',
    meaning:
      'Kemiskinan turun dari 10,19 persen pada Maret 2020 menjadi 9,03 persen ' +
      'pada Maret 2024. Sekitar 25,22 juta penduduk masih berada di bawah ' +
      'garis kemiskinan pada Maret 2024.',
  },
  {
    id: 'ipm',
    title: 'Indeks Pembangunan Manusia',
    short: 'IPM',
    unit: 'skala 0-100',
    value: 75.02,
    decimals: 2,
    change: '+0,63 poin',
    changeNote: 'dari 74,39 pada 2023',
    series: [72.81, 73.16, 73.77, 74.39, 75.02],
    source: 'BPS, Indeks Pembangunan Manusia 2024',
    release: 'Rilis BPS, 15 November 2024',
    extra:
      'Umur harapan hidup 2024: 74,15 tahun; harapan lama sekolah: 13,21 tahun; ' +
      'rata-rata lama sekolah: 8,85 tahun.',
    meaning:
      'IPM naik setiap tahun sejak 2020 dan masuk kategori tinggi. Kenaikan ' +
      '2024 didorong ketiga dimensinya sekaligus: kesehatan, pendidikan, ' +
      'dan standar hidup layak.',
  },
  {
    id: 'perdagangan',
    title: 'Ekspor Barang',
    short: 'Ekspor',
    unit: 'miliar dolar AS',
    value: 264.7,
    decimals: 2,
    change: '+2,29%',
    changeNote: 'dari US$258,82 miliar pada 2023',
    series: [163.19, 231.61, 291.9, 258.82, 264.7],
    source: 'BPS, diolah Kementerian Perdagangan',
    release: 'Rilis BPS, 15 Januari 2025',
    extra:
      'Impor 2024: US$233,66 miliar; surplus neraca perdagangan: ' +
      'US$31,04 miliar, tahun kelima berturut-turut.',
    meaning:
      'Ekspor pulih kuat dari 2020 dan bertahan di atas US$250 miliar sejak ' +
      '2022. Surplus perdagangan lima tahun berturut-turut ditopang ' +
      'hilirisasi dan harga komoditas.',
  },
];

// Ten provinces with the largest populations, 2024 (BPS). Shares are of the
// national total of 281,6 juta jiwa.
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35, share: 17.9 },
  { name: 'Jawa Timur', pop: 41.81, share: 14.8 },
  { name: 'Jawa Tengah', pop: 37.89, share: 13.5 },
  { name: 'Sumatera Utara', pop: 15.59, share: 5.5 },
  { name: 'Banten', pop: 12.43, share: 4.4 },
  { name: 'DKI Jakarta', pop: 10.68, share: 3.8 },
  { name: 'Sulawesi Selatan', pop: 9.46, share: 3.4 },
  { name: 'Lampung', pop: 9.42, share: 3.3 },
  { name: 'Sumatera Selatan', pop: 8.84, share: 3.1 },
  { name: 'Riau', pop: 6.73, share: 2.4 },
];

export const RELEASES = [
  {
    date: '15 Januari 2025',
    title: 'Neraca perdagangan 2024 surplus US$31,04 miliar',
    text: 'Ekspor US$264,70 miliar, impor US$233,66 miliar.',
  },
  {
    date: '2 Januari 2025',
    title: 'Inflasi 2024 sebesar 1,57 persen',
    text: 'Inflasi tahun kalender terendah dalam lima tahun terakhir.',
  },
  {
    date: '5 Februari 2025',
    title: 'Ekonomi 2024 tumbuh 5,03 persen',
    text: 'PDB atas dasar harga berlaku mencapai Rp22.139 triliun.',
  },
  {
    date: '15 November 2024',
    title: 'IPM 2024 mencapai 75,02',
    text: 'Naik 0,63 poin dari 74,39 pada 2023, kategori tinggi.',
  },
  {
    date: '5 November 2024',
    title: 'Pengangguran Agustus 2024 sebesar 4,91 persen',
    text: 'Turun 0,41 poin dari Agustus 2023; angkatan kerja 152,11 juta orang.',
  },
];
