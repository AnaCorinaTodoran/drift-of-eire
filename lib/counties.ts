export const counties = [
  { slug: "antrim", label: "Co. Antrim", province: "Ulster", symbol: "🏰", culture: "Giant's Causeway" },
  { slug: "armagh", label: "Co. Armagh", province: "Ulster", symbol: "🍎", culture: "Orchard County" },
  { slug: "carlow", label: "Co. Carlow", province: "Leinster", symbol: "🏔️", culture: "Mount Leinster" },
  { slug: "cavan", label: "Co. Cavan", province: "Ulster", symbol: "🎣", culture: "Lake Country" },
  { slug: "clare", label: "Co. Clare", province: "Munster", symbol: "🌊", culture: "Cliffs & Trad Music" },
  { slug: "cork", label: "Co. Cork", province: "Munster", symbol: "🍞", culture: "Rebel County" },
  { slug: "derry", label: "Co. Derry", province: "Ulster", symbol: "🏛️", culture: "Walled City" },
  { slug: "donegal", label: "Co. Donegal", province: "Ulster", symbol: "🌄", culture: "Wild Atlantic" },
  { slug: "down", label: "Co. Down", province: "Ulster", symbol: "⛰️", culture: "Mourne Mountains" },
  { slug: "dublin", label: "Dublin", province: "Leinster", symbol: "🍺", culture: "Capital & Pubs" },
  { slug: "fermanagh", label: "Co. Fermanagh", province: "Ulster", symbol: "🏝️", culture: "Lakelands" },
  { slug: "galway", label: "Co. Galway", province: "Connacht", symbol: "🎵", culture: "Arts & Craic" },
  { slug: "kerry", label: "Co. Kerry", province: "Munster", symbol: "🐑", culture: "Kingdom of Kerry" },
  { slug: "kildare", label: "Co. Kildare", province: "Leinster", symbol: "🐴", culture: "Horse Country" },
  { slug: "kilkenny", label: "Co. Kilkenny", province: "Leinster", symbol: "🏰", culture: "Medieval City" },
  { slug: "laois", label: "Co. Laois", province: "Leinster", symbol: "🌳", culture: "Slieve Bloom" },
  { slug: "leitrim", label: "Co. Leitrim", province: "Connacht", symbol: "🛶", culture: "Shannon & Lakes" },
  { slug: "limerick", label: "Co. Limerick", province: "Munster", symbol: "📜", culture: "Treaty City" },
  { slug: "longford", label: "Co. Longford", province: "Leinster", symbol: "📚", culture: "Literary Heritage" },
  { slug: "louth", label: "Co. Louth", province: "Leinster", symbol: "⚔️", culture: "Wee County" },
  { slug: "mayo", label: "Co. Mayo", province: "Connacht", symbol: "⛪", culture: "Croagh Patrick" },
  { slug: "meath", label: "Co. Meath", province: "Leinster", symbol: "☀️", culture: "Royal County" },
  { slug: "monaghan", label: "Co. Monaghan", province: "Ulster", symbol: "🥁", culture: "Drumlin Country" },
  { slug: "offaly", label: "Co. Offaly", province: "Leinster", symbol: "🏛️", culture: "Clonmacnoise" },
  { slug: "roscommon", label: "Co. Roscommon", province: "Connacht", symbol: "🏰", culture: "Rathcroghan" },
  { slug: "sligo", label: "Co. Sligo", province: "Connacht", symbol: "📖", culture: "Yeats Country" },
  { slug: "tipperary", label: "Co. Tipperary", province: "Munster", symbol: "🏑", culture: "Hurling Heartland" },
  { slug: "tyrone", label: "Co. Tyrone", province: "Ulster", symbol: "🌲", culture: "Sperrins" },
  { slug: "waterford", label: "Co. Waterford", province: "Munster", symbol: "💎", culture: "Crystal & Vikings" },
  { slug: "westmeath", label: "Co. Westmeath", province: "Leinster", symbol: "🏊", culture: "Lake County" },
  { slug: "wexford", label: "Co. Wexford", province: "Leinster", symbol: "🌞", culture: "Sunny Southeast" },
  { slug: "wicklow", label: "Co. Wicklow", province: "Leinster", symbol: "🧚", culture: "Garden of Ireland" },
] as const;

export type CountySlug = (typeof counties)[number]["slug"];

export function getCountyBySlug(slug: string) {
  return counties.find((c) => c.slug === slug);
}
