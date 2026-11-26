// Views for NusaData. Every view is a real page reached by a link in the header; every control on a page
// (search box, island filter, sort headers, year slider, chart switcher) is wired in main.js and works.

import { headline, indicators, provinces, islands, facts, meta } from './data.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function overviewView() {
  const cards = headline.map((h) => `
    <article class="kpi">
      <p class="kpi-label">${esc(h.label)}</p>
      <p class="kpi-value">${esc(h.value)}</p>
      <p class="kpi-note">${esc(h.note)}</p>
    </article>`).join('');
  const factItems = facts.map((f) => `<li>${esc(f)}</li>`).join('');
  return `
  <section class="hero">
    <p class="eyebrow">${esc(meta.officialName)}</p>
    <h1>Indonesia in Numbers</h1>
    <p class="lede">The essential statistics of the world's fourth-largest country — its people, economy and
    38 provinces — gathered from official sources into one fast, readable atlas. ${esc(meta.updated)}.</p>
    <p class="hero-meta">Capital: ${esc(meta.capital)} · Currency: Rupiah (Rp) · Time zones: WIB (UTC+7), WITA (UTC+8), WIT (UTC+9)</p>
  </section>
  <section aria-label="Headline figures"><div class="kpi-grid">${cards}</div></section>
  <section class="panel">
    <h2>Where Indonesians live</h2>
    <p>Population by island group, millions and share of the national total (BPS). Java alone holds more people than Russia.</p>
    <canvas id="islandChart" role="img" aria-label="Bar chart of population by island group: Java 156.9 million, Sumatra 60.9, Sulawesi 20.4, Kalimantan 17.1, Lesser Sunda 15.7, Papua 5.6, Maluku 3.3"></canvas>
  </section>
  <section class="panel">
    <h2>Did you know?</h2>
    <ul class="facts">${factItems}</ul>
  </section>
  <section class="panel sources">
    <h2>Sources &amp; honesty note</h2>
    <p>Figures come from BPS (Statistics Indonesia) releases, the World Bank, Bank Indonesia and ministry
    publications, rounded for display. Where a series is an estimate it says so. Nothing here is invented:
    if a number is on this site, it was published by the source named beside it.</p>
  </section>`;
}

export function peopleView() {
  const rows = indicators.map((i) => `<tr><td>${esc(i.name)}</td><td class="num">${esc(i.value)}</td><td>${esc(i.source)}</td></tr>`).join('');
  return `
  <section class="page-head">
    <h1>People &amp; Society</h1>
    <p class="lede">284.4 million people, a median age of about 30, and a demographic bonus that runs into the 2030s:
    roughly 69 of every 100 Indonesians are of working age.</p>
  </section>
  <section class="panel">
    <h2>Population growth since 1971</h2>
    <p>Drag the year slider to read the census story year by year — or press play and watch Indonesia more than double.</p>
    <div class="slider-row">
      <button id="playPop" type="button" class="btn">▶ Play 1971 → 2025</button>
      <input id="popYear" type="range" min="0" max="11" step="1" value="11" aria-label="Population census year">
      <output id="popReadout" for="popYear"></output>
    </div>
    <canvas id="popChart" role="img" aria-label="Line chart of Indonesia's population rising from 119.2 million in 1971 to 284.4 million in 2025"></canvas>
  </section>
  <section class="panel">
    <h2>Age structure (share of population)</h2>
    <canvas id="ageChart" role="img" aria-label="Bar chart of age groups: 25 to 54 years is the largest group at 42.9 percent, then 0 to 14 at 24.6 percent"></canvas>
    <p class="note">A young country that is ageing slowly: the 65+ share has risen from 5.0% (2010) to 7.7% today.</p>
  </section>
  <section class="panel">
    <h2>Key social indicators</h2>
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th scope="col">Indicator</th><th scope="col">Value</th><th scope="col">Source</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
  </section>`;
}

export function economyView() {
  return `
  <section class="page-head">
    <h1>Economy</h1>
    <p class="lede">Southeast Asia's largest economy: US$1.40 trillion of GDP in 2024, growth of 5.03%, and
    inflation back inside Bank Indonesia's 2.5% ± 1% target band at 1.57%.</p>
  </section>
  <section class="panel">
    <h2>Growth: a decade at five percent</h2>
    <p>Real GDP growth by year (BPS). The 2020 dip (−2.07%) is the pandemic; the rebound since has been steady, not spectacular — and that steadiness is the story.</p>
    <canvas id="gdpChart" role="img" aria-label="Line chart of GDP growth: about 5 percent every year from 2015 to 2019, minus 2.07 percent in 2020, then 3.7, 5.31, 5.05 and 5.03 percent"></canvas>
  </section>
  <section class="panel">
    <h2>What the economy is made of</h2>
    <p>Share of GDP by sector, 2024 (BPS). Use the buttons to switch between the chart and the exact table.</p>
    <div class="btn-row" role="group" aria-label="Sector view">
      <button type="button" class="btn toggle" data-view="donut" aria-pressed="true">Donut chart</button>
      <button type="button" class="btn toggle" data-view="bars" aria-pressed="false">Bar chart</button>
      <button type="button" class="btn toggle" data-view="table" aria-pressed="false">Table</button>
    </div>
    <div id="sectorStage"></div>
  </section>
  <section class="panel">
    <h2>The economy in one paragraph</h2>
    <p>Household consumption drives about 54% of GDP. Indonesia runs a trade surplus on coal, palm oil and
    nickel — it holds the world's largest nickel reserves and has banned raw ore exports to force smelters
    onshore. Tourism recovered to 13.9 million foreign arrivals in 2024, still below the 16.1 million peak of 2019.</p>
  </section>`;
}

export function regionsView() {
  const islandOptions = ['All islands', ...new Set(provinces.map((p) => p.island))].map((i) => `<option>${esc(i)}</option>`).join('');
  return `
  <section class="page-head">
    <h1>Regions: the 38 Provinces</h1>
    <p class="lede">Search, filter by island group and sort every column. Population in millions (2024 BPS estimates);
    density is computed live from population and land area.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label>Search <input id="provSearch" type="search" placeholder="Province or capital…" autocomplete="off"></label>
      <label>Island <select id="provIsland">${islandOptions}</select></label>
      <p id="provCount" class="note" aria-live="polite"></p>
    </div>
    <div class="table-wrap"><table class="data-table sortable">
      <thead><tr>
        <th scope="col"><button type="button" data-sort="name">Province ⇅</button></th>
        <th scope="col"><button type="button" data-sort="capital">Capital ⇅</button></th>
        <th scope="col"><button type="button" data-sort="island">Island ⇅</button></th>
        <th scope="col"><button type="button" data-sort="pop">Population (m) ⇅</button></th>
        <th scope="col"><button type="button" data-sort="area">Area (km²) ⇅</button></th>
        <th scope="col"><button type="button" data-sort="density">Density (/km²) ⇅</button></th>
      </tr></thead>
      <tbody id="provBody"></tbody>
    </table></div>
    <p class="note">Jakarta is the densest province at roughly 15,900 people per km²; Highland Papua and Central
    Kalimantan are among the emptiest administered regions in Asia at under 30 per km².</p>
  </section>`;
}

export function provinceRows(list) {
  return list.map((p) => {
    const density = Math.round((p.pop * 1_000_000) / p.area);
    return `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.area.toLocaleString('en-US')}</td><td class="num">${density.toLocaleString('en-US')}</td></tr>`;
  }).join('');
}
