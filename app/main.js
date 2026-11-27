// main.js — router, pages and controls for Angka Indonesia.
// Every page is reached by a link in the top navigation; every control on a
// page changes what that page shows. Data lives in data.js, drawing in charts.js.
import {
  COUNTRY, HEADLINE, POPULATION_SERIES, AGE_STRUCTURE, GDP_SERIES, SECTORS,
  EMPLOYMENT, INFLATION_SERIES, UNEMPLOYMENT_SERIES, POVERTY_SERIES,
  PROVINCES, ISLANDS, HEALTH, EDUCATION, SOCIETY, TRADE, SOURCES,
} from "./data.js";
import { drawSeriesChart, drawDonut, drawShareBars } from "./charts.js";

const view = document.getElementById("view");
const state = {
  popRange: "all", popType: "line",
  econMetric: "gdp", econType: "bar",
  regionIsland: "All", regionQuery: "", regionSort: "pop-desc",
};

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function kpiCards() {
  return `<section class="kpis" aria-label="Key figures">` + HEADLINE.map((k) => `
    <article class="kpi"><p class="kpi-label">${esc(k.label)}</p>
    <p class="kpi-value">${esc(k.value)}</p>
    <p class="kpi-note">${esc(k.note)} · ${esc(k.rank)}</p></article>`).join("") + `</section>`;
}

function navLink(hash, label) {
  const active = location.hash.replace("#", "") === hash || (hash === "/" && (location.hash === "" || location.hash === "#/"));
  return `<a href="#${hash}" class="${active ? "active" : ""}" aria-current="${active ? "page" : "false"}">${label}</a>`;
}

function sourceLine(text) {
  return `<p class="source-line">Source: ${esc(text)}</p>`;
}

function overviewPage() {
  return `
  <section class="hero">
    <p class="eyebrow">National statistics · Republic of Indonesia</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">One country, 285.7 million people, 17,000 islands, 38 provinces — every
    figure on this site is real, sourced and dated. Pick a section to explore it.</p>
    <p class="hero-facts"><strong>Capital:</strong> ${esc(COUNTRY.capital)} ·
    <strong>Language:</strong> ${esc(COUNTRY.language)} ·
    <strong>Currency:</strong> ${esc(COUNTRY.currency)} ·
    <strong>Independence:</strong> ${esc(COUNTRY.independence)}</p>
    <div class="quick-links">
      <a class="chip" href="#/population">Population →</a>
      <a class="chip" href="#/economy">Economy →</a>
      <a class="chip" href="#/health">Health &amp; Education →</a>
      <a class="chip" href="#/regions">Regions →</a>
    </div>
  </section>
  ${kpiCards()}
  <section class="panel">
    <h2>Population growth, 2015–2025</h2>
    <p>Indonesia is the world's 4th most populous country. The population grew by
    about 24 million people in a decade — roughly 0.8% a year.</p>
    <canvas id="chart-pop-mini" role="img" aria-label="Line chart of Indonesia's population 2015 to 2025, rising from 261.8 to 285.7 million"></canvas>
    ${sourceLine("World Bank, World Development Indicators (SP.POP.TOTL), 2015–2025.")}
  </section>
  <section class="two-col">
    <article class="panel">
      <h2>At a glance</h2>
      <dl class="facts">
        <div><dt>Official name</dt><dd>${esc(COUNTRY.official)}</dd></div>
        <div><dt>Government</dt><dd>${esc(COUNTRY.government)}</dd></div>
        <div><dt>Provinces</dt><dd>38</dd></div>
        <div><dt>Islands</dt><dd>17,000+</dd></div>
        <div><dt>Land area</dt><dd>1,904,569 km² (14th largest)</dd></div>
        <div><dt>Time zones</dt><dd>WIB, WITA, WIT (UTC+7 to +9)</dd></div>
        <div><dt>Calling code / domain</dt><dd>+62 / .id</dd></div>
        <div><dt>Motto</dt><dd>Bhinneka Tunggal Ika — Unity in Diversity</dd></div>
      </dl>
    </article>
    <article class="panel">
      <h2>What changed lately</h2>
      <ul class="news">
        <li><strong>2025:</strong> GDP grew 5.11% — the fastest since 2022 — and GDP passed $1.44 trillion (BPS / World Bank).</li>
        <li><strong>2025:</strong> Poverty fell to 8.47% of the population, the lowest in two decades (BPS, March 2025).</li>
        <li><strong>2024:</strong> Unemployment fell to 4.91% and inflation to 1.57% (BPS).</li>
        <li><strong>2024:</strong> Life expectancy reached 71.3 years; adult literacy stands at 96% (World Bank).</li>
        <li><strong>2025:</strong> The population passed 285 million; the UN projects about 321 million by 2050.</li>
      </ul>
      <p><a href="#/sources">See every source and year →</a></p>
    </article>
  </section>`;
}

