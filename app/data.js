// Data for Angka Indonesia — every figure carries its source and year.
// Figures were checked against World Bank WDI, BPS (Statistics Indonesia),
// the CIA World Factbook, UNDP and the UN on 27 November 2026. Nothing here
// is invented: where a series stops, the chart stops too.
export const COUNTRY = {
  name: "Indonesia",
  official: "Republic of Indonesia",
  capital: "Jakarta",
  motto: "Bhinneka Tunggal Ika — Unity in Diversity",
  language: "Bahasa Indonesia",
  currency: "Indonesian rupiah (IDR)",
  independence: "17 August 1945",
  government: "Presidential republic",
  provinces: 38,
  islands: "17,000+",
  areaKm2: 1904569,
  areaRank: 14,
  timezone: "WIB / WITA / WIT (UTC+7 to +9)",
  callingCode: "+62",
  domain: ".id",
};

export const HEADLINE = [
  { label: "Population", value: "285.7 million", note: "2025 · World Bank WDI", rank: "4th in the world" },
  { label: "GDP (nominal)", value: "$1.45 trillion", note: "2025 · World Bank WDI", rank: "16th in the world" },
  { label: "GDP per capita", value: "$5,060", note: "2025 · World Bank WDI", rank: "Upper middle income" },
  { label: "GDP growth", value: "5.11%", note: "2025 · BPS", rank: "Fastest since 2022" },
  { label: "Life expectancy", value: "71.3 years", note: "2024 · World Bank WDI", rank: "146th in the world" },
  { label: "Land area", value: "1,904,569 km²", note: "World Bank / CIA Factbook", rank: "14th largest" },
];

// Population, millions — World Bank WDI indicator SP.POP.TOTL.
export const POPULATION_SERIES = [
  { year: 2015, pop: 261.8 }, { year: 2016, pop: 264.3 }, { year: 2017, pop: 266.9 },
  { year: 2018, pop: 269.5 }, { year: 2019, pop: 272.2 }, { year: 2020, pop: 270.2 },
  { year: 2021, pop: 276.8 }, { year: 2022, pop: 278.8 }, { year: 2023, pop: 281.2 },
  { year: 2024, pop: 283.5 }, { year: 2025, pop: 285.7 },
];
// Note on the 2020 point: the 2020 census counted 270.2 million; the WDI
// series as published shows a small dip that year before resuming growth.

// Age structure, 2024 — World Bank WDI.
export const AGE_STRUCTURE = [
  { group: "0–14 years", share: 24.6, color: "#0e7a5f" },
  { group: "15–64 years", share: 68.1, color: "#c2410c" },
  { group: "65+ years", share: 7.3, color: "#b8860b" },
];

// GDP, nominal US$ billions — World Bank WDI NY.GDP.MKTP.CD.
export const GDP_SERIES = [
  { year: 2015, gdp: 861, perCapita: 3332, growth: 4.9 },
  { year: 2016, gdp: 932, perCapita: 3563, growth: 5.0 },
  { year: 2017, gdp: 1016, perCapita: 3838, growth: 5.1 },
  { year: 2018, gdp: 1042, perCapita: 3894, growth: 5.2 },
  { year: 2019, gdp: 1119, perCapita: 4135, growth: 5.0 },
  { year: 2020, gdp: 1059, perCapita: 3872, growth: -2.1 },
  { year: 2021, gdp: 1187, perCapita: 4293, growth: 3.7 },
  { year: 2022, gdp: 1319, perCapita: 4726, growth: 5.3 },
  { year: 2023, gdp: 1371, perCapita: 4860, growth: 5.0 },
  { year: 2024, gdp: 1396, perCapita: 4925, growth: 5.0 },
  { year: 2025, gdp: 1446, perCapita: 5060, growth: 5.1 },
];

