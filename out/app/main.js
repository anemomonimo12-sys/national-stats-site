// The router: one hash route per page, and the charts each page needs.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { INDICATORS, PROVINCES, YEARS } from './data.js';
import { drawBars, drawLine } from './charts.js';
import {
  aboutView,
  homeView,
  indicatorView,
  missingView,
  provincesView,
} from './views.js';

const app = document.getElementById('app');

function drawHomeCharts() {
  const penduduk = INDICATORS.find((i) => i.id === 'penduduk');
  const pop = document.getElementById('chart-population');
  if (pop) drawLine(pop, YEARS, penduduk.series, 1);
  const prov = document.getElementById('chart-provinces');
  if (prov) {
    drawBars(
      prov,
      PROVINCES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop })),
      50.35,
      2,
      'juta',
    );
  }
}

function drawIndicatorChart(ind) {
  const el = document.getElementById('chart-indicator');
  if (el) drawLine(el, YEARS, ind.series, ind.decimals);
}

function drawProvincesChart() {
  const el = document.getElementById('chart-all-provinces');
  if (el) {
    drawBars(
      el,
      PROVINCES.map((p) => ({ label: p.name, value: p.pop })),
      50.35,
      2,
      'juta',
    );
  }
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const indMatch = hash.match(/^#\/indikator\/([^/?]+)/);
  if (indMatch) {
    const found = INDICATORS.find((i) => i.id === decodeURIComponent(indMatch[1]));
    if (found) {
      document.title = found.title + ' | AngkaNusa';
      app.innerHTML = indicatorView(found);
      drawIndicatorChart(found);
    } else {
      document.title = 'Tidak ditemukan | AngkaNusa';
      app.innerHTML = missingView();
    }
  } else if (hash === '#/provinsi' || hash.startsWith('#/provinsi')) {
    document.title = 'Sepuluh Provinsi Terpadat | AngkaNusa';
    app.innerHTML = provincesView();
    drawProvincesChart();
  } else if (hash === '#/tentang' || hash.startsWith('#/tentang')) {
    document.title = 'Tentang AngkaNusa | AngkaNusa';
    app.innerHTML = aboutView();
  } else {
    document.title = 'AngkaNusa — Statistik Indonesia';
    app.innerHTML = homeView();
    drawHomeCharts();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
