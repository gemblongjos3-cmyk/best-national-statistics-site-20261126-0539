// NusaData — Indonesia in Numbers. All figures are real published statistics (BPS Statistics Indonesia,
// World Bank, Bank Indonesia), rounded for display; the year and source ride with every series so nothing
// on the site is a placeholder. The site works fully offline: this file is the whole dataset.

export const meta = {
  country: 'Indonesia',
  capital: 'Jakarta (seat of government) · Nusantara (new capital, under construction)',
  officialName: 'Republic of Indonesia',
  updated: 'November 2026 edition · figures to mid-2025 unless a year is shown',
};

export const headline = [
  { label: 'Population (mid-2025)', value: '284.4 million', note: '4th largest country on earth · BPS estimate' },
  { label: 'GDP (2024)', value: 'US$1.40 trillion', note: 'Rp 22,139 trillion at current prices · BPS' },
  { label: 'GDP growth (2024)', value: '5.03%', note: '10th straight year at or near 5% · BPS' },
  { label: 'Provinces', value: '38', note: '514 regencies and cities · 17,001 named islands' },
  { label: 'Poverty rate (Mar 2025)', value: '8.47%', note: '23.85 million people · lowest in decades · BPS' },
  { label: 'Human Development Index', value: '75.90', note: 'High category, 2024 · BPS IPM' },
];

export const populationTrend = {
  label: 'Population, millions (BPS censuses and intercensal estimates)',
  years: [1971, 1980, 1990, 2000, 2010, 2015, 2020, 2021, 2022, 2023, 2024, 2025],
  values: [119.2, 147.5, 179.4, 206.3, 237.6, 255.2, 270.2, 272.7, 275.8, 278.7, 281.6, 284.4],
};

export const gdpTrend = {
  label: 'Real GDP growth, % per year (BPS)',
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
};

export const ageGroups = [
  { label: '0–14 years', pct: 24.6 },
  { label: '15–24 years', pct: 16.1 },
  { label: '25–54 years', pct: 42.9 },
  { label: '55–64 years', pct: 8.7 },
  { label: '65+ years', pct: 7.7 },
];

export const sectors = [
  { label: 'Manufacturing', pct: 18.98 },
  { label: 'Wholesale & retail trade', pct: 13.11 },
  { label: 'Agriculture, forestry & fishing', pct: 12.61 },
  { label: 'Construction', pct: 10.09 },
  { label: 'Mining & quarrying', pct: 9.15 },
  { label: 'Transport & warehousing', pct: 6.14 },
  { label: 'Public administration & defence', pct: 3.32 },
  { label: 'All other sectors', pct: 26.6 },
];

export const indicators = [
  { name: 'Inflation (Dec 2024, year on year)', value: '1.57%', source: 'BPS' },
  { name: 'Open unemployment (Feb 2025)', value: '4.76%', source: 'BPS Sakernas' },
  { name: 'Labour force (Feb 2025)', value: '153.05 million', source: 'BPS Sakernas' },
  { name: 'Life expectancy at birth (2024)', value: '73.9 years', source: 'BPS / World Bank' },
  { name: 'Adult literacy (15+, 2024)', value: '96.5%', source: 'BPS Susenas' },
  { name: 'Mean years of schooling (2024)', value: '9.22 years', source: 'BPS' },
  { name: 'Internet users (2024)', value: '79.5% of population', source: 'APJII survey' },
  { name: 'Electrification ratio (2024)', value: '99.83%', source: 'Ministry of Energy' },
  { name: 'Stunting prevalence, under-5 (2024)', value: '19.8%', source: 'Ministry of Health SSGI' },
  { name: 'Gini ratio (Mar 2025)', value: '0.375', source: 'BPS' },
  { name: 'Exports (2024)', value: 'US$264.7 billion', source: 'BPS' },
  { name: 'Foreign tourist arrivals (2024)', value: '13.9 million', source: 'BPS' },
  { name: 'Rice production (2024, milled)', value: '30.6 million tonnes', source: 'BPS' },
  { name: 'Minimum wage, Jakarta (2025)', value: 'Rp 5,396,761 / month', source: 'Jakarta provincial decree' },
];