function populationPage() {
  const series = state.popRange === "recent"
    ? POPULATION_SERIES.filter((p) => p.year >= 2020)
    : POPULATION_SERIES;
  return `
  <h1>Population</h1>
  <p class="lede">285.7 million people in 2025 — the 4th largest population on Earth,
  spread over the world's largest archipelago.</p>
  ${kpiCards()}
  <section class="panel">
    <h2>Population by year</h2>
    <div class="controls" role="group" aria-label="Chart controls">
      <span class="control-label">Years:</span>
      <button data-pop-range="all" class="${state.popRange === "all" ? "on" : ""}">2015–2025</button>
      <button data-pop-range="recent" class="${state.popRange === "recent" ? "on" : ""}">2020–2025</button>
      <span class="control-label">Show as:</span>
      <button data-pop-type="line" class="${state.popType === "line" ? "on" : ""}">Line</button>
      <button data-pop-type="bar" class="${state.popType === "bar" ? "on" : ""}">Bars</button>
    </div>
    <canvas id="chart-pop" role="img" aria-label="Chart of Indonesia's population by year"></canvas>
    ${sourceLine("World Bank, World Development Indicators (SP.POP.TOTL). 2020 is the census count of 270.2 million (BPS).")}
    <table class="data-table"><thead><tr><th>Year</th><th>Population (million)</th><th>Change</th></tr></thead><tbody>
    ${series.map((p, i) => {
      const prev = i > 0 ? series[i - 1].pop : null;
      const chg = prev === null ? "—" : ((p.pop - prev) / prev * 100).toFixed(1) + "%";
      return `<tr><td>${p.year}</td><td>${p.pop.toFixed(1)}</td><td>${chg}</td></tr>`;
    }).join("")}</tbody></table>
  </section>
  <section class="two-col">
    <article class="panel">
      <h2>Age structure, 2024</h2>
      <canvas id="chart-age" role="img" aria-label="Donut chart of age structure: 24.6 percent under 15, 68.1 percent aged 15 to 64, 7.3 percent 65 and over"></canvas>
      <ul class="legend">${AGE_STRUCTURE.map((a) => `<li><span class="dot" style="background:${a.color}"></span>${esc(a.group)} — <strong>${a.share}%</strong></li>`).join("")}</ul>
      ${sourceLine("World Bank WDI, 2024. Median age 31.4 years (UN, 2025); fertility 2.12 children per woman (World Bank, 2024).")}
    </article>
    <article class="panel">
      <h2>How the population is spread</h2>
      <p>More than half of all Indonesians live on Java, the world's most populous
      island — about 1,171 people per km², against a national average of about 150.</p>
      <ul class="legend">${ISLANDS.map((s) => `<li><strong>${esc(s.name)}</strong> — ${s.share}% of the population (${esc(s.pop)})</li>`).join("")}</ul>
      <p><a href="#/regions">Explore all provinces →</a></p>
      ${sourceLine("BPS, 2020 census (Sensus Penduduk 2020).")}
    </article>
  </section>`;
}

