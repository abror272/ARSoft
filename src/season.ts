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
 *
 * Ranglar och osmon fonida ham, to'q A belgisining yonida ham bir xil darajada
 * o'qiladigan o'rta ohangda tanlangan (fasl nuri, neon emas).
 */
const PALETTES: Record<Season, SeasonPalette> = {
  spring: { accent: "#7FCBA0", glow: "rgba(127, 203, 160, 0.18)" },
  summer: { accent: "#F2C14E", glow: "rgba(242, 193, 78, 0.18)" },
  autumn: { accent: "#DB9057", glow: "rgba(219, 144, 87, 0.18)" },
  winter: { accent: "#9CC6E0", glow: "rgba(156, 198, 224, 0.18)" },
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
