import { useSeason } from "../hooks";
import { seasonPalette, type Season } from "../season";

/**
 * ABROR RAXIMBAYEV monogrammasi — "AR" juftligi.
 *
 * Qurilish: A va R bitta optik o'lchamda (bir xil shtrix qalinligi, bir xil
 * baseline), orasida faqat harf oralig'i. R ning "oyog'i" A ning o'ng oyog'i
 * yo'nalishini takrorlaydi — shuning uchun juftlik bir butun bo'lib o'qiladi.
 * Plashka, gradient va soya yo'q: faqat shrift geometriyasi.
 */
export default function Logo({
  className = "h-8 w-auto",
  season: forcedSeason,
}: {
  className?: string;
  /** test/preview uchun aniq fasl; berilmasa joriy fasl olinadi */
  season?: Season;
}) {
  const activeSeason = forcedSeason ?? useSeason();
  const { accent } = seasonPalette(activeSeason);

  return (
    <svg
      viewBox="0 0 88 64"
      className={className}
      role="img"
      aria-label="Abror Raximbayev"
      data-season={activeSeason}
    >
      {/* A — ochiq apeks, yupqa ko'ndalang */}
      <path
        d="M6 54 L24 12 L42 54"
        fill="none"
        stroke="currentColor"
        strokeWidth="6.8"
        strokeLinejoin="miter"
        strokeMiterlimit="10"
      />
      {/* A ning ko'ndalangi — yagona akcent */}
      <rect x="14.4" y="38.6" width="19.2" height="4.4" fill={accent} />
      {/* R — A bilan bir xil og'irlikda */}
      <path
        d="M52 54 V12 H67.5 A11 11 0 0 1 67.5 34 H52"
        fill="none"
        stroke="currentColor"
        strokeWidth="6.8"
        strokeLinecap="butt"
      />
      <path d="M65 34 L79 54" fill="none" stroke="currentColor" strokeWidth="6.8" strokeLinecap="butt" />
    </svg>
  );
}