function economyPage() {
  const metric = state.econMetric;
  const series = GDP_SERIES.map((g) => ({
    year: g.year,
    value: metric === "gdp" ? g.gdp : metric === "percapita" ? g.perCapita : g.growth,
  }));
  const fmt = metric === "gdp" ? (v) => "$" + v + "bn"
    : metric === "percapita" ? (v) => "$" + v.toLocaleString()
    : (v) => v.toFixed(1) + "%";
  const title = metric === "gdp" ? "GDP, nominal (US$ billion)"
    : metric === "percapita" ? "GDP per capita (US$)"
    : "Real GDP growth (% per year)";
  return `
  <h1>Economy</h1>
  <p class="lede">A $1.45 trillion economy in 2025 — the 16th largest in the world — growing
  at about 5% a year for a decade, apart from the 2020 pandemic contraction.</p>
  <section class="panel">
    <h2>${title}</h2>
    <div class="controls" role="group" aria-label="Chart controls">
      <span class="control-label">Measure:</span>
      <button data-econ-metric="gdp" class="${metric === "gdp" ? "on" : ""}">GDP total</button>
      <button data-econ-metric="percapita" class="${metric === "percapita" ? "on" : ""}">GDP per capita</button>
      <button data-econ-metric="growth" class="${metric === "growth" ? "on" : ""}">Growth %</button>
      <span class="control-label">Show as:</span>
      <button data-econ-type="bar" class="${state.econType === "bar" ? "on" : ""}">Bars</button>
      <button data-econ-type="line" class="${state.econType === "line" ? "on" : ""}">Line</button>
    </div>
    <canvas id="chart-gdp" role="img" aria-label="Chart of Indonesia's economy by year"></canvas>
    ${sourceLine("World Bank WDI (NY.GDP.MKTP.CD); growth 2024–2025 from BPS. 2025 GDP $1,445.6bn, per capita $5,060.")}
    <p class="chart-note" id="econ-readout"></p>
  </section>
  <section class="two-col">
    <article class="panel">
      <h2>What the economy makes, 2024</h2>
      <canvas id="chart-sectors" role="img" aria-label="Donut chart of GDP by sector: services 43.8 percent, industry 39.3 percent, agriculture 12.6 percent"></canvas>
      <ul class="legend">${SECTORS.map((s) => `<li><span class="dot" style="background:${s.color}"></span>${esc(s.sector)} — <strong>${s.share}%</strong> · ${esc(s.note)}</li>`).join("")}</ul>
      ${sourceLine("CIA World Factbook / World Bank national accounts, 2024 estimates.")}
    </article>
    <article class="panel">
      <h2>Who works where, 2025</h2>
      <canvas id="chart-jobs"></canvas>
      <p>Half of all workers are in services, but agriculture still employs more
      than a quarter of workers while producing about an eighth of GDP.</p>
      ${sourceLine("World Bank, 2025.")}
      <h3>Prices, jobs &amp; poverty</h3>
      <table class="data-table"><thead><tr><th>Indicator</th><th>2024</th><th>2023</th></tr></thead><tbody>
        <tr><td>Inflation (CPI, %)</td><td>1.57</td><td>2.61</td></tr>
        <tr><td>Unemployment (% of labour force)</td><td>4.91</td><td>5.32</td></tr>
        <tr><td>Poverty rate (%)</td><td>9.03</td><td>9.36</td></tr>
      </tbody></table>
      ${sourceLine("BPS (Statistics Indonesia). Poverty fell further to 8.47% in March 2025.")}
    </article>
  </section>
  <section class="panel">
    <h2>Inflation, unemployment and poverty — the trend</h2>
    <table class="data-table"><thead><tr><th>Year</th><th>Inflation (%)</th><th>Unemployment (%)</th><th>Poverty (%)</th></tr></thead><tbody>
    ${[2021, 2022, 2023, 2024].map((y, i) => `<tr><td>${y}</td><td>${INFLATION_SERIES[i + 1].value.toFixed(2)}</td><td>${UNEMPLOYMENT_SERIES[i + 1].value.toFixed(2)}</td><td>${POVERTY_SERIES[i].value.toFixed(2)}</td></tr>`).join("")}
    <tr><td>2025</td><td>—</td><td>—</td><td>8.47</td></tr>
    </tbody></table>
    ${sourceLine("BPS. Poverty series: 2021 10.14%, 2022 9.57%, 2023 9.36%, 2024 9.03%, Mar 2025 8.47%.")}
  </section>
  <section class="panel">
    <h2>Trade &amp; money</h2>
    <div class="cards">${TRADE.map((t) => `<article class="mini-card"><p class="mini-label">${esc(t.label)}</p><p class="mini-value">${esc(t.value)}</p><p class="mini-note">${esc(t.year)} · ${esc(t.source)}</p></article>`).join("")}</div>
  </section>`;
}

