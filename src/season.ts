export type Season = "spring" | "summer" | "autumn" | "winter";

export type SeasonPalette = {
  /** gradient boshidan oxirigacha: yorqin → chuqur */
  from: string;
  via: string;
  to: string;
  /** monogram va belgi rangi — plashka bilan qarama-qarshi */
  mark: string;
  /** belgi ustidagi nozik chiziqlar uchun (masalan, bahor novdasi) */
  accent: string;
};

const PALETTES: Record<Season, SeasonPalette> = {
  spring: { from: "#F2FFC0", via: "#A8E86A", to: "#3E9B63", mark: "#0B1210", accent: "#E4F7B5" },
  summer: { from: "#F0FF7A", via: "#C6F24E", to: "#3D8F2E", mark: "#0B1210", accent: "#F7FFCB" },
  autumn: { from: "#FFD79A", via: "#FF9F43", to: "#A63B12", mark: "#0B1210", accent: "#FFEBC9" },
  winter: { from: "#E6F4FF", via: "#8FD3F4", to: "#2A5C8A", mark: "#0B1210", accent: "#F4FBFF" },
};

/** Oylar bo'yicha fasl: mart–may bahor, iyun–avgust yoz, sent–noy kuz, dek–fev qish. */
export function seasonFromMonth(monthIndex: number): Season {
  if (monthIndex >= 2 && monthIndex <= 4) return "spring";
  if (monthIndex >= 5 && monthIndex <= 7) return "summer";
  if (monthIndex >= 8 && monthIndex <= 10) return "autumn";
  return "winter";
}

/** Hozirgi fasl O'zbekiston vaqtida (Asia/Tashkent), foydalanuvchi soatiga bog'liq emas. */
export function currentSeason(now: Date = new Date()): Season {
  const month = Number(
    new Intl.DateTimeFormat("en-US", { month: "numeric", timeZone: "Asia/Tashkent" }).format(now)
  );
  return seasonFromMonth(month - 1);
}

export function seasonPalette(season: Season): SeasonPalette {
  return PALETTES[season];
}
