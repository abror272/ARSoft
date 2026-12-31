import { useEffect, useState } from "react";
import { useScrollLock, useTashkentTime } from "../hooks";
import { LangSwitch, useLang } from "../i18n";
import Logo from "./Logo";

export default function Nav() {
  const { t } = useLang();
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const time = useTashkentTime();
  const links = t.nav.links;
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[70] transition-all duration-500 ${
          scrolled
            ? "bg-sky-50 backdrop-blur-md border-b border-slate-900/10"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav className="mx-auto max-w-7xl px-5 md:px-8 h-16 flex items-center justify-between">
          <a href="#top" data-hover aria-label="Abror Raximbayev" className="flex items-center gap-2.5 min-h-11 group">
            <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <Logo className="h-8 w-auto text-slate-900" />
            </span>
            <span className="font-term text-[10px] text-slate-500 hidden sm:block tracking-[0.25em]">
              {t.contact.footer.version}
            </span>
          </a>

          <div className="hidden lg:flex items-center gap-6 xl:gap-7">
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                data-hover
                className="font-term text-[11px] tracking-[0.2em] text-slate-900/70 hover:text-sky-700 transition-colors relative group"
              >
                <span className="text-sky-600/80 mr-1">0{i + 1}.</span>
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-slate-900 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <LangSwitch />
            <span className="font-term text-[11px] text-slate-500 border border-slate-900/15 px-2.5 py-1 tracking-[0.15em] tabular-nums">
              TAS {time}
            </span>
          </div>

          <button
            onClick={() => setOpen(!open)}
            data-hover
            aria-label={t.nav.menu}
            aria-expanded={open}
            className="lg:hidden flex flex-col items-center justify-center gap-1.5 p-2 -mr-2 w-11 h-11"
          >
            <span className={`block h-0.5 w-6 bg-slate-900 transition-transform duration-300 ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-slate-900 transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-sky-600 transition-transform duration-300 ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </nav>
        {/* O'qish progressi — nav ostida, header'ning pastki chegarasi
            ustida. Ilgari eng tepada turardi va telefonda qora chiziq
            (notch soyasi) bo'lib ko'rinardi. */}
        <div className="h-[2px] bg-slate-900/10">
          <div
            className="h-full bg-sky-700"
            style={{ width: `${progress * 100}%`, transition: "width 120ms linear" }}
          />
        </div>
      </header>

      {/* mobil menyu */}
      <div
        className={`fixed inset-0 z-[65] lg:hidden bg-sky-50 backdrop-blur-lg transition-all duration-500 ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <div className="h-full flex flex-col justify-center px-8">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`font-display text-2xl sm:text-3xl font-bold text-slate-900 hover:text-sky-700 transition-all duration-500 py-4 border-b border-slate-900/10 flex items-baseline gap-4 ${
                open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
            >
              <span className="font-term text-xs text-sky-600">0{i + 1}</span>
              {l.label}
            </a>
          ))}
          <div className={`flex items-center justify-between gap-4 mt-8 transition-all duration-500 ${open ? "opacity-100" : "opacity-0"}`}>
            <LangSwitch />
            <p className="font-term text-[13px] text-slate-500 tracking-[0.18em] tabular-nums">
              {t.nav.tashkent} — {time}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