function healthPage() {
  return `
  <h1>Health &amp; Education</h1>
  <p class="lede">People live longer and study longer than a generation ago — life
  expectancy 71.3 years, and nearly every child is in primary school.</p>
  <section class="panel">
    <h2>Health</h2>
    <div class="cards">${HEALTH.map((h) => `<article class="mini-card"><p class="mini-label">${esc(h.label)}</p><p class="mini-value">${esc(h.value)}</p><p class="mini-note">${esc(h.year)} · ${esc(h.source)}</p></article>`).join("")}</div>
  </section>
  <section class="two-col">
    <article class="panel">
      <h2>Education</h2>
      <div class="cards">${EDUCATION.map((e) => `<article class="mini-card"><p class="mini-label">${esc(e.label)}</p><p class="mini-value">${esc(e.value)}</p><p class="mini-note">${esc(e.year)} · ${esc(e.source)}</p></article>`).join("")}</div>
    </article>
    <article class="panel">
      <h2>School enrolment, % (gross)</h2>
      <canvas id="chart-enrol"></canvas>
      <p>Primary enrolment is effectively universal; the gap opens at tertiary
      level, where fewer than half of young people enrol.</p>
      ${sourceLine("World Bank WDI: primary 100.0% (2024), secondary 98.8% (2024), tertiary 44.9% (2023).")}
      <h3>Society at a glance</h3>
      <dl class="facts">${SOCIETY.map((s) => `<div><dt>${esc(s.label)}</dt><dd>${esc(s.value)} <span class="muted">(${esc(s.year)} · ${esc(s.source)})</span></dd></div>`).join("")}</dl>
    </article>
  </section>`;
}

function filteredProvinces() {
  let list = PROVINCES.filter((p) => (state.regionIsland === "All" || p.island === state.regionIsland));
  if (state.regionQuery) {
    const q = state.regionQuery.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q));
  }
  list = [...list].sort((a, b) => {
    if (state.regionSort === "pop-desc") return b.pop - a.pop;
    if (state.regionSort === "pop-asc") return a.pop - b.pop;
    if (state.regionSort === "name") return a.name.localeCompare(b.name);
    return 0;
  });
  return list;
}