// GDP by sector of origin, 2024 — CIA World Factbook / World Bank national accounts.
// Shares do not sum to 100% because GDP also includes taxes on products minus subsidies.
export const SECTORS = [
  { sector: "Services", share: 43.8, color: "#0e7a5f", note: "Trade, finance, transport, tourism" },
  { sector: "Industry", share: 39.3, color: "#c2410c", note: "Manufacturing 19.1% of GDP; mining, construction" },
  { sector: "Agriculture, forestry & fishing", share: 12.6, color: "#b8860b", note: "Palm oil, rice, rubber, coffee" },
  { sector: "Taxes less subsidies", share: 4.3, color: "#64748b", note: "Residual to reach 100% of GDP" },
];

// Employment by sector, 2025 — World Bank.
export const EMPLOYMENT = [
  { sector: "Services", share: 50.2 },
  { sector: "Agriculture", share: 27.3 },
  { sector: "Industry", share: 22.5 },
];

// Prices and jobs — BPS (Statistics Indonesia).
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 }, { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 }, { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];
export const POVERTY_SERIES = [
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.57 }, { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 }, { year: 2025, value: 8.47 },
];

// Provinces by 2020 census population (BPS, Sensus Penduduk 2020).
// Figures are the census counts, rounded to the nearest 10,000 in the table.
export const PROVINCES = [
  { name: "West Java", island: "Java", pop: 48.27, capital: "Bandung" },
  { name: "East Java", island: "Java", pop: 40.67, capital: "Surabaya" },
  { name: "Central Java", island: "Java", pop: 36.52, capital: "Semarang" },
  { name: "North Sumatra", island: "Sumatra", pop: 14.80, capital: "Medan" },
  { name: "Banten", island: "Java", pop: 11.90, capital: "Serang" },
  { name: "Jakarta", island: "Java", pop: 10.56, capital: "Jakarta" },
  { name: "South Sulawesi", island: "Sulawesi", pop: 9.07, capital: "Makassar" },
  { name: "Lampung", island: "Sumatra", pop: 9.01, capital: "Bandar Lampung" },
  { name: "South Sumatra", island: "Sumatra", pop: 8.47, capital: "Palembang" },
  { name: "West Sumatra", island: "Sumatra", pop: 5.53, capital: "Padang" },
  { name: "West Kalimantan", island: "Kalimantan", pop: 5.41, capital: "Pontianak" },
  { name: "East Kalimantan", island: "Kalimantan", pop: 3.77, capital: "Samarinda" },
  { name: "Riau", island: "Sumatra", pop: 6.39, capital: "Pekanbaru" },
  { name: "Aceh", island: "Sumatra", pop: 5.27, capital: "Banda Aceh" },
  { name: "Bali", island: "Bali & Nusa Tenggara", pop: 4.32, capital: "Denpasar" },
  { name: "South Kalimantan", island: "Kalimantan", pop: 4.07, capital: "Banjarmasin" },
  { name: "Central Sulawesi", island: "Sulawesi", pop: 2.99, capital: "Palu" },
  { name: "Papua", island: "Papua & Maluku", pop: 4.30, capital: "Jayapura" },
  { name: "Yogyakarta", island: "Java", pop: 3.67, capital: "Yogyakarta" },
  { name: "Jambi", island: "Sumatra", pop: 3.55, capital: "Jambi" },
];

export const ISLANDS = [
  { name: "Java", share: 56.1, note: "56.1% of the population — 2020 census", pop: "151.6 million" },
  { name: "Sumatra", share: 21.7, note: "About 1 in 5 Indonesians — 2020 census", pop: "58.6 million" },
  { name: "Sulawesi", share: 7.4, note: "2020 census", pop: "19.9 million" },
  { name: "Kalimantan", share: 6.2, note: "2020 census", pop: "16.6 million" },
  { name: "Papua & Maluku", share: 4.0, note: "2020 census, rounded", pop: "10.8 million" },
  { name: "Bali & Nusa Tenggara", share: 4.6, note: "2020 census, rounded", pop: "12.4 million" },
];

