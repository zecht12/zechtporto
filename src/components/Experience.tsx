"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { career, profile, type Commit } from "@/content";
import { gsap, ScrollTrigger, useGSAP } from "./gsap";

const COLORS = { education: "#8FB8FF", "atmi-igi": "#FF7A1A", freelance: "#5FD3B3", "your-project": "#F7F4EE" };
/** Lane positions inside a 120-unit wide graph column. */
const X = { education: 16, main: 50, side: 78, freelance: 106 };
/** Height of the part of a row where branches fork and merge. */
const FORK = 40;

type Color = keyof typeof COLORS;
type Line = { d: string; color: Color; faint?: boolean; dashed?: boolean };
type Lane = { x: number; color: Color; faint?: boolean };
type Dot = { x: number; color: Color; ring?: boolean };
type Row = { key: string; date: string; top: Line[]; below: Lane[]; dots: Dot[]; content: React.ReactNode };

const straight = (x: number, color: Color, faint?: boolean): Line => ({ d: `M${x} 0V${FORK}`, color, faint });
const edu: Lane = { x: X.education, color: "education" };
const main: Lane = { x: X.main, color: "atmi-igi" };
const company: Lane = { ...main, faint: true };
const side: Lane = { x: X.side, color: "atmi-igi" };
const free: Lane = { x: X.freelance, color: "freelance" };
const pass = (lane: Lane) => straight(lane.x, lane.color, lane.faint);

