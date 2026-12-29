import { useId } from "react";
import { useSeason } from "../hooks";
import { seasonPalette, type Season } from "../season";

/** Har fasl uchun monogramga nozik belgi qo'shamiz — rangdan tashqari shakl ham farq qiladi. */
function SeasonMark({ season, accent }: { season: Season; accent: string }) {
  switch (season) {
    case "spring":
      // bahor: "A" gardishidan chiqqan kurtak
      return (
        <g fill={accent}>
          <ellipse cx="32.5" cy="13.5" rx="2.6" ry="1.5" transform="rotate(-35 32.5 13.5)" />
          <ellipse cx="34.4" cy="16.2" rx="2.2" ry="1.3" transform="rotate(20 34.4 16.2)" />
        </g>
      );
    case "summer":
      // yoz: quyosh nuri
      return (
        <g stroke={accent} strokeWidth="1.6" strokeLinecap="round">
          <path d="M34 10.5v2.2M38.5 13.5l-1.6 1.6M29.5 13.5l1.6 1.6" />
        </g>
      );
    case "autumn":
      // kuz: tushayotgan barg
      return (
        <path
          d="M35.8 10.4c2.4 0 3.9 2 3.9 4.2 0 2.6-2.3 4.4-4.9 3.9-1.4-.3-2.3-1.4-2.2-2.9.1-2.4 1.6-3.6 3.2-5.2Z"
          fill={accent}
        />
      );
    case "winter":
      // qish: qor uchquni
      return (
        <g stroke={accent} strokeWidth="1.5" strokeLinecap="round">
          <path d="M34.5 9.5v8M31 11.5l7 4M38 11.5l-7 4" />
        </g>
      );
  }
}

/**
 * ABROR.OS logo belgisi: faslga qarab rang oladigan gradient plashka,
 * "A" monogram, kursor bloki va fasl belgisi.
 */
export default function Logo({
  className = "w-9 h-9",
  blink = true,
  season: forcedSeason,
}: {
  className?: string;
  blink?: boolean;
  /** test/preview uchun aniq fasl; berilmasa joriy fasl olinadi */
  season?: Season;
}) {
  const activeSeason = forcedSeason ?? useSeason();
  const palette = seasonPalette(activeSeason);
  const gid = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role="img"
      aria-label={`ABROR.OS — ${activeSeason}`}
      data-season={activeSeason}
    >
      <defs>
        <linearGradient id={`lg${gid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.from} />
          <stop offset="45%" stopColor={palette.via} />
          <stop offset="100%" stopColor={palette.to} />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="11" fill={`url(#lg${gid})`} />
      <g transform="translate(24 22.5) scale(0.9) translate(-24 -24)">
        <path d="M9 39 24 6l15 33h-7.2L24 20l-7.8 19H9Z" fill={palette.mark} />
        <rect x="17.5" y="28" width="13" height="4.6" fill={palette.mark} />
      </g>
      <rect
        x="33.5"
        y="37"
        width="4.5"
        height="7"
        rx="0.8"
        fill={palette.mark}
        className={blink ? "logo-blink" : undefined}
      />
      <SeasonMark season={activeSeason} accent={palette.accent} />
    </svg>
  );
}
