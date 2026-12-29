export type Season = "spring" | "summer" | "autumn" | "winter";

export type SeasonPalette = {
  /** asosiy akcent — monogrammaning ikkinchi harfi va nozik chiziqlar uchun */
  accent: string;
  /** akcentning juda ochiq varianti — fon nurlari uchun */
  glow: string;
};

/**
 * Har fasl uchun bitta akcent rang. Asosiy palitra (ink/cream) butun yil bir xil —
 * faqat akcent almashadi, shuning uchun brend tanilishi saqlanadi.
 */
const PALETTES: Record<Season, SeasonPalette> = {
  spring: { accent: "#A8E86A", glow: "rgba(168, 232, 106, 0.16)" },
  summer: { accent: "#C6F24E", glow: "rgba(198, 242, 78, 0.14)" },
  autumn: { accent: "#FFA24C", glow: "rgba(255, 162, 76, 0.14)" },
  winter: { accent: "#A5DBEC", glow: "rgba(165, 219, 236, 0.10)" },
};

/** Oylar bo'yicha fasl: mart–may bahor, iyun–avgust yoz, sent–noy kuz, dek–fev qish. */
export function seasonFromMonth(monthIndex: number): Season {
  if (monthIndex >= 2 && monthIndex <= 4) return "spring";
  if (monthIndex >= 5 && monthIndex <= 7) return "summer";
  if (monthIndex >= 8 && monthIndex <= 10) return "autumn";
  return "winter";
}

/** Joriy fasl O'zbekiston vaqtida (Asia/Tashkent), foydalanuvchi soatiga bog'liq emas. */
export function currentSeason(now: Date = new Date()): Season {
  const month = Number(
    new Intl.DateTimeFormat("en-US", { month: "numeric", timeZone: "Asia/Tashkent" }).format(now)
  );
  return seasonFromMonth(month - 1);
}

export function seasonPalette(season: Season): SeasonPalette {
  return PALETTES[season];
}
