"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { hero, profile, projects } from "@/content";
import { TopMonitor } from "./DeskScene";
import { Gallery, ProjectDetail } from "./Detail";
import { FitTitle } from "./FitTitle";
import { gsap, STAGE_QUERY, useGSAP } from "./gsap";
import { useIsStage } from "./hooks";
import { Monitor } from "./Monitor";
import { PHOTO_SIZES, ProjectScreen, ZOOM } from "./Screens";

const pad = (n: number) => String(n).padStart(2, "0");

/** The list layout with motion allowed: scrolling still zooms the opening monitor. */
const LIST_MOTION =
  "(max-width: 767px) and (prefers-reduced-motion: no-preference), (max-height: 539px) and (prefers-reduced-motion: no-preference)";

type Props = {
  openId: string | null;
  onOpen: (id: string) => void;
  onClose: () => void;
};

/** Phones, short windows and reduced motion: a plain vertical list, no pinning. */
export function ListView({ openId, onOpen, onClose }: Props) {
  const isStage = useIsStage();
  const opened = !isStage && openId !== null;
  const [shown, setShown] = useState<{ id: string | null; shot: number }>({ id: null, shot: 0 });
  const back = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const saved = useRef<{ y: number; id: string } | null>(null);
  const intro = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(LIST_MOTION, () => {
        const zoom = gsap.timeline({
          defaults: { ease: "none", duration: 1 },
          scrollTrigger: { trigger: intro.current, start: "top top", end: "+=45%", scrub: true },
        });
        zoom
          .to('[data-desk="monitor"]', { scale: 1.06 }, 0)
          .to('[data-desk="collage"]', { scale: ZOOM.scale }, 0)
          .to('[data-desk="caption"]', { opacity: 0, duration: 0.4 }, 0)
          .to('[data-desk="person"]', { xPercent: 45, autoAlpha: 0 }, 0);
      });
    },
    { scope: intro },
  );

  const enter = () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("project-list")?.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
    document.querySelector<HTMLButtonElement>(`[data-open-project="${projects[0].id}"]`)?.focus({ preventScroll: true });
  };

  // Remember the last project so the overlay keeps its content while it fades out.
  if (openId && shown.id !== openId) setShown({ id: openId, shot: 0 });
  const project = projects.find((p) => p.id === shown.id);

  useEffect(() => {
    if (window.matchMedia(STAGE_QUERY).matches) return;
    const root = document.documentElement;
    if (openId) {
      saved.current = { y: window.scrollY, id: openId };
      root.classList.add("is-locked");
      overlay.current?.scrollTo(0, 0);
      back.current?.focus({ preventScroll: true });
    } else if (saved.current) {
      const { y, id } = saved.current;
      saved.current = null;
      root.classList.remove("is-locked");
      window.scrollTo({ top: y, behavior: "instant" });
      document.querySelector<HTMLButtonElement>(`[data-open-project="${id}"]`)?.focus({ preventScroll: true });
      setShown((s) => ({ ...s, shot: 0 }));
    }
  }, [openId]);

  return (
    <div className="stage:hidden">
      <div inert={opened}>
        <section ref={intro} className="relative flex min-h-svh flex-col overflow-hidden px-5 pt-24 text-cream" style={{ background: hero.bg }}>
          <h1 className="sr-only">Gilang Prima Ertansyah, Full Stack Web Developer</h1>
          <div aria-hidden className="text-center" style={{ color: hero.titleColor }}>
            <FitTitle text={hero.giantTitle} />
          </div>
          <div className="mx-auto grid w-full max-w-[min(64rem,104svh)] flex-1 grid-cols-1 content-between md:grid-cols-[1.4fr_1fr] md:grid-rows-[auto_1fr]">
            <div data-desk="monitor" className="relative z-10 -mt-[4vw] md:mt-0">
              <div className="intro-rise">
                <TopMonitor onEnter={enter} />
              </div>
            </div>
            <div className="mt-6 md:col-start-1">
              <p className="text-center font-medium">{hero.hint}</p>
              <p className="font-display mt-6 text-[clamp(2.25rem,11vw,4rem)] leading-[0.88] font-black uppercase">
                {profile.nameLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p className="mt-3 font-medium">{profile.role}</p>
            </div>
            {/* Looks up towards the monitor. */}
            <div data-desk="person" className="relative -mr-5 mt-3 ml-auto w-[min(72vw,24rem)] self-end md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:w-full">
              <span aria-hidden className="absolute -right-[20%] -bottom-[55%] aspect-square w-[120%] rounded-full bg-orange" />
              <Image
                src={profile.photo}
                alt=""
                width={900}
                height={889}
                sizes={PHOTO_SIZES}
                loading="eager"
                fetchPriority="high"
                className="intro-person relative block h-auto w-full"
              />
            </div>
          </div>
        </section>

        <div id="project-list">
          {projects.map((p, i) => (
            <section key={p.id} aria-labelledby={`list-${p.id}`} className="overflow-hidden px-5 py-14" style={{ background: p.bg, color: p.fg }}>
              <h2 id={`list-${p.id}`} className="text-center">
                <span className="sr-only">{p.name}</span>
                <span aria-hidden className="block">
                  <FitTitle text={p.giantTitle} />
                </span>
              </h2>
              <div className="relative mx-auto -mt-[3vw] max-w-2xl">
                <Monitor>
                  <button
                    type="button"
                    data-open-project={p.id}
                    onClick={() => onOpen(p.id)}
                    aria-label={`View details for ${p.name}`}
                    className="screen-button absolute inset-0 block"
                  >
                    <ProjectScreen project={p} />
                  </button>
                </Monitor>
              </div>
              <div className="mx-auto max-w-2xl">
                <ul aria-label="Technologies" className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
                  {p.labels.map((label) => (
                    <li key={label} className="rounded-full border border-current/45 px-3 py-1">
                      {label}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-center leading-snug">{p.tagline}</p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="font-display text-2xl font-extrabold">
                    {pad(i + 1)} / {pad(projects.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpen(p.id)}
                    className="rounded-full px-6 py-3 font-semibold"
                    style={{ background: p.fg, color: p.bg }}
                  >
                    View details
                  </button>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <div
        ref={overlay}
        role="dialog"
        aria-modal="true"
        aria-labelledby="list-detail-title"
        inert={!opened}
        className={`fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-cream text-navy transition-opacity duration-300 ${
          opened ? "" : "pointer-events-none opacity-0"
        }`}
      >
        {project && (
          <>
            <div className="sticky top-0 z-10 bg-cream px-5 py-3">
              <button ref={back} type="button" onClick={onClose} className="rounded-full border-2 border-current px-5 py-2 font-semibold">
                ← Back
              </button>
            </div>
            <div className="mx-auto max-w-2xl px-5 pb-16">
              <Monitor>
                <ProjectScreen project={project} src={project.gallery[shown.shot]?.src} eager={opened} />
              </Monitor>
              <div className="mt-6 mb-8">
                <Gallery project={project} selected={shown.shot} onSelect={(shot) => setShown({ id: project.id, shot })} />
              </div>
              <ProjectDetail project={project} headingId="list-detail-title" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
