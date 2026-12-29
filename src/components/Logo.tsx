import { useSeason } from "../hooks";
import { seasonPalette, type Season } from "../season";

/**
 * "A + kursor" belgisi.
 *
 * Ma'no: sayt ABROR.OS — terminal sifatida yuklanadi (boot ekrani, main.kt,
 * terminal bo'limi). Kursor esa dasturchining asosiy holati: tayyor, kiritishni
 * kutmoqda. A ning ko'ndalangi shu kursor — harfning o'z qismi, ustiga
 * yopishtirilgan blok emas. Shu bilan belgi "ism + kasb"ni bitta shaklda aytadi.
 *
 * Animatsiya: kursor yoqiladi va o'chadi — terminalning tabiiy harakati.
 * `prefers-reduced-motion` da tinch turadi.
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
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Abror Raximbayev"
      data-season={activeSeason}
    >
      <path
        d="M12 56 L32 10 L52 56"
        fill="none"
        stroke="currentColor"
        strokeWidth="7.4"
        strokeLinejoin="miter"
        strokeMiterlimit={10}
      />
      <rect
        x="21.4"
        y="39.6"
        width="21.2"
        height="5.2"
        fill={accent}
        className={animated ? "logo-caret" : undefined}
      />
    </svg>
  );
}
