import Link from "next/link";
import { BlurFade } from "@/components/blur-fade";
import { WordReveal } from "@/components/word-reveal";
import { Marquee } from "@/components/marquee";

const projects = [
  {
    no: "01",
    title: "SZD Labs",
    role: "Founder",
    stack: ["claude", "knowledge bases", "ai infra"],
    status: "active",
    href: "https://szdlabs.io",
    body: "Enterprise AI consulting practice. We don't start with technology — we start with your business. A proprietary Use Case Analysis Framework finds where AI actually moves the needle, then designs and ships the systems to prove it.",
  },
  {
    no: "02",
    title: "Claude-Code-n8n-Rest-API",
    role: "Author",
    stack: ["claude code", "n8n", "rest"],
    status: "open source",
    href: "https://github.com/MaxyMeanderings/Claude-Code-n8n-Rest-API",
    body: "REST API integration connecting Claude Code with n8n workflows for AI-driven automation across the personal stack.",
  },
  {
    no: "03",
    title: "yt-transcript-generator",
    role: "Author",
    stack: ["python", "mit"],
    status: "open source",
    href: "https://github.com/MaxyMeanderings/yt-transcript-generator",
    body: "Python utility for generating clean transcripts from YouTube videos. Small, sharp, useful.",
  },
];

const tickerItems = [
  "currently shipping aurora",
  "writing on the personal layer",
  "organizing claude events in atl",
  "building with claude code",
  "ai that serves people, not platforms",
];

const contacts = [
  {
    label: "github",
    value: "MaxyMeanderings",
    href: "https://github.com/MaxyMeanderings",
  },
  {
    label: "linkedin",
    value: "tyler-sztuka-283937123",
    href: "https://www.linkedin.com/in/tyler-sztuka-283937123",
  },
  {
    label: "email",
    value: "tyler@szdlabs.io",
    href: "mailto:tyler@szdlabs.io",
  },
  {
    label: "youtube",
    value: "@TylerSztuka",
    href: "https://www.youtube.com/@TylerSztuka",
  },
];

