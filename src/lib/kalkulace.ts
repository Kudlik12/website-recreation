// Orientační ceny za m² (Kč) – ukázkové hodnoty, upravit podle skutečného ceníku.
export const PRACE = {
  rekonstrukce: { label: "Kompletní rekonstrukce bytu", cena: 12000 },
  koupelna: { label: "Rekonstrukce koupelny", cena: 18000 },
  obklady: { label: "Obklady a dlažby", cena: 1200 },
  malovani: { label: "Malířské práce", cena: 150 },
  elektro: { label: "Elektroinstalace", cena: 1500 },
  voda: { label: "Voda, topení a odpady", cena: 1800 },
} as const;

export type TypPrace = keyof typeof PRACE;
export const STANDARD = { zakladni: 1, stredni: 1.25, nadstandard: 1.6 } as const;
export type Standard = keyof typeof STANDARD;

export function spocitej(typ: TypPrace, m2: number, standard: Standard) {
  const plocha = Math.max(0, m2);
  const zaklad = PRACE[typ].cena * plocha * STANDARD[standard];
  return { od: Math.round((zaklad * 0.9) / 1000) * 1000, do: Math.round((zaklad * 1.15) / 1000) * 1000 };
}