function CommitCard({ commit }: { commit: Commit }) {
  return (
    <article className="rounded-2xl border border-cream/15 bg-cream/5 p-5 md:p-6">
      <p className="font-mono text-sm" style={{ color: COLORS[commit.branch] }}>
        {commit.branch}
        {commit.message && <span className="block text-cream/80">{commit.message}</span>}
      </p>
      <h3 className="font-display mt-2 text-3xl leading-none font-extrabold uppercase md:text-4xl">{commit.title}</h3>
      <p className="mt-2 font-medium">{commit.place}</p>
      <p className="font-mono text-sm text-cream/75">{commit.period}</p>
      {commit.points.length > 0 && (
        <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm leading-snug marker:text-cream/50 md:text-base">
          {commit.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {commit.stats && (
        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-cream/15 pt-4">
          {commit.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-sm text-cream/75">{stat.label}</dt>
              <dd className="font-display text-5xl font-black tabular-nums" style={{ color: COLORS[commit.branch] }}>
                <span aria-hidden>
                  <span data-count={stat.value}>{stat.value}</span>
                  {stat.suffix}
                </span>
                <span className="sr-only">
                  {stat.value}
                  {stat.suffix}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

const { enrol, intern, freelance, fulltime } = career.commits;

const rows: Row[] = [
  {
    key: "enrol",
    date: enrol.date,
    top: [],
    below: [edu],
    dots: [{ x: X.education, color: "education" }],
    content: <CommitCard commit={enrol} />,
  },
  {
    key: "intern",
    date: intern.date,
    top: [
      pass(edu),
      { d: `M${X.education} 0C${X.education} 16 ${X.main} 8 ${X.main} 24V${FORK}`, color: "atmi-igi", faint: true },
      { d: `M${X.main} 24C${X.main} 34 ${X.side} 30 ${X.side} ${FORK}`, color: "atmi-igi" },
    ],
    below: [edu, company, side],
    dots: [{ x: X.side, color: "atmi-igi" }],
    content: <CommitCard commit={intern} />,
  },
  {
    key: "freelance",
    date: freelance.date,
    top: [
      pass(edu),
      pass(company),
      pass(side),
      { d: `M${X.education} 0C${X.education} 28 ${X.freelance} 10 ${X.freelance} ${FORK}`, color: "freelance" },
    ],
    below: [edu, company, side, free],
    dots: [{ x: X.freelance, color: "freelance" }],
    content: <CommitCard commit={freelance} />,
  },
  {
    key: "fulltime",
    date: fulltime.date,
    top: [
      pass(edu),
      pass(company),
      { d: `M${X.side} 0C${X.side} 24 ${X.main} 16 ${X.main} ${FORK}`, color: "atmi-igi" },
      pass(free),
    ],
    below: [edu, main, free],
    dots: [{ x: X.main, color: "atmi-igi", ring: true }],
    content: <CommitCard commit={fulltime} />,
  },
  {
    key: "degree",
    date: career.educationEnd.date,
    top: [pass(edu), pass(main), pass(free)],
    below: [main, free],
    dots: [{ x: X.education, color: "education", ring: true }],
    content: <p className="pt-7 font-mono text-sm text-cream/75">{career.educationEnd.text}</p>,
  },
  {
    key: "head",
    date: "Now",
    top: [
      pass(main),
      pass(free),
      { d: `M${X.main} 0C${X.main} 24 ${X.education} 16 ${X.education} ${FORK}`, color: "your-project", dashed: true },
    ],
    below: [],
    dots: [
      { x: X.main, color: "atmi-igi" },
      { x: X.freelance, color: "freelance" },
      { x: X.education, color: "your-project", ring: true },
    ],
    content: (
      <div className="pt-3">
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-block rounded-xl bg-orange px-5 py-4 font-mono text-sm font-bold text-navy md:text-lg"
        >
          {career.checkout}
        </a>
        <p className="mt-3 text-cream/80">{career.checkoutNote}</p>
      </div>
    ),
  },
];

const stroke = (line: { color: Color; faint?: boolean; dashed?: boolean }) => ({
  stroke: COLORS[line.color],
  strokeWidth: 3,
  strokeOpacity: line.faint ? 0.4 : 1,
  strokeDasharray: line.dashed ? "6 5" : undefined,
  fill: "none",
  vectorEffect: "non-scaling-stroke" as const,
});

function Graph({ row }: { row: Row }) {
  return (
    <div aria-hidden className="relative">
      {/* Counter-moving wrappers reveal the lines using transforms only. */}
      <div data-clip className="absolute inset-0 overflow-hidden">
        <div data-clip-inner className="flex h-full flex-col">
          <svg viewBox={`0 0 120 ${FORK}`} preserveAspectRatio="none" height={FORK} className="w-full shrink-0">
            {row.top.map((line) => (
              <path key={line.d} d={line.d} {...stroke(line)} />
            ))}
          </svg>
          <div className="relative flex-1">
            <svg viewBox="0 0 120 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
              {row.below.map((lane) => (
                <path key={lane.x} d={`M${lane.x} 0V100`} {...stroke(lane)} />
              ))}
            </svg>
          </div>
        </div>
      </div>
      {row.dots.map((dot) => (
        <span
          key={dot.x}
          data-dot
          className="absolute block size-3.5 rounded-full border-[3px]"
          style={{
            left: `calc(${(dot.x / 120) * 100}% - 7px)`,
            top: FORK - 7,
            borderColor: COLORS[dot.color],
            background: dot.ring ? "var(--color-navy)" : COLORS[dot.color],
            boxShadow: `0 0 0 5px ${COLORS[dot.color]}33`,
          }}
        />
      ))}
    </div>
  );
}

export function Experience() {
  const root = useRef<HTMLElement>(null);

  // Font swaps move everything below, so measure again once they are in.
  useEffect(() => {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-row]").forEach((row) => {
          const range = () => ({ trigger: row, start: "top 75%", end: "bottom 75%", scrub: true });
          gsap.fromTo(row.querySelector("[data-clip]"), { yPercent: -100 }, { yPercent: 0, ease: "none", scrollTrigger: range() });
          gsap.fromTo(row.querySelector("[data-clip-inner]"), { yPercent: 100 }, { yPercent: 0, ease: "none", scrollTrigger: range() });

          const card = row.querySelector("[data-card]");
          const lit = gsap
            .timeline({ paused: true })
            .fromTo(row.querySelectorAll("[data-dot]"), { scale: 0.5, opacity: 0.3 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" })
            .fromTo(card, { x: 28, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 0.05);

          const count = () =>
            row.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
              const value = { n: 0 };
              gsap.to(value, {
                n: Number(el.dataset.count),
                duration: 1.2,
                ease: "power1.out",
                onUpdate: () => {
                  el.textContent = String(Math.round(value.n));
                },
              });
            });

          ScrollTrigger.create({
            trigger: row,
            start: "top 75%",
            onEnter: () => {
              lit.play();
              count();
            },
            onLeaveBack: () => lit.reverse(),
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="experience" aria-labelledby="experience-title" className="overflow-hidden bg-navy px-5 pt-20 pb-24 text-cream md:pt-28">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col-reverse gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="experience-title" className="font-mono text-[clamp(1.6rem,7.6vw,3.75rem)] leading-tight font-bold">
              {career.command}
            </h2>
            <p className="mt-3 max-w-md text-cream/80">{career.intro}</p>
          </div>
          <figure className="flex items-center gap-4">
            <Image src={profile.portrait} alt={`Portrait of ${profile.name}`} width={96} height={96} className="size-24 rounded-2xl object-cover" />
            <figcaption className="text-sm">
              <span className="block text-base font-semibold">{profile.name}</span>
              {profile.role}
              <span className="block text-cream/75">{profile.location}</span>
            </figcaption>
          </figure>
        </div>

        <ol className="mt-14">
          {rows.map((row) => (
            <li key={row.key} data-row className="grid grid-cols-[4rem_1fr] gap-x-3 md:grid-cols-[5.5rem_8rem_1fr] md:gap-x-5">
              <p className="hidden pt-[1.9rem] text-right font-mono text-sm text-cream/75 md:block">{row.date}</p>
              <Graph row={row} />
              <div data-card className="min-w-0 pb-10">
                {row.content}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