export default function Home() {
  return (
    <main className="relative">
      {/* HERO ─────────────────────────────────────────── */}
      <section className="relative flex min-h-[100svh] flex-col justify-between px-6 pt-10 pb-12 sm:px-10 md:px-16 lg:px-24">
        <header className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <BlurFade delay={0.05}>
            <span>SZD · 01</span>
          </BlurFade>
          <BlurFade delay={0.1}>
            <span className="hidden sm:inline">
              ATL · 33.749° N, 84.388° W
            </span>
          </BlurFade>
          <BlurFade delay={0.15}>
            <span>aurora /// 2026</span>
          </BlurFade>
        </header>

        <div className="flex flex-1 flex-col justify-center pt-16 sm:pt-24">
          <BlurFade delay={0.25} yOffset={20}>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-phosphor">
              ── transmission begins
            </p>
          </BlurFade>

          <h1 className="mt-6 font-display italic leading-[0.85] text-[18vw] sm:text-[14vw] md:text-[12vw] lg:text-[11vw]">
            <BlurFade delay={0.35} yOffset={28}>
              <span className="aurora-text inline-block">Tyler</span>
            </BlurFade>
            <BlurFade delay={0.55} yOffset={28}>
              <span className="aurora-text block">Sztuka</span>
            </BlurFade>
          </h1>

          <BlurFade delay={0.85}>
            <p className="mt-10 max-w-3xl font-mono text-sm uppercase tracking-[0.25em] text-cream/85 sm:text-base">
              AI infrastructure that serves people,
              <span className="text-phosphor"> not platforms.</span>
            </p>
          </BlurFade>

          <BlurFade delay={1.0}>
            <p className="mt-4 max-w-2xl font-mono text-[11px] uppercase tracking-[0.25em] text-muted sm:text-xs">
              founder · szd labs &nbsp;//&nbsp; claude community ambassador
              &nbsp;//&nbsp; atlanta, ga
            </p>
          </BlurFade>
        </div>

        <BlurFade delay={1.2}>
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted">
            <span className="text-phosphor">↓ scroll to read</span>
            <span className="hidden sm:inline">est. read · 4 min</span>
            <span>I · II · III</span>
          </div>
        </BlurFade>
      </section>

      {/* I. WORK ──────────────────────────────────────── */}
      <section className="relative px-6 pt-24 pb-12 sm:px-10 md:px-16 lg:px-24">
        <ChapterMark numeral="I." label="work" />

        <div className="mt-16 space-y-24">
          {/* Project 01 — feature block, two columns */}
          <BlurFade>
            <article className="group grid gap-10 md:grid-cols-12 md:gap-12">
              <aside className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted md:col-span-4">
                <MetaRow k="project" v={projects[0].no} />
                <MetaRow k="role" v={projects[0].role} />
                <MetaRow k="stack" v={projects[0].stack.join(" · ")} />
                <MetaRow k="status" v={projects[0].status} accent />
                <div className="mt-8">
                  <Link
                    href={projects[0].href}
                    target="_blank"
                    rel="noreferrer"
                    className="arrow-link sweep text-phosphor"
                  >
                    visit szdlabs.io
                    <span className="arrow">↗</span>
                  </Link>
                </div>
              </aside>
              <div className="md:col-span-8">
                <h3 className="font-display text-5xl italic leading-[0.95] sm:text-6xl md:text-7xl">
                  {projects[0].title}
                </h3>
                <p className="mt-6 max-w-xl font-mono text-sm leading-7 text-cream/80">
                  {projects[0].body}
                </p>
              </div>
            </article>
          </BlurFade>

          {/* Project 02 — offset left */}
          <BlurFade>
            <article className="group md:max-w-[62%]">
              <ProjectCompact p={projects[1]} />
            </article>
          </BlurFade>

          {/* Project 03 — offset right */}
          <BlurFade>
            <article className="group md:ml-auto md:max-w-[62%]">
              <ProjectCompact p={projects[2]} />
            </article>
          </BlurFade>
        </div>
      </section>

      {/* MARQUEE TICKER ───────────────────────────────── */}
      <section className="relative my-12 border-y border-rule/70 py-5">
        <Marquee>
          {tickerItems.map((t, i) => (
            <span
              key={i}
              className="mx-10 font-mono text-[11px] uppercase tracking-[0.3em] text-muted"
            >
              {t}
              <span className="ml-10 text-phosphor">·</span>
            </span>
          ))}
        </Marquee>
      </section>

      {/* II. INDEX (about) ───────────────────────────── */}
      <section className="relative px-6 pt-24 pb-12 sm:px-10 md:px-16 lg:px-24">
        <ChapterMark numeral="II." label="index" />

        <div className="mt-16 grid gap-16 md:grid-cols-12 md:gap-20">
          <div className="md:col-span-7">
            <WordReveal
              text="I'm Tyler Sztuka, founder of SZD Labs and a Claude Community Ambassador based in Atlanta, GA. I build AI infrastructure that serves people, not platforms — using a proprietary Use Case Analysis Framework to find where AI actually moves the needle, then designing and implementing the systems to prove it."
              className="font-display text-3xl leading-snug sm:text-4xl md:text-[2.6rem]"
            />
            <div className="mt-10">
              <WordReveal
                text="I publish Aurora, a newsletter on applying AI to the personal layer, and I organize Claude Code community events in Atlanta. The work I care about most lives at the seam between business needs and personal sovereignty."
                className="font-display text-3xl leading-snug sm:text-4xl md:text-[2.6rem]"
              />
            </div>
          </div>

          <BlurFade className="md:col-span-5">
            <div className="border-t border-rule/70 pt-2 font-mono text-xs uppercase tracking-[0.18em]">
              <SpecRow k="index" v="01" />
              <SpecRow k="location" v="atl" />
              <SpecRow k="role" v="founder, szd labs" />
              <SpecRow k="ambassador" v="claude community" />
              <SpecRow k="now" v="aurora newsletter" />
              <SpecRow k="stack" v="claude · python · next.js" />
              <SpecRow k="education" v="bba, univ. of tennessee" />
              <SpecRow k="status" v="open to collaboration" accent />
            </div>
          </BlurFade>
        </div>

        {/* Aurora newsletter callout */}
        <BlurFade>
          <div className="mt-24 flex flex-col items-start gap-3 border-t border-rule/70 pt-10 md:flex-row md:items-end md:justify-between">
            <p className="font-display text-3xl italic leading-tight sm:text-4xl">
              <span className="aurora-text">Aurora</span>
              <span className="text-cream"> — applying AI to the personal layer.</span>
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
              newsletter · in progress
            </span>
          </div>
        </BlurFade>
      </section>

      {/* III. TRANSMISSION (contact) ─────────────────── */}
      <section className="relative px-6 pt-24 pb-32 sm:px-10 md:px-16 lg:px-24">
        <ChapterMark numeral="III." label="transmission" />

        <BlurFade>
          <div className="mt-16 border border-rule/70 bg-ink-elevated/60 p-6 font-mono text-sm sm:p-10">
            <div className="flex items-center justify-between border-b border-rule/70 pb-4 text-[11px] uppercase tracking-[0.25em] text-muted">
              <span className="text-phosphor">transmission</span>
              <span>[ atl · 2026 ]</span>
            </div>

            <ul className="mt-6 space-y-4">
              {contacts.map((c) => (
                <li key={c.label} className="group flex items-baseline gap-4">
                  <span className="w-28 shrink-0 text-[11px] uppercase tracking-[0.25em] text-muted">
                    {c.label.padEnd(9, " ")} /
                  </span>
                  <Link
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                    className="arrow-link sweep break-all text-cream hover:text-phosphor"
                  >
                    {c.value}
                    <span className="arrow text-phosphor">↗</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-rule/70 pt-4 text-[11px] uppercase tracking-[0.25em] text-muted">
              end of transmission
              <span className="caret" aria-hidden />
            </div>
          </div>
        </BlurFade>

        <footer className="mt-16 flex flex-col items-start justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted sm:flex-row">
          <span>© 2026 tyler sztuka · szd labs</span>
          <span>built with claude code · deployed on vercel</span>
        </footer>
      </section>
    </main>
  );
}

/* ── helpers ────────────────────────────────────────── */

function ChapterMark({ numeral, label }: { numeral: string; label: string }) {
  return (
    <BlurFade>
      <div className="flex items-end gap-6">
        <span className="font-display text-6xl italic text-phosphor sm:text-7xl">
          {numeral}
        </span>
        <span className="pb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
          {label}
        </span>
        <div className="hairline mb-4 flex-1" />
      </div>
    </BlurFade>
  );
}

function MetaRow({
  k,
  v,
  accent,
}: {
  k: string;
  v: string;
  accent?: boolean;
}) {
  return (
    <div className="flex gap-3 border-b border-rule/60 py-2">
      <span className="w-20 shrink-0 text-muted">{k}</span>
      <span className={accent ? "text-phosphor" : "text-cream"}>/ {v}</span>
    </div>
  );
}

function SpecRow({
  k,
  v,
  accent,
}: {
  k: string;
  v: string;
  accent?: boolean;
}) {
  return (
    <div className="flex items-baseline gap-3 border-b border-rule/60 py-3">
      <span className="w-32 shrink-0 text-muted">{k}</span>
      <span className={accent ? "text-phosphor" : "text-cream"}>/ {v}</span>
    </div>
  );
}

type Project = (typeof projects)[number];

function ProjectCompact({ p }: { p: Project }) {
  return (
    <Link
      href={p.href}
      target="_blank"
      rel="noreferrer"
      className="block focus:outline-none"
    >
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span>project / {p.no}</span>
        <span className="text-phosphor">·</span>
        <span>{p.status}</span>
      </div>
      <h3 className="mt-3 font-display text-4xl italic leading-tight sm:text-5xl">
        <span className="sweep">{p.title}</span>
        <span className="ml-3 inline-block text-phosphor align-middle text-2xl">↗</span>
      </h3>
      <p className="mt-4 max-w-xl font-mono text-sm leading-7 text-cream/80">
        {p.body}
      </p>
      <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        stack / {p.stack.join(" · ")}
      </div>
    </Link>
  );
}
