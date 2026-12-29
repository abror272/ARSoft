import { useSeason } from "../hooks";
import { seasonPalette, type Season } from "../season";

/**
 * Belgi: A harfi + uning yonida o'sadigan yoy.
 *
 * Shakl referensdagi kabi: qalin, to'liq geometrik, plashkasiz, soyasiz.
 * A — ismning birinchi harfi; yoy — ochiq, tugallanmagan shakl, ya'ni
 * o'rganish va davom etish. Ikkalasi bir xil shtrix og'irligida, bir xil
 * balandlikda turadi, shuning uchun bitta belgi bo'lib o'qiladi.
 *
 * Animatsiya: sahifa yuklanganda yoy chizilib chiqadi (bir marta).
 * `prefers-reduced-motion` da darhol to'liq ko'rinadi.
 */
export default function Logo({
  className = "h-8 w-auto",
  season: forcedSeason,
  animated = true,
}: {
  className?: string;
  /** test/preview uchun aniq fasl; berilmasa joriy fasl olinadi */
  season?: Season;
  animated?: boolean;
}) {
  const activeSeason = forcedSeason ?? useSeason();
  const { accent } = seasonPalette(activeSeason);

  return (
    <svg
      viewBox="0 0 96 64"
      className={className}
      role="img"
      aria-label="Abror Raximbayev"
      data-season={activeSeason}
      fill="currentColor"
    >
      {/* A — qalin, kosasi o'tkir */}
      <path d="M30 6 L54 58 H42.5 L37.8 47 H22.2 L17.5 58 H6 Z M30 26 L25.4 36 H34.6 Z" />
      {/* yoy — akcent rangda, chizilib chiqadi */}
      <path
        d="M66 6 A26 26 0 0 1 66 58 L66 47.5 A15.5 15.5 0 0 0 66 16.5 Z"
        fill={accent}
        className={animated ? "logo-arc" : undefined}
        pathLength={1}
      />
    </svg>
  );
}