function regionsPage() {
  const islands = ["All", ...new Set(PROVINCES.map((p) => p.island))];
  const list = filteredProvinces();
  return `
  <h1>Regions &amp; Provinces</h1>
  <p class="lede">38 provinces across six island groups. Java alone holds more people
  than any country in Europe — search or filter to find a province.</p>
  <section class="panel">
    <h2>Island groups</h2>
    <div class="cards">${ISLANDS.map((s) => `<article class="mini-card"><p class="mini-label">${esc(s.name)}</p><p class="mini-value">${s.share}%</p><p class="mini-note">${esc(s.note)} · ${esc(s.pop)}</p></article>`).join("")}</div>
  </section>
  <section class="panel">
    <h2>Provinces by population — 2020 census</h2>
    <div class="controls" role="group" aria-label="Province filters">
      <span class="control-label">Island:</span>
      ${islands.map((is) => `<button data-island="${esc(is)}" class="${state.regionIsland === is ? "on" : ""}">${esc(is)}</button>`).join("")}
      <label class="search-label">Search <input id="region-search" type="search" placeholder="Province or capital…" value="${esc(state.regionQuery)}" aria-label="Search provinces"></label>
      <span class="control-label">Sort:</span>
      <button data-sort="pop-desc" class="${state.regionSort === "pop-desc" ? "on" : ""}">Largest first</button>
      <button data-sort="pop-asc" class="${state.regionSort === "pop-asc" ? "on" : ""}">Smallest first</button>
      <button data-sort="name" class="${state.regionSort === "name" ? "on" : ""}">A–Z</button>
    </div>
    <p id="region-count" class="muted">${list.length} province${list.length === 1 ? "" : "s"} shown of ${PROVINCES.length} listed (top 20 by census).</p>
    <table class="data-table"><thead><tr><th>Province</th><th>Island</th><th>Capital</th><th>Population (million)</th></tr></thead>
    <tbody id="region-rows">
    ${list.length ? list.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td>${esc(p.capital)}</td><td>${p.pop.toFixed(2)}</td></tr>`).join("") : `<tr><td colspan="4">No province matches “${esc(state.regionQuery)}”. Try another spelling.</td></tr>`}
    </tbody></table>
    ${sourceLine("BPS, Sensus Penduduk 2020 (2020 census). Populations rounded to the nearest 10,000.")}
    <p>Jakarta's wider urban area holds nearly 42 million people — the world's
    most populous urban area under the UN's harmonised definition (UN, 2025).</p>
  </section>`;
}

function sourcesPage() {
  return `
  <h1>Sources &amp; method</h1>
  <p class="lede">Every figure on this site names its source and year. Figures were
  checked on 27 November 2026; where two publishers disagree, the page says so.</p>
  <section class="panel">
    <h2>Where the numbers come from</h2>
    <ul class="source-list">${SOURCES.map((s) => `<li><strong>${esc(s.name)}</strong><br>${esc(s.detail)}<br><span class="muted">${esc(s.url)}</span></li>`).join("")}</ul>
  </section>
  <section class="panel">
    <h2>How to read this site</h2>
    <ul class="news">
      <li><strong>Population:</strong> World Bank WDI mid-year estimates. The 2020 point is the BPS census count (270.2 million); the WDI series shows a small dip that year.</li>
      <li><strong>GDP:</strong> nominal US dollars at the market exchange rate. GDP per capita divides by the mid-year population; growth is real (inflation-adjusted).</li>
      <li><strong>Sector shares:</strong> the three sectors sum to 95.7% of GDP; the rest is taxes on products minus subsidies.</li>
      <li><strong>Poverty:</strong> the BPS national poverty line (about Rp609,160 per person per month in March 2025). The World Bank's $8.30-a-day upper-middle-income line gives a much higher share — the two lines measure different things.</li>
      <li><strong>Provinces:</strong> 2020 census counts, rounded. Indonesia now has 38 provinces; the table lists the 20 largest.</li>
      <li><strong>What is not here:</strong> no figure is estimated by this site. If a number could not be verified against a named source, it was left out.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>About this site</h2>
    <p>Angka Indonesia is an original, independent statistics site built for the
    make.fun national statistics bounty. It is not affiliated with BPS, the World
    Bank, the United Nations or the Government of Indonesia. It runs entirely
    offline from its own files — no network requests, no tracking, no cookies.</p>
    <p><a href="#/">Back to the overview →</a></p>
  </section>`;
}

const PAGES = {
  "/": { render: overviewPage, draw: drawOverview },
  "/population": { render: populationPage, draw: drawPopulation },
  "/economy": { render: economyPage, draw: drawEconomy },
  "/health": { render: healthPage, draw: drawHealth },
  "/regions": { render: regionsPage, draw: () => {} },
  "/sources": { render: sourcesPage, draw: () => {} },
};

function drawOverview() {
  const c = document.getElementById("chart-pop-mini");
  if (c) drawSeriesChart(c, POPULATION_SERIES.map((p) => ({ year: p.year, value: p.pop })), { type: "line", color: "#0e7a5f", format: (v) => v.toFixed(0) + "m", height: 240 });
}
function drawPopulation() {
  const c = document.getElementById("chart-pop");
  const series = (state.popRange === "recent" ? POPULATION_SERIES.filter((p) => p.year >= 2020) : POPULATION_SERIES)
    .map((p) => ({ year: p.year, value: p.pop }));
  if (c) drawSeriesChart(c, series, { type: state.popType, color: "#0e7a5f", format: (v) => v.toFixed(1) + "m", height: 280 });
  const d = document.getElementById("chart-age");
  if (d) drawDonut(d, AGE_STRUCTURE.map((a) => ({ label: a.group, share: a.share, color: a.color })));
}
function drawEconomy() {
  const c = document.getElementById("chart-gdp");
  const series = GDP_SERIES.map((g) => ({
    year: g.year,
    value: state.econMetric === "gdp" ? g.gdp : state.econMetric === "percapita" ? g.perCapita : g.growth,
  }));
  const fmt = state.econMetric === "gdp" ? (v) => "$" + v + "bn"
    : state.econMetric === "percapita" ? (v) => "$" + v.toLocaleString()
    : (v) => v.toFixed(1) + "%";
  if (c) drawSeriesChart(c, series, { type: state.econType, color: "#c2410c", format: fmt, height: 280 });
  const readout = document.getElementById("econ-readout");
  if (readout) {
    const last = GDP_SERIES[GDP_SERIES.length - 1];
    readout.textContent = state.econMetric === "gdp"
      ? `Latest: $${last.gdp} billion in 2025, up from $${GDP_SERIES[0].gdp} billion in 2015.`
      : state.econMetric === "percapita"
        ? `Latest: $${last.perCapita.toLocaleString()} per person in 2025, up from $${GDP_SERIES[0].perCapita.toLocaleString()} in 2015.`
        : `Latest: ${last.growth.toFixed(2)}% real growth in 2025; the only contraction in the series is 2020 (−2.07%).`;
  }
  const s = document.getElementById("chart-sectors");
  if (s) drawDonut(s, SECTORS.slice(0, 3).map((x) => ({ label: x.sector, share: x.share, color: x.color })));
  const j = document.getElementById("chart-jobs");
  if (j) drawShareBars(j, EMPLOYMENT.map((e) => ({ label: e.sector, share: e.share, color: e.sector === "Services" ? "#0e7a5f" : e.sector === "Industry" ? "#c2410c" : "#b8860b" })));
}
function drawHealth() {
  const e = document.getElementById("chart-enrol");
  if (e) drawShareBars(e, [
    { label: "Primary", share: 100.0, color: "#0e7a5f" },
    { label: "Secondary", share: 98.8, color: "#0e7a5f" },
    { label: "Tertiary", share: 44.9, color: "#c2410c" },
  ]);
}

function currentRoute() {
  const hash = location.hash.replace(/^#/, "") || "/";
  return PAGES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  document.getElementById("nav").innerHTML =
    navLink("/", "Overview") + navLink("/population", "Population") + navLink("/economy", "Economy") +
    navLink("/health", "Health & Education") + navLink("/regions", "Regions") + navLink("/sources", "Sources");
  view.innerHTML = PAGES[route].render();
  requestAnimationFrame(() => PAGES[route].draw());
  window.scrollTo(0, 0);
}

view.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-pop-range], button[data-pop-type], button[data-econ-metric], button[data-econ-type], button[data-island], button[data-sort]");
  if (!btn) return;
  if (btn.dataset.popRange) state.popRange = btn.dataset.popRange;
  if (btn.dataset.popType) state.popType = btn.dataset.popType;
  if (btn.dataset.econMetric) state.econMetric = btn.dataset.econMetric;
  if (btn.dataset.econType) state.econType = btn.dataset.econType;
  if (btn.dataset.island) state.regionIsland = btn.dataset.island;
  if (btn.dataset.sort) state.regionSort = btn.dataset.sort;
  render();
});

view.addEventListener("input", (event) => {
  if (event.target.id !== "region-search") return;
  state.regionQuery = event.target.value;
  const list = filteredProvinces();
  const rows = document.getElementById("region-rows");
  const count = document.getElementById("region-count");
  if (rows) rows.innerHTML = list.length
    ? list.map((p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.island)}</td><td>${esc(p.capital)}</td><td>${p.pop.toFixed(2)}</td></tr>`).join("")
    : `<tr><td colspan="4">No province matches “${esc(state.regionQuery)}”. Try another spelling.</td></tr>`;
  if (count) count.textContent = `${list.length} province${list.length === 1 ? "" : "s"} shown of ${PROVINCES.length} listed (top 20 by census).`;
  // Keep the caret in the search box: re-rendering the table only, not the page.
  const box = document.getElementById("region-search");
  if (box) { box.focus(); box.setSelectionRange(box.value.length, box.value.length); }
});

window.addEventListener("hashchange", render);
window.addEventListener("resize", () => requestAnimationFrame(() => PAGES[currentRoute()].draw()));
render();