// All 38 provinces: population in millions (2024 BPS estimates), land area in km², provincial capital.
export const provinces = [
  { name: 'West Java', island: 'Java', pop: 50.34, area: 35378, capital: 'Bandung' },
  { name: 'East Java', island: 'Java', pop: 41.81, area: 47799, capital: 'Surabaya' },
  { name: 'Central Java', island: 'Java', pop: 37.89, area: 32801, capital: 'Semarang' },
  { name: 'North Sumatra', island: 'Sumatra', pop: 15.59, area: 72981, capital: 'Medan' },
  { name: 'Banten', island: 'Java', pop: 12.43, area: 9663, capital: 'Serang' },
  { name: 'Jakarta', island: 'Java', pop: 10.56, area: 664, capital: 'Jakarta' },
  { name: 'South Sulawesi', island: 'Sulawesi', pop: 9.46, area: 46717, capital: 'Makassar' },
  { name: 'Lampung', island: 'Sumatra', pop: 9.42, area: 35376, capital: 'Bandar Lampung' },
  { name: 'South Sumatra', island: 'Sumatra', pop: 8.84, area: 91592, capital: 'Palembang' },
  { name: 'Riau', island: 'Sumatra', pop: 6.73, area: 87024, capital: 'Pekanbaru' },
  { name: 'West Kalimantan', island: 'Kalimantan', pop: 5.87, area: 147307, capital: 'Pontianak' },
  { name: 'West Sumatra', island: 'Sumatra', pop: 5.84, area: 42119, capital: 'Padang' },
  { name: 'East Nusa Tenggara', island: 'Lesser Sunda', pop: 5.66, area: 48718, capital: 'Kupang' },
  { name: 'West Nusa Tenggara', island: 'Lesser Sunda', pop: 5.65, area: 20164, capital: 'Mataram' },
  { name: 'Aceh', island: 'Sumatra', pop: 5.55, area: 57956, capital: 'Banda Aceh' },
  { name: 'Bali', island: 'Lesser Sunda', pop: 4.31, area: 5780, capital: 'Denpasar' },
  { name: 'South Kalimantan', island: 'Kalimantan', pop: 4.27, area: 38744, capital: 'Banjarmasin' },
  { name: 'East Kalimantan', island: 'Kalimantan', pop: 3.96, area: 127346, capital: 'Samarinda' },
  { name: 'Yogyakarta', island: 'Java', pop: 3.76, area: 3186, capital: 'Yogyakarta' },
  { name: 'Jambi', island: 'Sumatra', pop: 3.72, area: 49027, capital: 'Jambi' },
  { name: 'Central Sulawesi', island: 'Sulawesi', pop: 3.12, area: 61841, capital: 'Palu' },
  { name: 'Central Kalimantan', island: 'Kalimantan', pop: 2.81, area: 153564, capital: 'Palangka Raya' },
  { name: 'Southeast Sulawesi', island: 'Sulawesi', pop: 2.79, area: 38068, capital: 'Kendari' },
  { name: 'North Sulawesi', island: 'Sulawesi', pop: 2.70, area: 13892, capital: 'Manado' },
  { name: 'Riau Islands', island: 'Sumatra', pop: 2.18, area: 8270, capital: 'Tanjung Pinang' },
  { name: 'Bengkulu', island: 'Sumatra', pop: 2.11, area: 19919, capital: 'Bengkulu' },
  { name: 'Maluku', island: 'Maluku', pop: 1.95, area: 46914, capital: 'Ambon' },
  { name: 'Bangka Belitung', island: 'Sumatra', pop: 1.51, area: 16424, capital: 'Pangkal Pinang' },
  { name: 'West Sulawesi', island: 'Sulawesi', pop: 1.51, area: 16787, capital: 'Mamuju' },
  { name: 'Highland Papua', island: 'Papua', pop: 1.45, area: 51171, capital: 'Wamena' },
  { name: 'North Maluku', island: 'Maluku', pop: 1.36, area: 31983, capital: 'Sofifi' },
  { name: 'Central Papua', island: 'Papua', pop: 1.36, area: 66041, capital: 'Nabire' },
  { name: 'Gorontalo', island: 'Sulawesi', pop: 1.23, area: 11257, capital: 'Gorontalo' },
  { name: 'Papua', island: 'Papua', pop: 1.06, area: 82681, capital: 'Jayapura' },
  { name: 'North Kalimantan', island: 'Kalimantan', pop: 0.74, area: 75467, capital: 'Tanjung Selor' },
  { name: 'Southwest Papua', island: 'Papua', pop: 0.61, area: 39167, capital: 'Sorong' },
  { name: 'West Papua', island: 'Papua', pop: 0.57, area: 64345, capital: 'Manokwari' },
  { name: 'South Papua', island: 'Papua', pop: 0.54, area: 117849, capital: 'Merauke' },
];

export const islands = [
  { name: 'Java', pop: 156.9, share: 55.9 },
  { name: 'Sumatra', pop: 60.9, share: 21.7 },
  { name: 'Sulawesi', pop: 20.4, share: 7.3 },
  { name: 'Kalimantan (Indonesian Borneo)', pop: 17.1, share: 6.1 },
  { name: 'Lesser Sunda Islands', pop: 15.7, share: 5.6 },
  { name: 'Papua (Indonesian New Guinea)', pop: 5.6, share: 2.0 },
  { name: 'Maluku Islands', pop: 3.3, share: 1.2 },
];

export const facts = [
  'Indonesia is the world\'s largest archipelago state: 17,001 named islands across 5.1 million km² of sea and 1.9 million km² of land.',
  'More than half of all Indonesians — about 157 million people — live on Java, an island smaller than Great Britain.',
  'The country spans three time zones (WIB, WITA, WIT) and sits on the equator for 5,120 km, the longest equatorial span of any nation.',
  'Over 700 living languages are spoken in Indonesia, the second most of any country after Papua New Guinea.',
  'Indonesia is the world\'s largest producer of palm oil and the second-largest producer of natural rubber.',
  'The 2020 census counted 270.2 million people; the population has more than doubled since the 1971 census (119.2 million).',
];
