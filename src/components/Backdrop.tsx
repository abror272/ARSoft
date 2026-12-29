/**
 * Sayt foni — och osmon.
 *
 * Qatlamlar orqadan oldinga:
 *   sky               ikki o'qli osmon: tepada sovuq ko'k, pastda chapda iliq krem
 *   sky-horizon-glow  chap tomondagi iliq gorizont nuri (gardish emas)
 *   clouds.webp       haqiqiy foto: bulut dengizi, o'lchami 2400x460
 *   readability       matn ustidagi juda yumshoq parda
 *   bg-grid           nozik texnik to'r
 *
 * Bulut fotosining alfa kanali rasmning ichida: qatlam yuqorisida butunlay
 * shaffof, tepadagi ~28px (asset balandligining ~6%) ichida to'liq ochiladi.
 * Chegara to'g'ri chiziq bo'lib qolmasin uchun u sinusoidal to'lqin bilan
 * notekis qilingan. Shu sababli CSS niqob ham, ko'rinadigan chok ham yo'q.
 * Fotosining o'z ufqi sovuq kulrang-ko'k, shuning uchun u osmonning pastki
 * sovuq bandi bilan bir xil rangda qo'shilib ketadi.
 *
 * Hammasi `fixed`, shuning uchun scroll paytida osmon joyida turadi va
 * bo'limlar uning ustidan sirg'aladi — referensdagi kabi havodor tuyg'u.
 */
export default function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* osmon gradienti — referensdagi sovuq ko'k va iliq ufq */}
      <div className="sky absolute inset-0" />
      {/* ufq nuri: bulut dengizi tepasida tarqoq iliq yorug'lik */}
      <div className="sky-horizon-glow absolute inset-x-0 top-[40%] h-[30%]" />
      {/* haqiqiy foto: bulut dengizi. Alfa kanali rasmning ichida — qatlam
          ustki qismida ko'rinmas, bulut tepalari osmonga o'zi singib ketadi. */}
      <picture>
        <source srcSet="/clouds.webp" type="image/webp" />
        <img
          src="/clouds.webp"
          alt=""
          className="clouds-photo pointer-events-none absolute inset-x-0 bottom-0 w-full select-none"
          style={{ aspectRatio: "2400 / 460", height: "auto" }}
        />
      </picture>
      <div className="readability absolute inset-x-0 top-0 h-[62%]" />
      <div className="bg-grid absolute inset-0" />
    </div>
  );
}
