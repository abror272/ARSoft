import { useEffect, useRef, useState } from "react";
import { Reveal, SectionHead } from "../ui";
import { useLang, type Lang } from "../i18n";

type Line = { t: "in" | "out" | "sys"; text: string };

const HINTS = ["help", "about", "skills", "kofe", "cat sir.txt", "hack", "matrix", "party"];
const DATE_LOCALES: Record<Lang, string> = { uz: "uz", en: "en-GB", ru: "ru-RU" };

let audioCtx: AudioContext | null = null;
function beep() {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx ?? new AC();
    const o = audioCtx.createOscillator(); const g = audioCtx.createGain();
    o.type = "square"; o.frequency.value = 520 + Math.random() * 260;
    g.gain.setValueAtTime(0.015, audioCtx.currentTime); g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.07);
    o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.08);
  } catch {}
}

export default function Terminal({ onHack, onMatrix, onParty }: { onHack: () => void; onMatrix: () => void; onParty: () => void }) {
  const { t, lang } = useLang();
  const tr = t.terminal;
  const [lines, setLines] = useState<Line[]>([]);
  const [seenLang, setSeenLang] = useState<Lang>(lang);
  const [input, setInput] = useState(""); const [hist, setHist] = useState<string[]>([]); const [hi, setHi] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null); const bodyRef = useRef<HTMLDivElement>(null);

  if (seenLang !== lang) {
    setSeenLang(lang);
    setLines([{ t: "sys", text: tr.welcome[0] }, { t: "sys", text: tr.welcome[1] }]);
  }

  useEffect(() => {
    if (!lines.length) setLines([{ t: "sys", text: tr.welcome[0] }, { t: "sys", text: tr.welcome[1] }]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" }); }, [lines]);

  const run = (raw: string) => {
    const o = tr.out;
    const cmd = raw.trim(); const parts = cmd.split(/\s+/); const name = (parts[0] ?? "").toLowerCase(); const args = parts.slice(1);
    const out: Line[] = [{ t: "in", text: cmd }]; const push = (...texts: string[]) => texts.forEach((text) => out.push({ t: "out", text }));
    switch (name) {
      case "": break;
      case "help": push(...tr.help); break;
      case "about": push(...o.about); break;
      case "skills": push(...o.skills); break;
      case "experience": push(...o.experience); break;
      case "education": push(...o.education); break;
      case "contact": push(...o.contact); break;
      case "whoami": push(...o.whoami); break;
      case "date": push(`${tr.dateLabel} ${new Intl.DateTimeFormat(DATE_LOCALES[lang], { dateStyle: "full", timeStyle: "medium", timeZone: "Asia/Tashkent" }).format(new Date())}`); break;
      case "ls": push(o.ls); break;
      case "cat": if (args[0] === "sir.txt") push(o.sir); else push(`cat: ${args[0] ?? ""}: ${tr.fileNotFound}`); break;
      case "kofe": case "coffee": push("      ( (", "       ) )", "    ........", "    |      |]", "    \\      /", "     `----'", o.coffee); break;
      case "echo": push(args.join(" ")); break;
      case "hack": onHack(); push(...o.hack); break;
      case "matrix": onMatrix(); push(o.matrix); break;
      case "party": onParty(); push(o.party); break;
      case "sudo": push(o.sudo); break;
      case "uname": push(o.uname); break;
      case "clear": setLines([{ t: "sys", text: tr.welcome[0] }, { t: "sys", text: tr.welcome[1] }]); setInput(""); beep(); return;
      default: push(`${tr.notFound} ${name}. ${tr.notFoundHint}`);
    }
    if (cmd) setHist((h) => [...h, cmd]); setHi(-1); setInput(""); setLines((l) => [...l, ...out]); beep();
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") run(input);
    else if (e.key === "ArrowUp") { e.preventDefault(); if (!hist.length) return; const ni = hi === -1 ? hist.length - 1 : Math.max(0, hi - 1); setHi(ni); setInput(hist[ni]); }
    else if (e.key === "ArrowDown") { e.preventDefault(); if (hi === -1) return; const ni = hi + 1; if (ni >= hist.length) { setHi(-1); setInput(""); } else { setHi(ni); setInput(hist[ni]); } }
  };

  return <section id="terminal" className="relative py-20 md:py-32 scroll-mt-20 border-y border-slate-900/10"><div className="mx-auto max-w-5xl px-5 md:px-8"><div className="flex flex-wrap items-end justify-between gap-6 mb-12"><SectionHead num="05" label={tr.label} title={tr.title} /><p className="font-term text-[11px] tracking-[0.25em] text-slate-500 max-w-xs text-right hidden sm:block">{tr.side1}<br /><span className="text-sky-600">{tr.side2}</span></p></div><Reveal delay={120}><div className="border border-slate-900/20 bg-slate-900/95 shadow-[0_35px_90px_-25px_rgba(15,42,66,0.55)] scanlines" onClick={() => inputRef.current?.focus()} data-hover><div className="flex items-center justify-between border-b border-white/10 px-5 py-3"><div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-sky-400" /><span className="w-3 h-3 rounded-full bg-white/25" /><span className="w-3 h-3 rounded-full bg-sky-600" /></div><p className="font-term text-[11px] text-slate-400 tracking-[0.2em] hidden sm:block">abror@xorazm: ~/portfolio</p><p className="font-term text-[10px] text-sky-300 tracking-[0.2em] flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-sky-300 animate-pulse" />ONLINE</p></div><div ref={bodyRef} className="h-72 md:h-80 overflow-y-auto px-5 py-4 font-term text-[12.5px] md:text-[13px] leading-6">{lines.map((l, i) => <p key={i} className={l.t === "in" ? "text-slate-100 whitespace-pre-wrap break-words" : l.t === "sys" ? "text-slate-400 whitespace-pre-wrap break-words" : "text-sky-300/90 whitespace-pre-wrap break-words"}>{l.t === "in" && <span className="text-sky-400">abror@xorazm:~$ </span>}{l.text}</p>)}<div className="flex items-center gap-2"><span className="text-sky-400 shrink-0">abror@xorazm:~$</span><input ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={onKey} spellCheck={false} autoCapitalize="off" autoComplete="off" aria-label={tr.ariaInput} className="flex-1 bg-transparent outline-none text-slate-100 caret-sky-400 font-term text-base md:text-sm" /></div></div></div></Reveal><Reveal delay={220}><div className="mt-6 flex flex-wrap items-center gap-2"><span className="font-term text-[10px] tracking-[0.25em] text-slate-500 mr-2">{tr.testLabel}</span>{HINTS.map((h) => <button key={h} onClick={() => run(h)} data-hover className="font-term text-[11px] px-3 py-2 sm:py-1.5 min-h-11 sm:min-h-9 border border-slate-900/15 text-slate-900/70 hover:border-sky-700 hover:text-sky-700 hover:-translate-y-0.5 transition-all duration-300">{h}</button>)}</div></Reveal></div></section>;
}
