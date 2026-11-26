// NusaData router and wiring. Hash routes keep every section reachable by a link and by its own URL,
// with no network request: #/ (overview), #/people, #/economy, #/regions.

import { overviewView, peopleView, economyView, regionsView, provinceRows } from './views.js';
import { barChart, lineChart, donut } from './charts.js';
import { populationTrend, gdpTrend, ageGroups, sectors, provinces, islands } from './data.js';

const app = document.getElementById('app');

function setActive(route) {
  document.querySelectorAll('nav a').forEach((a) => {
    if (a.getAttribute('href') === '#/' + route || (route === '' && a.getAttribute('href') === '#/')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function renderOverview() {
  app.innerHTML = overviewView();
  const c = document.getElementById('islandChart');
  if (c) barChart(c, islands.map((i) => ({ label: i.name, value: i.pop })), { unit: ' m' });
}

function renderPeople() {
  app.innerHTML = peopleView();
  const age = document.getElementById('ageChart');
  if (age) barChart(age, ageGroups.map((g) => ({ label: g.label, value: g.pct })), { unit: '%', color: '#3d6fb4' });
  const slider = document.getElementById('popYear');
  const readout = document.getElementById('popReadout');
  const chart = document.getElementById('popChart');
  let timer = null;
  const draw = () => {
    const idx = Number(slider.value);
    const upto = populationTrend.values.slice(0, idx + 1);
    const yrs = populationTrend.years.slice(0, idx + 1);
    if (chart) lineChart(chart, yrs.length > 1 ? yrs : [yrs[0] - 1, yrs[0]], upto.length > 1 ? upto : [upto[0], upto[0]]);
    readout.textContent = populationTrend.years[idx] + ': ' + populationTrend.values[idx].toFixed(1) + ' million people';
  };
  slider.addEventListener('input', draw);
  draw();
  const play = document.getElementById('playPop');
  play.addEventListener('click', () => {
    if (timer) { clearInterval(timer); timer = null; play.textContent = '▶ Play 1971 → 2025'; return; }
    slider.value = '0'; draw();
    play.textContent = '⏸ Pause';
    timer = setInterval(() => {
      const next = Number(slider.value) + 1;
      if (next > 11) { clearInterval(timer); timer = null; play.textContent = '▶ Play 1971 → 2025'; return; }
      slider.value = String(next); draw();
    }, 650);
  });
}

function renderEconomy() {
  app.innerHTML = economyView();
  const gdp = document.getElementById('gdpChart');
  if (gdp) lineChart(gdp, gdpTrend.years, gdpTrend.values, { unit: '%', color: '#e4572e' });
  const stage = document.getElementById('sectorStage');
  const show = (kind) => {
    document.querySelectorAll('.toggle').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === kind)));
    if (kind === 'table') {
      stage.innerHTML = '<div class="table-wrap"><table class="data-table"><thead><tr><th scope="col">Sector</th><th scope="col">Share of GDP</th></tr></thead><tbody>' +
        sectors.map((s) => `<tr><td>${s.label}</td><td class="num">${s.pct.toFixed(2)}%</td></tr>`).join('') + '</tbody></table></div>';
      return;
    }
    stage.innerHTML = '<canvas id="sectorCanvas" role="img" aria-label="Chart of GDP share by sector: manufacturing largest at 18.98 percent"></canvas>';
    const c = document.getElementById('sectorCanvas');
    if (kind === 'donut') donut(c, sectors.map((s) => ({ label: s.label, value: s.pct })));
    else barChart(c, sectors.map((s) => ({ label: s.label, value: s.pct })), { unit: '%' });
  };
  document.querySelectorAll('.toggle').forEach((b) => b.addEventListener('click', () => show(b.dataset.view)));
  show('donut');
}

function renderRegions() {
  app.innerHTML = regionsView();
  const body = document.getElementById('provBody');
  const search = document.getElementById('provSearch');
  const islandSel = document.getElementById('provIsland');
  const count = document.getElementById('provCount');
  let sortKey = 'pop';
  let sortDir = -1;
  const update = () => {
    const q = search.value.trim().toLowerCase();
    const isl = islandSel.value;
    let list = provinces.filter((p) =>
      (isl === 'All islands' || p.island === isl) &&
      (q === '' || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
    list = [...list].sort((a, b) => {
      const av = sortKey === 'density' ? a.pop * 1e6 / a.area : a[sortKey];
      const bv = sortKey === 'density' ? b.pop * 1e6 / b.area : b[sortKey];
      return (typeof av === 'string' ? av.localeCompare(bv) : av - bv) * sortDir;
    });
    body.innerHTML = provinceRows(list) || '<tr><td colspan="6">No province matches that search — try another name.</td></tr>';
    const total = list.reduce((s, p) => s + p.pop, 0);
    count.textContent = list.length + ' of 38 provinces · combined population ' + total.toFixed(1) + ' million';
  };
  search.addEventListener('input', update);
  islandSel.addEventListener('change', update);
  document.querySelectorAll('[data-sort]').forEach((btn) => btn.addEventListener('click', () => {
    const k = btn.dataset.sort;
    if (k === sortKey) sortDir = -sortDir; else { sortKey = k; sortDir = k === 'name' || k === 'capital' || k === 'island' ? 1 : -1; }
    update();
  }));
  update();
}

function render() {
  const route = (location.hash.replace('#/', '') || '').split('?')[0];
  setActive(route);
  if (route === 'people') renderPeople();
  else if (route === 'economy') renderEconomy();
  else if (route === 'regions') renderRegions();
  else renderOverview();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
// Lets the screenshot harness (and curious visitors) know the first render finished.
window.__shotReady = true;
