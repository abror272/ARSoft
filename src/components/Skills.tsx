import { useCountUp, useReveal } from "../hooks";
import { Reveal, SectionHead } from "../ui";
import { useLang } from "../i18n";

const KOTLIN = [
  { name: "KOTLIN", pct: 35 },
  { name: "COMPOSE MULTIPLATFORM", pct: 28 },
  { name: "COROUTINES / FLOW", pct: 22 },
  { name: "GRADLE", pct: 20 },
];

const SYSTEM = [
  { name: "GIT / GITHUB", pct: 35 },
  { name: "REST API", pct: 28 },
  { name: "JAVA", pct: 25 },
  { name: "SQL / SQLITE", pct: 22 },
];

function Bar({
  name,
  pct,
  delay,
  active,
  fill,
  label,
}: {
  name: string;
  pct: number;
  delay: number;
  active: boolean;
  fill: string;
  label: string;
}) {
  const v = useCountUp(pct, active, 1300);
  return (
    <div data-hover>
      <div className="flex justify-between items-baseline font-term text-xs tracking-[0.15em] mb-2">
        <span className="text-slate-900/85">{name}</span>
        <span className={`tabular-nums ${label}`}>{v}%</span>
      </div>
      <div className="h-[6px] bg-slate-900/10 overflow-hidden">
        <div
          className={`h-full ${fill}`}
          style={{
            width: active ? `${pct}%` : "0%",
            transition: `width 1300ms cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const { ref, inView } = useReveal<HTMLDivElement>(0.2);
  const { t } = useLang();
  const s = t.skills;

  return (
    <section id="skills" className="relative py-20 md:py-32 scroll-mt-20 border-y border-slate-900/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-20">
          <div className="lg:sticky lg:top-28 self-start">
            <SectionHead num="03" label={s.label} title={s.title} />
            <Reveal delay={150}>
              <p className="mt-6 text-slate-900/60 leading-relaxed max-w-sm">
                {s.note}
              </p>
            </Reveal>
          </div>

          <div ref={ref} className="space-y-14">
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-14">
              <div>
                <p className="font-term text-[11px] tracking-[0.35em] text-sky-600 mb-7 flex items-center gap-3">
                  {s.group1} <span className="h-px flex-1 bg-slate-900/10" />
                </p>
                <div className="space-y-7">
                  {KOTLIN.map((item, i) => (
                    <Bar key={item.name} {...item} active={inView} delay={i * 120} fill="bg-slate-900" label="text-sky-700" />
                  ))}
                </div>
              </div>
              <div>
                <p className="font-term text-[11px] tracking-[0.35em] text-sky-600 mb-7 flex items-center gap-3">
                  {s.group2} <span className="h-px flex-1 bg-slate-900/10" />
                </p>
                <div className="space-y-7">
                  {SYSTEM.map((item, i) => (
                    <Bar key={item.name} {...item} active={inView} delay={i * 120 + 200} fill="bg-sky-600" label="text-slate-900/70" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Reveal delay={200}>
          <div className="mt-16">
            <p className="font-term text-[11px] tracking-[0.35em] text-slate-500 mb-5">
              <span className="text-sky-600">//</span> {s.extraTitle}
            </p>
            <div className="flex flex-wrap gap-3">
              {s.extra.map((tag) => (
                <span
                  key={tag}
                  data-hover
                  className="font-term text-[11px] tracking-[0.15em] px-4 py-2 border border-slate-900/15 text-slate-900/70 hover:border-sky-700 hover:text-sky-700 hover:-translate-y-0.5 transition-all duration-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