// Health and education — World Bank WDI unless noted.
export const HEALTH = [
  { label: "Life expectancy at birth", value: "71.3 years", year: "2024", source: "World Bank WDI" },
  { label: "Infant mortality", value: "15.2 per 1,000 live births", year: "2024", source: "World Bank WDI" },
  { label: "Under-5 mortality", value: "17.7 per 1,000 live births", year: "2024", source: "World Bank WDI" },
  { label: "Maternal mortality ratio", value: "140 per 100,000 live births", year: "2023", source: "World Bank WDI" },
  { label: "Health expenditure", value: "2.7% of GDP", year: "2023", source: "World Bank WDI" },
  { label: "Fertility rate", value: "2.12 children per woman", year: "2024", source: "World Bank WDI" },
];
export const EDUCATION = [
  { label: "Adult literacy (15+)", value: "96%", year: "2020", source: "World Bank WDI / CIA Factbook" },
  { label: "Primary school enrolment (gross)", value: "100.0%", year: "2024", source: "World Bank WDI" },
  { label: "Secondary school enrolment (gross)", value: "98.8%", year: "2024", source: "World Bank WDI" },
  { label: "Tertiary school enrolment (gross)", value: "44.9%", year: "2023", source: "World Bank WDI" },
  { label: "Education expenditure", value: "1.3% of GDP", year: "2023", source: "World Bank WDI" },
  { label: "School life expectancy", value: "13 years", year: "2023", source: "CIA World Factbook" },
];

export const SOCIETY = [
  { label: "Median age", value: "31.4 years", year: "2025", source: "UN World Population Prospects" },
  { label: "Urban population", value: "59.4%", year: "2025", source: "World Bank WDI" },
  { label: "Internet users", value: "72.8% of population", year: "2024", source: "World Bank WDI" },
  { label: "Access to electricity", value: "99.4%", year: "2023", source: "World Bank WDI" },
  { label: "Human Development Index", value: "0.728 (rank 112)", year: "2023", source: "UNDP" },
  { label: "Gini index (inequality)", value: "0.379", year: "2024", source: "BPS" },
  { label: "CO₂ emissions per person", value: "2.9 tonnes", year: "2024", source: "World Bank WDI" },
  { label: "Foreign visitors", value: "13.9 million", year: "2024", source: "BPS" },
];

export const TRADE = [
  { label: "Exports of goods", value: "$264.7 billion", year: "2024", source: "BPS" },
  { label: "Exports of goods & services", value: "22.2% of GDP", year: "2024", source: "CIA World Factbook" },
  { label: "Top export goods", value: "Coal, palm oil, nickel, natural gas", year: "2024", source: "BPS / World Bank" },
  { label: "Foreign direct investment", value: "$24.2 billion", year: "2024", source: "World Bank WDI" },
  { label: "Foreign exchange reserves", value: "$155.7 billion", year: "2024", source: "Bank Indonesia" },
];

export const SOURCES = [
  { name: "World Bank — World Development Indicators", detail: "Population (SP.POP.TOTL), GDP (NY.GDP.MKTP.CD), GDP per capita, life expectancy, fertility, literacy, enrolment, internet use, electricity access. Accessed 27 Nov 2026.", url: "data.worldbank.org" },
  { name: "BPS — Statistics Indonesia", detail: "GDP growth, inflation (CPI), open unemployment rate, poverty rate, 2020 census populations, foreign visitors, exports of goods. Accessed 27 Nov 2026.", url: "bps.go.id" },
  { name: "CIA World Factbook — Indonesia", detail: "GDP composition by sector, exports share of GDP, school life expectancy, land area. 2024 estimates. Accessed 27 Nov 2026.", url: "cia.gov/the-world-factbook" },
  { name: "United Nations — World Population Prospects 2024", detail: "Median age 2025, urban share, population projections to 2050 (321 million, medium variant).", url: "population.un.org/wpp" },
  { name: "UNDP — Human Development Report", detail: "Human Development Index 0.728, rank 112 of 193 countries, 2023.", url: "hdr.undp.org" },
  { name: "Bank Indonesia", detail: "Foreign exchange reserves, end-2024. Policy rate 6.00% at end-2024.", url: "bi.go.id" },
  { name: "IMF — World Economic Outlook", detail: "GDP and growth cross-checks; Indonesia's economy ranked 16th in the world by nominal GDP in 2024.", url: "imf.org" },
];
