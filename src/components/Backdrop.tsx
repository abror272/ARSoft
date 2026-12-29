/**
 * Sayt foni — och osmon.
 *
 * Qatlamlar orqadan oldinga:
 *   sky           sovuq ko'k gradient, pastda iliqroq
 *   sky-sun-glow  quyosh atrofidagi keng iliq hala
 *   sky-sun       quyosh gardishi — bulut dengizining tepasida
 *   clouds.webp   haqiqiy foto: bulut dengizi, tepasi osmonga singadi
 *   sky-haze      masofa uchun eng yumshoq parda
 *   readability   matn zonasidagi oq parda — o'qilishini ta'minlaydi
 *   sky-depth     tepa-past chuqurlik
 *   bg-grid       nozik texnik to'r
 *
 * Hammasi `fixed`, shuning uchun scroll paytida osmon joyida turadi va
 * bo'limlar uning ustidan sirg'aladi — referensdagi kabi havodor tuyg'u.
 */
export default function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* osmon gradienti — referensdagi sovuq ko'k */}
      <div className="sky absolute inset-0" />
      {/* quyosh: keng hala, keyin gardish — bulut dengizidan tepada */}
      <div className="sky-sun-glow absolute left-1/2 top-[19%] h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2" />
      <div className="sky-sun absolute left-1/2 top-[19%] h-[9rem] w-[9rem] -translate-x-1/2 -translate-y-1/2" />
      {/* haqiqiy foto: bulut dengizi, tepasi osmonga singib ketadi */}
      <picture>
        <source srcSet="/clouds.webp" type="image/webp" />
        <img
          src="/clouds.webp"
          alt=""
          className="clouds-photo pointer-events-none absolute inset-x-0 bottom-0 w-full select-none"
          style={{ height: "clamp(20rem, 58vh, 44rem)", objectFit: "cover", objectPosition: "bottom" }}
        />
      </picture>
      <div className="sky-haze absolute inset-0" />
      <div className="readability absolute inset-0" />
      <div className="sky-depth absolute inset-0" />
      <div className="bg-grid absolute inset-0" />
    </div>
  );
}
