import { useEffect, useRef } from "react";

/**
 * Sayt foni — och osmon.
 *
 * Qatlamlar orqadan oldinga:
 *   sky               ikki o'qli osmon: tepada sovuq ko'k, pastda chapda iliq krem
 *   sky-horizon-glow  chap tomondagi iliq gorizont nuri (gardish emas)
 *   clouds-far        uzoq bulut qavati — xira, sekin, orqa fonda turadi
 *   clouds-near       yaqin bulut dengizi — aniq, tezroq
 *   readability       matn ustidagi juda yumshoq parda
 *
 * Ikki bulut qavati ham kursorga ergashadi, lekin har xil tezlikda: yaqin
 * qavat uzoqdan ~1.5 baravar ko'proq siljiydi. Shu tufayli kursor yurganda
 * oldingi bulutlar orqadagi qavatni ochib beradi va dengiz tekis devor
 * emas, chuqur hajm bo'lib ko'rinadi.
 *
 * Har bir qavat ekrandan kengroq (116–130%) va pastdan ham chiqib turadi,
 * shuning uchun siljishning eng chekkasida ham bo'sh osmon ochilmaydi —
 * bulutning orqasi ham doim chizilgan bo'lib qoladi. Pastga siljish
 * gorizontalga teng kuchli bo'lgani uchun pastki zaxira mos ravishda
 * kattalashtirilgan.
 *
 * Bulut fotosining alfa kanali rasmning ichida: qatlam yuqorisida butunlay
 * shaffof, tepadagi ~28px (asset balandligining ~6%) ichida to'liq ochiladi.
 * Chegara to'g'ri chiziq bo'lib qolmasin uchun u sinusoidal to'lqin bilan
 * notekis qilingan. Shu sababli CSS niqob ham, ko'rinadigan chok ham yo'q.
 *
 * Hammasi `fixed`, shuning uchun scroll paytida osmon joyida turadi va
 * bo'limlar uning ustidan sirg'aladi — referensdagi kabi havordek tuyg'u.
 */

/* kursor eng chetga borganda qavat qancha siljiydi (px). Yaqin qavat
   kattaroq — chuqurlik shundan hosil bo'ladi. Siljish sezilarli bo'lishi
   kerak: undan kichik qiymatda harakat ko'rinmay "qotib qolgan" tuyuladi.

   Vertikal siljish gorizontal bilan bir tartibda bo'lishi shart — aks
   holda bulut faqat chapga-o'ngga yurgandek tuyuladi. Buni faqat
   qiymatni oshirib bo'lmaydi: pastga siljish uchun qavat ekran ostidan
   yetarlicha chiqib turishi kerak (CSS'da `bottom` shu uchun kattaroq),
   aks holda eng yuqori nuqtada pastki chetidan bo'sh osmon ochiladi. */
const DRIFT = {
  far: { x: 40, y: 34 },
  near: { x: 66, y: 56 },
} as const;

/* siljishning tekislanadigan qadami: har freymda farqning shu qismi yopiladi */
const EASING = 0.06;
/* shundan kichik farq sezilmaydi — freym sikli to'xtatiladi */
const SETTLED = 0.0015;

export default function Backdrop() {
  const farRef = useRef<HTMLImageElement | null>(null);
  const nearRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    /* harakatga sezgir foydalanuvchida ham, sensorli ekranda ham kursor
       yo'q — qatlamlar jimgina joyida qoladi. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;

    const far = farRef.current;
    const near = nearRef.current;
    if (!far || !near) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;
    let running = false;

    const place = () => {
      far.style.transform = `translate3d(${(currentX * DRIFT.far.x).toFixed(2)}px, ${(currentY * DRIFT.far.y).toFixed(2)}px, 0)`;
      near.style.transform = `translate3d(${(currentX * DRIFT.near.x).toFixed(2)}px, ${(currentY * DRIFT.near.y).toFixed(2)}px, 0)`;
    };

    const step = () => {
      currentX += (targetX - currentX) * EASING;
      currentY += (targetY - currentY) * EASING;
      if (Math.abs(targetX - currentX) < SETTLED && Math.abs(targetY - currentY) < SETTLED) {
        currentX = targetX;
        currentY = targetY;
        place();
        running = false;
        return;
      }
      place();
      frame = window.requestAnimationFrame(step);
    };

    const wake = () => {
      if (running) return;
      running = true;
      frame = window.requestAnimationFrame(step);
    };

    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
      wake();
    };

    /* kursor oynadan chiqsa dengiz sekin o'z o'rtasiga qaytadi */
    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      wake();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      window.cancelAnimationFrame(frame);
      far.style.transform = "";
      near.style.transform = "";
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* osmon gradienti — referensdagi sovuq ko'k va iliq ufq */}
      <div className="sky absolute inset-0" />
      {/* ufq nuri: bulut dengizi tepasida tarqoq iliq yorug'lik */}
      <div className="sky-horizon-glow absolute inset-x-0 top-[40%] h-[30%]" />
      {/* uzoq bulut qavati — xira va sekin; yaqin qavat uning ustidan
          o'tib, chuqurlik beradi. Alfa kanali rasmning ichida. */}
      <img
        ref={farRef}
        src="/clouds-far.webp"
        alt=""
        className="clouds-far pointer-events-none select-none"
        decoding="async"
      />
      {/* yaqin bulut dengizi — asosiy foto. Alfa kanali rasmning ichida,
          shuning uchun bulut tepalari osmonga o'zi singib ketadi. */}
      <img
        ref={nearRef}
        src="/clouds.webp"
        alt=""
        className="clouds-near pointer-events-none select-none"
        decoding="async"
      />
      <div className="readability absolute inset-x-0 top-0 h-[62%]" />
    </div>
  );
}
