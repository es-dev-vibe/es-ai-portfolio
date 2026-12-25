import { createContext, useContext, useEffect, useState, type FormEvent, type MouseEvent } from "react";
import emailjs from "@emailjs/browser";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, X } from "lucide-react";
import {
  abilities,
  nav,
  projects,
  stackGroups,
  type Project,
  type Visual,
} from "./content";
import { LOCALE_KEY, messages, projectCopy, readLocale, type Locale } from "./i18n";

const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void }>({
  locale: "ru",
  setLocale: () => {},
});

function useLocale() {
  return useContext(LocaleContext);
}

function Visual({ kind }: { kind: Visual }) {
  const { locale } = useLocale();
  const v = messages[locale].preview;
  if (kind === "agent") {
    return (
      <div className="viz viz-agent grid min-h-44 grid-cols-1 gap-2 p-3 sm:min-h-48 sm:grid-cols-[7.5rem_1fr]">
        <div className="hidden flex-col gap-1.5 rounded-lg border border-line/80 bg-bg/55 p-2 sm:flex">
          <p className="font-mono text-xs text-emerald">Lumen Desk</p>
          <div className="rounded-md border border-emerald/40 bg-emerald/10 px-2 py-1.5">
            <p className="truncate text-xs font-medium">{v.cardPay}</p>
            <p className="font-mono text-xs text-emerald">{v.aiReady}</p>
          </div>
          <div className="rounded-md border border-line/80 px-2 py-1.5 text-xs text-muted">{v.apiAccess}</div>
          <p className="mt-auto font-mono text-xs text-faint">{v.liveProto}</p>
        </div>
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold">{v.ticket}</p>
              <p className="truncate font-mono text-xs text-muted">Анна Соколова · Northwind</p>
            </div>
            <span className="shrink-0 rounded-full border border-emerald/40 px-2 py-0.5 font-mono text-xs text-emerald">
              Grok
            </span>
          </div>
          <p className="rounded-lg rounded-bl-sm border border-line bg-bg/60 px-2 py-1.5 text-xs leading-snug text-muted">
            {v.client}
          </p>
          <p className="rounded-lg rounded-br-sm border border-emerald/35 bg-emerald/10 px-2 py-1.5 text-xs leading-snug">
            {v.reply}
          </p>
          <div className="mt-auto flex gap-1.5">
            <span className="rounded-md bg-emerald px-2 py-1 font-mono text-xs text-ink">{v.send}</span>
            <span className="rounded-md border border-line px-2 py-1 font-mono text-xs text-muted">{v.edit}</span>
          </div>
        </div>
      </div>
    );
  }
  if (kind === "rag") {
    return (
      <div className="viz viz-rag flex min-h-44 flex-col gap-1.5 p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-xs text-emerald">Архив</p>
          <span className="font-mono text-xs text-faint">{v.docs}</span>
        </div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="text-muted">{v.apiKey}</span>
          <span className="rounded border border-line px-1.5 py-0.5 font-mono text-xs text-faint">{v.demo}</span>
        </div>
        <div className="flex gap-1 font-mono text-xs">
          <span className="rounded-md border border-emerald/40 bg-emerald/10 px-2 py-0.5 text-emerald">{v.corpus}</span>
          <span className="rounded-md border border-line px-2 py-0.5 text-muted">{v.answer}</span>
          <span className="rounded-md border border-line px-2 py-0.5 text-muted">{v.quotes}</span>
        </div>
        <div className="rounded-lg border border-dashed border-line px-2 py-1.5 text-xs text-muted">
          {v.upload}
        </div>
        <div className="flex gap-1">
          <div className="flex-1 rounded-lg border border-line bg-bg/60 px-2 py-1 text-xs text-muted">
            {v.question}
          </div>
          <span className="rounded-md bg-emerald px-2 py-1 font-mono text-xs text-ink">{v.find}</span>
        </div>
        <p className="rounded-lg border border-emerald/35 bg-emerald/10 px-2 py-1 text-xs leading-snug">
          {v.citation}
        </p>
      </div>
    );
  }
  if (kind === "land") {
    return (
      <div className="viz viz-land relative min-h-44 overflow-hidden rounded-lg bg-bg">
        <img
          src="/projects/vitrina-og.jpg"
          alt={v.formaAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/20 to-transparent" />
        <div className="absolute bottom-2 left-2 right-2">
          <p className="font-mono text-xs text-emerald">FORMA</p>
          <p className="truncate text-xs font-medium text-fg">{v.formaLine}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="viz viz-ops flex aspect-video w-full flex-col gap-1.5 p-2 text-white sm:gap-2 sm:p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.14em] sm:text-xs">КОНТРОЛЬ</p>
          <p className="truncate text-[9px] text-sky-200/80 sm:text-[10px]">{v.kontrolSub}</p>
        </div>
        <span className="grid size-6 shrink-0 place-items-center rounded-md bg-sky-400/20 text-sky-300 ring-1 ring-sky-300/40">
          <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
            <path d="M3 8.5 6.2 12 13 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-12 gap-1.5">
        <div className="col-span-5 grid grid-cols-2 gap-1">
          {[
            ["24", v.kpi[0], "text-sky-200"],
            ["8", v.kpi[1], "text-emerald-300"],
            ["12", v.kpi[2], "text-cyan-200"],
            ["4", v.kpi[3], "text-orange-300"],
          ].map(([value, label, color]) => (
            <div key={label} className="rounded-lg bg-white/10 px-1.5 py-1 ring-1 ring-white/10">
              <p className={`text-sm font-semibold leading-none sm:text-base ${color}`}>{value}</p>
              <p className="mt-0.5 truncate text-[8px] text-slate-300 sm:text-[10px]">{label}</p>
            </div>
          ))}
        </div>
        <div className="col-span-3 flex flex-col items-center justify-center rounded-lg bg-white/10 px-1 ring-1 ring-white/10">
          <p className="text-[8px] text-slate-300 sm:text-[10px]">{v.statuses}</p>
          <svg viewBox="0 0 36 36" className="size-10 sm:size-12" aria-hidden="true">
            <circle cx="18" cy="18" r="14" fill="none" stroke="#1e293b" strokeWidth="4" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#34d399" strokeWidth="4" strokeDasharray="29.3 58.7" strokeDashoffset="0" transform="rotate(-90 18 18)" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#38bdf8" strokeWidth="4" strokeDasharray="44 44" strokeDashoffset="-29.3" transform="rotate(-90 18 18)" />
            <circle cx="18" cy="18" r="14" fill="none" stroke="#fb923c" strokeWidth="4" strokeDasharray="14.7 73.3" strokeDashoffset="-73.3" transform="rotate(-90 18 18)" />
          </svg>
          <p className="text-[8px] text-slate-400">8 · 12 · 4</p>
        </div>
        <div className="col-span-4 flex flex-col rounded-lg bg-white/10 px-1.5 py-1 ring-1 ring-white/10">
          <p className="text-[8px] text-slate-300 sm:text-[10px]">{v.trend}</p>
          <div className="mt-1 flex flex-1 items-end gap-1">
            {[
              ["h-[30%]", "bg-sky-900"],
              ["h-[45%]", "bg-sky-700"],
              ["h-[38%]", "bg-cyan-600"],
              ["h-[62%]", "bg-sky-400"],
              ["h-[55%]", "bg-violet-400"],
              ["h-[80%]", "bg-emerald-400"],
            ].map(([height, color], index) => (
              <span key={index} className={`w-full rounded-sm ${height} ${color}`} />
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-1.5">
        <div className="col-span-4 flex flex-col justify-center gap-0.5 rounded-lg bg-white/10 px-1.5 py-1 ring-1 ring-white/10">
          <p className="text-[8px] text-slate-300 sm:text-[10px]">{v.deadlines}</p>
          {[
            ["4", v.due[0], "bg-orange-400"],
            ["2", v.due[1], "bg-amber-300"],
            ["5", v.due[2], "bg-cyan-300"],
          ].map(([count, label, color]) => (
            <div key={label} className="flex items-center gap-1 text-[8px] sm:text-[10px]">
              <span className={`size-1.5 rounded-full ${color}`} />
              <span className="w-3 font-semibold">{count}</span>
              <span className="truncate text-slate-300">{label}</span>
            </div>
          ))}
        </div>
        <div className="col-span-5 rounded-lg bg-white/10 px-1.5 py-1 ring-1 ring-white/10">
          <div className="grid grid-cols-[1fr_auto_auto] gap-x-1 text-[8px] text-slate-400 sm:text-[9px]">
            <span>{v.colTask}</span>
            <span>{v.colDue}</span>
            <span>{v.colStatus}</span>
          </div>
          {[
            [v.row1[0], v.row1[1], v.row1[2], "text-orange-300"],
            [v.row2[0], v.row2[1], v.row2[2], "text-sky-300"],
          ].map(([task, due, status, color]) => (
            <div key={task} className="mt-0.5 grid grid-cols-[1fr_auto_auto] items-center gap-x-1 text-[8px] sm:text-[10px]">
              <span className="truncate">{task}</span>
              <span className="text-slate-400">{due}</span>
              <span className={color}>{status}</span>
            </div>
          ))}
        </div>
        <div className="col-span-3 flex flex-col justify-center gap-0.5 rounded-lg bg-white/10 px-1.5 py-1 ring-1 ring-white/10">
          <p className="text-[8px] text-slate-300 sm:text-[10px]">{v.priority}</p>
          {[
            ["5", v.levels[0], "bg-orange-400"],
            ["11", v.levels[1], "bg-violet-400"],
            ["8", v.levels[2], "bg-emerald-400"],
          ].map(([count, label, color]) => (
            <div key={label} className="flex items-center gap-1 text-[8px] sm:text-[10px]">
              <span className={`size-1.5 rounded-full ${color}`} />
              <span className="font-semibold">{count}</span>
              <span className="truncate text-slate-300">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function openDemo(event: MouseEvent<HTMLAnchorElement>, fallback?: string) {
  if (!fallback || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  const primary = event.currentTarget.href;
  event.preventDefault();
  const tab = window.open("about:blank", "_blank");
  let settled = false;
  const go = (url: string) => {
    if (settled) return;
    settled = true;
    if (tab && !tab.closed) {
      tab.location.replace(url);
      tab.opener = null;
    } else {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };
  const timer = window.setTimeout(() => go(fallback), 4000);
  fetch(primary, { mode: "no-cors", cache: "no-store" })
    .then(() => go(primary))
    .catch(() => go(fallback))
    .finally(() => window.clearTimeout(timer));
}

function spanClass(span: Project["span"]) {
  if (span === "feature") return "md:col-span-2 lg:col-span-4";
  if (span === "side") return "lg:col-span-2";
  return "lg:col-span-3";
}

export function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [locale, setLocaleState] = useState<Locale>("ru");
  const project = projects.find((item) => item.id === openId) ?? null;
  const t = messages[locale];

  useEffect(() => {
    const saved = readLocale();
    setLocaleState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.pageTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t.pageDescription);
  }, [locale, t.pageDescription, t.pageTitle]);

  function setLocale(next: Locale) {
    setLocaleState(next);
    window.localStorage.setItem(LOCALE_KEY, next);
  }

  useEffect(() => {
    const nodes = nav
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <LocaleContext.Provider value={{ locale, setLocale }}>
    <div className="stage">
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-bg/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <a href="#top" className="text-sm font-medium tracking-tight text-fg sm:text-base">
            {t.name}
          </a>
          <nav className="mx-auto hidden items-center gap-4 xl:gap-6 lg:flex" aria-label={t.navLabel}>
            {nav.map((item, index) => (
              <a
                key={item.id}
                href={item.href}
                data-active={active === item.id}
                className="nav-link text-sm"
              >
                {t.nav[index]}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted xl:inline-flex">
              <span className="pulse-dot size-1.5 rounded-full bg-emerald" />
              Open to work
            </span>
            <a href="#contact" className="btn-accent tap inline-flex h-11 items-center px-4 text-sm">
              {t.discuss}<span className="hidden sm:inline">{"\u00A0"}{t.discussRest.trim()}</span>
            </a>
            <div className="inline-flex h-9 items-center rounded-full border border-line bg-surface p-0.5 font-mono text-xs" role="group" aria-label={t.langLabel}>
              {(["ru", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={locale === code}
                  onClick={() => setLocale(code)}
                  className={`tap h-8 rounded-full px-2.5 uppercase ${locale === code ? "bg-emerald text-ink" : "text-muted"}`}
                >
                  {code}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="btn-ghost tap inline-flex size-11 items-center justify-center lg:hidden"
              aria-expanded={menu}
              aria-label={menu ? t.menuClose : t.menuOpen}
              onClick={() => setMenu((value) => !value)}
            >
              {menu ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {menu && (
          <div className="border-t border-line bg-bg/95 px-4 py-4 lg:hidden">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted">
              <span className="pulse-dot size-1.5 rounded-full bg-emerald" />
              Open to work
            </div>
            <div className="flex flex-col">
              {nav.map((item, index) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="flex h-12 items-center border-b border-line text-base text-fg last:border-0"
                  onClick={() => setMenu(false)}
                >
                  {t.nav[index]}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-6xl px-4 pb-4 pt-16 sm:px-6">
        <section className="pt-3 pb-2">
          <p className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-emerald">
            AI-assisted Developer | Vibe Coder
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl lg:leading-[1.05]">
            {t.heroTitle}
            <span className="text-gradient">{t.heroAccent}</span>
          </h1>
          <p className="mt-4 max-w-xl text-base text-muted sm:text-lg">{t.heroLead}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-accent tap inline-flex h-12 items-center justify-center px-5 text-sm">
              {t.viewProjects}
            </a>
          </div>
        </section>

        <section id="approach" className="scroll-mt-24 py-8">
          <p className="font-mono text-xs tracking-widest text-emerald">{t.kickerApproach}</p>
          <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">{t.approachTitle}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.abilities.map(([title, text], index) => (
              <article key={abilities[index].index} className="panel panel-hover p-5">
                <p className="font-mono text-xs text-violet">{abilities[index].index}</p>
                <h3 className="mt-3 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="audience" className="scroll-mt-24 py-8">
          <p className="font-mono text-xs tracking-widest text-emerald">{t.kickerAudience}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t.audienceTitle}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {t.audience.map((group) => (
              <article key={group.title} className="panel panel-hover p-5">
                <h3 className="text-lg font-semibold">{group.title}</h3>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="border-l-2 border-emerald/50 pl-3 text-sm text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 py-8">
          <p className="font-mono text-xs tracking-widest text-emerald">{t.kickerProjects}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t.projectsTitle}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            {projects.map((item) => {
              const copy = projectCopy[locale][item.id as keyof typeof projectCopy.ru];
              return (
              <article
                key={item.id}
                className={`panel panel-hover flex flex-col p-4 text-left ${spanClass(item.span)}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(item.id)}
                  className="tap flex flex-col text-left"
                >
                  <Visual kind={item.visual} />
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      {"eyebrow" in copy ? (
                        <p className="mt-1 font-mono text-xs tracking-wide text-emerald">{copy.eyebrow}</p>
                      ) : null}
                      <p className={`mt-1 font-mono text-xs ${item.status === "live" ? "text-emerald" : "text-violet"}`}>
                        {item.status === "live" ? t.published : t.wip}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-faint" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{copy.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
                <div className="mt-4 flex gap-3 font-mono text-xs text-emerald">
                  <button type="button" onClick={() => setOpenId(item.id)} className="tap">
                    {t.more}
                  </button>
                  {item.demo ? (
                    <a
                      href={item.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="tap"
                      onClick={(event) => openDemo(event, item.demoFallback)}
                    >
                      {t.demo}
                    </a>
                  ) : (
                    <span className="text-faint">{t.wip}</span>
                  )}
                </div>
              </article>
              );
            })}
          </div>
        </section>

        <section id="stack" className="scroll-mt-24 py-8">
          <p className="font-mono text-xs tracking-widest text-emerald">{t.kickerStack}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t.stackTitle}</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {stackGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-mono text-xs tracking-widest text-violet">{group.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <li
                      key={`${group.title}-${tool}`}
                      className="rounded-xl border border-line bg-surface px-3 py-2 font-mono text-sm text-fg"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 pt-8 pb-2">
          <div className="panel relative overflow-hidden p-6 sm:p-10">
            <p className="font-mono text-xs tracking-widest text-emerald">{t.kickerContact}</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.contactTitle}
            </h2>
            <p className="mt-3 max-w-xl text-muted">{t.contactLead}</p>
            <div className="relative mt-6">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-5 text-center font-mono text-xs text-faint sm:px-6">
          {t.name} · AI-assisted Developer | Vibe Coder · 2026
        </div>
      </footer>

      <Dialog.Root open={project !== null} onOpenChange={(open) => !open && setOpenId(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-bg/75 backdrop-blur-sm" />
          <Dialog.Content className="dialog-in panel fixed top-1/2 left-1/2 z-50 max-h-[86vh] w-11/12 max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto p-5 shadow-glow sm:p-7">
            {project && (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Dialog.Description className="font-mono text-xs text-emerald">
                      {project.status === "live" ? t.modalLive : t.modalWip}
                    </Dialog.Description>
                    <Dialog.Title className="mt-1 text-2xl font-semibold">{project.title}</Dialog.Title>
                  </div>
                  <Dialog.Close className="btn-ghost tap inline-flex size-11 items-center justify-center" aria-label={t.close}>
                    <X className="size-4" />
                  </Dialog.Close>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-6 space-y-5">
                  <div>
                    <h3 className="font-mono text-xs text-violet">{t.task}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg">{projectCopy[locale][project.id as keyof typeof projectCopy.ru].task}</p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs text-violet">{t.solution}</h3>
                    <ul className="mt-2 space-y-2 text-sm leading-relaxed text-muted">
                      {projectCopy[locale][project.id as keyof typeof projectCopy.ru].solution.map((line) => (
                        <li key={line} className="border-l-2 border-emerald/60 pl-3 text-fg">
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-line bg-bg p-4">
                    <h3 className="font-mono text-xs text-emerald">{t.result}</h3>
                    <p className="mt-2 text-sm leading-relaxed">{projectCopy[locale][project.id as keyof typeof projectCopy.ru].result}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-accent tap inline-flex h-11 items-center justify-center gap-2 px-4 text-sm"
                      onClick={(event) => openDemo(event, project.demoFallback)}
                    >
                      {t.openDemo}
                    </a>
                  ) : null}
                  <Dialog.Close className="btn-ghost tap inline-flex h-11 items-center justify-center px-4 text-sm">
                    {t.close}
                  </Dialog.Close>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
    </LocaleContext.Provider>
  );
}

function ContactForm() {
  const { locale } = useLocale();
  const f = messages[locale].form;
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [brief, setBrief] = useState("");
  const [error, setError] = useState<"" | "name" | "contact" | "brief" | "send">("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const errorText = error
    ? { name: f.nameError, contact: f.contactError, brief: f.briefError, send: f.sendError }[error]
    : "";

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (sending) return;
    if (name.trim().length < 2) {
      setError("name");
      return;
    }
    if (contact.trim().length < 3) {
      setError("contact");
      return;
    }
    if (brief.trim().length < 8) {
      setError("brief");
      return;
    }
    setError("");
    setSending(true);
    try {
      await emailjs.send(
        "service_ilnbpu8",
        "template_b6pockl",
        {
          from_name: name.trim(),
          reply_to: contact.trim(),
          message: brief.trim(),
        },
        { publicKey: "8AmcDNra11j4eBOb7" },
      );
      setName("");
      setContact("");
      setBrief("");
      setSent(true);
    } catch {
      setError("send");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald/40 bg-bg p-5" role="status">
        <p className="font-mono text-xs text-emerald">{f.sentKicker}</p>
        <h3 className="mt-2 text-xl font-semibold">{f.sentTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{f.sentText}</p>
        <div className="mt-4">
          <button
            type="button"
            className="btn-ghost tap h-11 px-4 text-sm"
            onClick={() => setSent(false)}
          >
            {f.again}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm text-muted">
        {f.name}
        <input
          className="field"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={f.namePlaceholder}
          disabled={sending}
        />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">
        {f.contact}
        <input
          className="field"
          name="contact"
          autoComplete="email"
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          placeholder={f.contactPlaceholder}
          disabled={sending}
        />
      </label>
      <label className="grid gap-1.5 text-sm text-muted">
        {f.brief}
        <textarea
          className="field min-h-32 resize-y"
          name="brief"
          value={brief}
          onChange={(event) => setBrief(event.target.value)}
          placeholder={f.briefPlaceholder}
          disabled={sending}
        />
      </label>
      {errorText && (
        <p className="text-sm text-violet" role="alert">
          {errorText}
        </p>
      )}
      <div className="flex justify-center">
        <button type="submit" className="btn-accent tap h-12 w-full px-5 text-sm sm:w-[calc(50%-0.375rem)]" disabled={sending}>
          {sending ? f.sending : f.send}
        </button>
      </div>
    </form>
  );
}
