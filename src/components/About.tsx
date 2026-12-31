import { Reveal, SectionHead } from "../ui";
import { Rich, useLang } from "../i18n";

const PORTRAIT =
  "https://image.qwenlm.ai/generated-images/6fb4950e-c079-4faf-9e61-8d98d29f8b5f/_result.png";

const NOW_DOTS = ["bg-slate-900", "bg-sky-600", "bg-slate-400", "bg-slate-400"];

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <section id="about" className="relative py-20 md:py-32 scroll-mt-20 border-y border-slate-900/10 overflow-x-clip">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Telefonda tartib: sarlavha → surat → matn. Ilgari surat birinchi
            ekranning deyarli hammasini egallab, "O'ZIM HAQIMDA" sarlavhasini
            ekrandan pastga surib yuborardi. Kompyuterda esa eski joylashuv:
            surat chap ustunda, sarlavha va matn o'ngda. */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-x-20 lg:gap-y-0 lg:items-start">
          <div className="lg:col-start-2 lg:row-start-1">
            <SectionHead num="01" title={a.title} />
          </div>

          <div className="lg:col-start-1 lg:row-start-1 lg:row-span-2">
            <Reveal>
              <div className="relative group" data-hover>
                {/* Siljigan ramka o'ng chetidan 4px chiqib, telefonda
                    kesilib qolardi — kichik ekranda siljish kamroq. */}
                <div className="absolute -inset-2 sm:-inset-3 border border-sky-700/30 translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform duration-500" />
                <div className="relative overflow-hidden border border-slate-900/15">
                  <img
                    src={PORTRAIT}
                    alt={a.portraitAlt}
                    className="w-full h-[58vw] max-h-[22rem] object-cover object-[50%_26%] transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05] lg:h-auto lg:max-h-none lg:object-fill"
                  />
                  <div className="absolute inset-0 bg-sky-600/10 mix-blend-overlay pointer-events-none" />
                  <div className="absolute bottom-0 inset-x-0 bg-sky-50 backdrop-blur px-4 sm:px-5 py-3 flex items-center justify-between gap-3 border-t border-slate-900/10">
                    <p className="font-term text-[9px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.25em] text-slate-900/80 truncate">ABROR RAXIMBAYEV</p>
                    <p className="font-term text-[9px] sm:text-[10px] tracking-[0.08em] sm:tracking-[0.2em] text-slate-500 shrink-0">HAZORASP / URGANCH</p>
                  </div>
                </div>
                <span className="absolute -top-5 -right-3 sm:-right-4 rotate-6 bg-sky-600 text-slate-900 font-display font-bold text-[11px] sm:text-xs px-3 py-1.5 shadow-lg">UrDU '25+</span>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-start-2 lg:row-start-2">
            <Reveal delay={120}>
              <p className="mt-7 text-slate-900/75 leading-relaxed text-[15px] md:text-lg">
                <Rich text={a.p1} />
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 text-slate-900/75 leading-relaxed text-[15px] md:text-lg">
                <Rich text={a.p2} />
              </p>
            </Reveal>
            <Reveal delay={280}>
              <p className="mt-5 text-slate-900/75 leading-relaxed text-[15px] md:text-lg">
                <Rich text={a.p3} />
              </p>
            </Reveal>

            <Reveal delay={360}>
              <div className="mt-9 grid sm:grid-cols-2 border border-slate-900/10">
                {a.facts.map((f, i) => (
                  <div key={f.k} data-hover className={`px-5 py-4 hover:bg-slate-900/[0.03] transition-colors duration-300 ${i % 2 === 0 ? "sm:border-r sm:border-slate-900/10" : ""} ${i < 4 ? "border-b border-slate-900/10" : ""}`}>
                    <p className="font-term text-[9px] tracking-[0.3em] text-slate-500">{f.k}</p>
                    <p className="font-semibold text-slate-900 mt-1 text-[15px]">{f.v}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={420}>
              <div className="mt-8">
                <p className="font-term text-[10px] tracking-[0.3em] text-slate-500 mb-4"><span className="text-sky-600">//</span> {a.approach}</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {a.principles.map((p) => (
                    <div key={p.n} data-hover className="group border border-slate-900/10 bg-sky-50 px-5 py-4 flex items-start gap-4 hover:border-sky-700/40 hover:bg-white/55 transition-all duration-300">
                      <span className="font-display font-black text-2xl text-outline-cream group-hover:text-outline transition-all duration-300 leading-none">{p.n}</span>
                      <span><span className="block font-display font-bold text-sm text-slate-900">{p.t}</span><span className="block text-slate-900/55 text-[13px] mt-1 leading-relaxed">{p.d}</span></span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={480}>
              <div className="mt-8 border border-sky-700/25 bg-sky-700/[0.06] px-5 sm:px-6 py-6">
                <p className="font-term text-[10px] tracking-[0.12em] sm:tracking-[0.3em] text-sky-700 mb-4 flex items-center gap-3"><span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-700 opacity-60" /><span className="relative inline-flex rounded-full h-2 w-2 bg-sky-700" /></span>{a.nowTitle}</p>
                <ul className="space-y-3">{a.now.map((n, i) => <li key={n} className="flex items-center gap-3 text-slate-900/75 text-sm md:text-[15px]"><span className={`w-1.5 h-1.5 rounded-full shrink-0 ${NOW_DOTS[i % 4]}`} />{n}</li>)}</ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
