import { useRef, type ReactNode } from "react";
import { useReveal, useScramble } from "./hooks";

/** Scroll-da paydo bo'lish o'rami */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Bo'lim sarlavhasi: raqam + yorliq + dekodlanuvchi katta sarlavha */
export function SectionHead({
  num,
  label,
  title,
  outline = false,
  className = "",
}: {
  num: string;
  label?: string;
  title: string;
  outline?: boolean;
  className?: string;
}) {
  const { ref, inView } = useReveal<HTMLDivElement>();
  const decoded = useScramble(title, inView, 22);
  return (
    <div ref={ref} className={className}>
      {label && (
      <p className="font-term text-[11px] md:text-xs tracking-[0.18em] sm:tracking-[0.35em] text-sky-600 mb-4">
        <span className="text-slate-500">{num}</span> // {label}
      </p>      )}
      <h2
        className={`font-display font-bold leading-[1.14] text-[26px] sm:text-4xl md:text-5xl lg:text-6xl ${
          outline ? "text-outline" : "text-slate-900"
        }`}
      >
        {decoded}
      </h2>
    </div>
  );
}

/** Magnit effekt: element kursor tomon tortiladi */
export function Magnetic({
  children,
  className = "",
  strength = 0.3,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef<number | null>(null);

  const animate = () => {
    const el = ref.current;
    if (!el) return;

    const ease = 0.14;
    current.current.x += (target.current.x - current.current.x) * ease;
    current.current.y += (target.current.y - current.current.y) * ease;

    el.style.transform = `translate3d(${current.current.x}px, ${current.current.y}px, 0)`;

    const dx = Math.abs(target.current.x - current.current.x);
    const dy = Math.abs(target.current.y - current.current.y);

    if (dx > 0.01 || dy > 0.01) {
      frame.current = requestAnimationFrame(animate);
    } else {
      frame.current = null;
    }
  };

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;

    const r = el.getBoundingClientRect();
    target.current.x = (e.clientX - r.left - r.width / 2) * strength;
    target.current.y = (e.clientY - r.top - r.height / 2) * strength;

    if (frame.current === null) {
      frame.current = requestAnimationFrame(animate);
    }
  };

  const onLeave = () => {
    target.current.x = 0;
    target.current.y = 0;

    if (frame.current === null) {
      frame.current = requestAnimationFrame(animate);
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function ArrowUpRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M7 17L17 7M9 7h8v8" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowDown({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowUp({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="M12 20V4m0 0l-6 6m6-6l6 6" strokeLinecap="square" />
    </svg>
  );
}

export function Diamond({ className = "w-3 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="currentColor" aria-hidden="true">
      <path d="M6 0l6 6-6 6L0 6z" />
    </svg>
  );
}
