import { useSeason } from "../hooks";
import { seasonPalette } from "../season";

/**
 * Sayt foni: ustki akcent nuri (faslga qarab o'zgaradi) + nozik texnik to'r.
 * Nur `fixed` — scroll paytida joyida qoladi, shuning uchun sahifa bir tekis ko'rinadi.
 */
export default function Backdrop() {
  const seasonal = seasonPalette(useSeason());

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <div
        className="absolute -top-[28rem] left-1/2 h-[52rem] w-[76rem] -translate-x-1/2 rounded-full transition-colors duration-1000"
        style={{ background: `radial-gradient(closest-side, ${seasonal.glow}, transparent 72%)` }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-[26rem] opacity-70"
        style={{ background: "linear-gradient(to top, rgba(11,18,16,0.9), transparent)" }}
      />
      <div className="bg-grid absolute inset-0" />
    </div>
  );
}
