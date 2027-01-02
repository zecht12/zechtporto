"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import { hero, projects } from "@/content";
import { DeskScene } from "./DeskScene";
import { ProjectDetail, Gallery } from "./Detail";
import { FitTitle } from "./FitTitle";
import { gsap, ScrollTrigger, STAGE_QUERY, useGSAP } from "./gsap";
import { useIsStage } from "./hooks";
import { Monitor } from "./Monitor";
import { ProjectScreen, ZOOM } from "./Screens";

/** Step 0 is the opening screen, then one step per project. */
const STEPS = projects.length + 1;
const LABEL_SPOTS = [
  // Beside the monitor; in a row under it on upright tablets.
  "-left-[9rem] top-[30%] portrait:left-0 portrait:top-[106%]",
  "-right-[9rem] top-[42%] portrait:right-auto portrait:left-[27%] portrait:top-[106%]",
  "-left-[7.5rem] top-[62%] portrait:left-[54%] portrait:top-[106%]",
  "-right-[8rem] top-[74%] portrait:right-0 portrait:top-[106%]",
];
const pad = (n: number) => String(n).padStart(2, "0");

/** Position inside `ancestor` from layout alone, so transforms do not skew the measurement. */
function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  for (let node: HTMLElement | null = el; node && node !== ancestor; node = node.offsetParent as HTMLElement | null) {
    left += node.offsetLeft;
    top += node.offsetTop;
  }
  return { left, top, width: el.offsetWidth };
}
/**
 * Animate from where the monitor was to where the layout has just put it. Both are
 * measured on screen, so the scroll position cannot skew the start point.
 */
function glide(el: HTMLElement, from: DOMRect, opening: boolean) {
  gsap.set(el, { clearProps: "transform" });
  const to = el.getBoundingClientRect();
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top + from.height / 2 - (to.top + to.height / 2);
  const scale = from.width / to.width;
  const timeline = gsap.timeline({ onComplete: () => void gsap.set(el, { clearProps: "transform" }) });

  if (!window.matchMedia("(max-width: 767px)").matches) {
    timeline.fromTo(el, { x, y, scale }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.inOut" });
    return timeline;
  }
  // Phones: shrink, then slide up. Closing runs the other way round: down, then grow.
  const [sizeAt, moveAt] = opening ? [0, 0.22] : [0.3, 0.08];
  timeline
    .fromTo(el, { scale }, { scale: 1, duration: 0.5, ease: "power2.inOut" }, sizeAt)
    .fromTo(el, { x, y }, { x: 0, y: 0, duration: 0.6, ease: "power2.inOut" }, moveAt);
  return timeline;
}
/** The box the closed monitor is centred in. The zoom's landing copy uses the same one. */
const CLOSED_BOX = "pt-[clamp(7rem,25svh,15rem)] pb-28 max-md:pt-[7.5rem] max-md:pb-[11rem]";
const SLIDE = "absolute inset-0 block overflow-hidden transition-transform duration-700 ease-screen";

type Props = {
  step: number;
  onStep: (step: number) => void;
  openId: string | null;
  onOpen: (id: string) => void;
  onClose: () => void;
  capture: RefObject<() => void>;
};

export function Stage({ step, onStep, openId, onOpen, onClose, capture }: Props) {
  const isStage = useIsStage();
  const opened = isStage && openId !== null;
  const [shot, setShot] = useState(0);

  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const desk = useRef<HTMLDivElement>(null);
  /** An empty copy of the project monitor: where the zoom has to end. */
  const landing = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const monitor = useRef<HTMLDivElement>(null);
  const exit = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLButtonElement>(null);
  const back = useRef<HTMLButtonElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  /** Where the monitor was just before opening or closing. */
  const before = useRef<DOMRect | null>(null);
  const motion = useRef<gsap.core.Timeline | null>(null);
  const currentOpen = useRef<string | null>(null);
  const saved = useRef<{ y: number; height: number; step: number } | null>(null);

  const project = step > 0 ? projects[step - 1] : null;
  const theme = project ?? hero;

  useEffect(() => {
    capture.current = () => {
      if (monitor.current && window.matchMedia(STAGE_QUERY).matches) {
        before.current = monitor.current.getBoundingClientRect();
      }
    };
  }, [capture]);

  const scrollPositionFor = (target: number) => {
    const st = trigger.current;
    return st ? st.start + (target * (st.end - st.start)) / (STEPS - 1) : 0;
  };

  const goTo = (target: number) => {
    window.scrollTo({ top: scrollPositionFor(target), behavior: "instant" });
    ScrollTrigger.update();
    onStep(target);
  };

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(STAGE_QUERY, () => {
        const sync = (self: ScrollTrigger) => {
          if (!currentOpen.current) onStep(Math.round(self.progress * (STEPS - 1)));
        };
        trigger.current = ScrollTrigger.create({
          trigger: section.current,
          start: "top top",
          end: "bottom bottom",
          snap: {
            snapTo: 1 / (STEPS - 1),
            duration: { min: 0.2, max: 0.5 },
            delay: 0.08,
            ease: "power2.inOut",
            inertia: false,
          },
          onUpdate: sync,
          onRefresh: sync,
        });
        // The first step of the scroll zooms from the desk into the monitor.
        const part = (name: string) => desk.current!.querySelector<HTMLElement>(`[data-desk="${name}"]`)!;
        const monitorOnDesk = part("monitor");
        const travel = () => {
          const from = offsetWithin(monitorOnDesk, viewport.current!);
          const to = offsetWithin(landing.current!, viewport.current!);
          return { x: to.left - from.left, y: to.top - from.top, scale: to.width / from.width };
        };
        const zoom = gsap.timeline({
          defaults: { ease: "power1.inOut", duration: 1 },
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            // Done a little before the snap point of the first project.
            end: () => `+=${(0.92 * (section.current!.offsetHeight - window.innerHeight)) / (STEPS - 1)}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        zoom
          .fromTo(monitorOnDesk, { x: 0, y: 0, scale: 1, transformOrigin: "0 0" }, { x: () => travel().x, y: () => travel().y, scale: () => travel().scale }, 0)
          .fromTo(part("collage"), { scale: 1 }, { scale: ZOOM.scale }, 0)
          .to(desk.current!.querySelectorAll('[data-desk="caption"]'), { opacity: 0, duration: 0.4 }, 0)
          .to(part("person"), { x: () => window.innerWidth * 0.42, scale: 1.5, autoAlpha: 0, transformOrigin: "50% 100%", ease: "power1.in", duration: 0.75 }, 0)
          .to(part("name"), { x: () => -window.innerWidth * 0.2, autoAlpha: 0, duration: 0.45 }, 0)
          .to(part("disc"), { scale: 1.4, autoAlpha: 0, duration: 0.7 }, 0)
          .to(part("surface"), { yPercent: 100, autoAlpha: 0, duration: 0.7 }, 0)
          .to(part("hint"), { autoAlpha: 0, duration: 0.2 }, 0)
          // Arrived: swap in the project monitor, which now looks exactly the same.
          .set(body.current, { autoAlpha: 1 }, 1)
          .set(desk.current, { autoAlpha: 0 }, 1);

        // After the last project the monitor shrinks away upwards.
        gsap.fromTo(
          exit.current,
          { scale: 1, yPercent: 0, opacity: 1 },
          {
            scale: 0.4,
            yPercent: -30,
            opacity: 0,
            ease: "none",
            immediateRender: false,
            scrollTrigger: { trigger: section.current, start: "bottom bottom", end: "bottom 30%", scrub: true },
          },
        );
        return () => {
          trigger.current = null;
        };
      });
    },
    { scope: section },
  );

  // Open and close: the monitor glides to its new place, scroll is locked and restored.
  useGSAP(
    () => {
      if (openId === currentOpen.current) return;
      currentOpen.current = openId;
      if (!window.matchMedia(STAGE_QUERY).matches) return;
      const root = document.documentElement;

      if (openId) {
        const target = projects.findIndex((p) => p.id === openId) + 1;
        // Forward button: make sure the right project is on screen first.
        if (Math.abs(window.scrollY - scrollPositionFor(target)) > 2) goTo(target);
        saved.current = { y: window.scrollY, height: window.innerHeight, step: target };
        root.classList.add("is-locked");
        back.current?.focus({ preventScroll: true });
      } else if (saved.current) {
        const { y, height, step: from } = saved.current;
        saved.current = null;
        root.classList.remove("is-locked");
        window.scrollTo({ top: height === window.innerHeight ? y : scrollPositionFor(from), behavior: "instant" });
        onStep(from);
        screen.current?.focus({ preventScroll: true });
      }
      setShot(0);

      if (monitor.current && before.current) {
        // Kill the whole timeline: one cut off halfway would still run its clean-up.
        motion.current?.kill();
        motion.current = glide(monitor.current, before.current, openId !== null);
      }
      before.current = null;
    },
    { dependencies: [openId] },
  );

  /** Click on the desk monitor: play the zoom by scrolling to the first project. */
  const enter = () => {
    gsap.to(window, {
      scrollTo: { y: scrollPositionFor(1), autoKill: true },
      duration: 1.2,
      ease: "power2.inOut",
      onComplete: () => screen.current?.focus({ preventScroll: true }),
    });
  };

  const activate = () => {
    if (!project) return goTo(1);
    if (opened) return;
    const snapping = trigger.current?.getTween(true);
    if (snapping) snapping.kill(); // 0 when no snap is running
    goTo(step); // settle exactly on this project before remembering the position
    onOpen(project.id);
  };

  return (
    <section
      id="projects"
      ref={section}
      aria-label="Projects"
      className="stage:block relative hidden"
      style={{ height: `${STEPS * 100}svh` }}
    >
      <div
        ref={viewport}
        // Phones clip sideways only, so backgrounds can reach behind a hidden address bar.
        className={`sticky top-0 h-svh overflow-hidden [--mw:min(52vw,calc((100svh-24rem)*1.7778))] [--panel:clamp(20rem,38vw,34rem)] md:portrait:[--mw:70vw] max-md:overflow-x-clip max-md:overflow-y-visible max-md:[--mw:min(92vw,calc((100svh-18rem)*1.7778))] max-md:[--sheet:calc(8.5rem+min(60vw,34svh)*0.7)] ${
          opened ? "max-md:touch-none" : ""
        }`}
        style={{ color: theme.fg }}
      >
        <h1 className="sr-only">Gilang Prima Ertansyah, Full Stack Web Developer</h1>
        <p className="sr-only" aria-live="polite">
          {project ? `Project ${step} of ${projects.length}: ${project.name}` : ""}
        </p>

        {/* Backgrounds cross-fade, so only opacity animates. */}
        <div aria-hidden className="absolute inset-x-0 top-0 h-lvh" style={{ background: hero.bg }} />
        {projects.map((p, i) => (
          <div
            key={p.id}
            aria-hidden
            className={`absolute inset-x-0 top-0 h-lvh transition-opacity duration-700 ${step >= i + 1 ? "opacity-100" : "opacity-0"}`}
            style={{ background: p.bg }}
          />
        ))}

        {/* Giant titles behind the monitor. */}
        <div aria-hidden className={`absolute inset-x-[3vw] top-[11svh] transition-opacity duration-500 md:portrait:top-[calc((100svh+8rem-46vw)/2-13vw)] max-md:top-0 ${opened ? "opacity-0" : ""}`}>
          {[{ giantTitle: hero.giantTitle, color: hero.titleColor }, ...projects.map((p) => ({ giantTitle: p.giantTitle, color: p.fg }))].map(
            (item, i) => (
              <div
                key={item.giantTitle}
                className={`absolute inset-x-0 top-0 text-center transition-[opacity,transform] duration-600 ease-screen ${
                  i === step ? "opacity-100" : i < step ? "-translate-y-1/3 opacity-0" : "translate-y-1/3 opacity-0"
                } ${
                  i === 0
                    ? "md:portrait:-mt-[11svh] max-md:top-[4.5rem]"
                    : "max-md:top-[calc(7.5rem+(100svh-18.5rem-var(--mw)*0.7)/2-13vw)]"
                }`}
                style={{ color: item.color }}
              >
                <FitTitle text={item.giantTitle} />
              </div>
            ),
          )}
        </div>

        {/* Monitor */}
        <div
          className={`pointer-events-none absolute inset-0 flex flex-col items-center justify-center ${
            opened ? "gap-6 pt-20 pr-(--panel) pb-6 max-md:justify-start max-md:gap-3 max-md:pt-16 max-md:pr-0" : CLOSED_BOX
          }`}
        >
          <div ref={exit}>
            <div
              ref={monitor}
              className={`pointer-events-auto relative ${opened ? "w-[min(calc(var(--mw)*0.8),calc(100vw-var(--panel)-4rem))] max-md:w-[min(60vw,34svh)]" : "w-(--mw)"}`}
            >
              {/* Hidden until the zoom arrives, the desk scene is on screen instead. */}
              <div ref={body} className="invisible">
              <Monitor>
                {/* Decorative: the button on top carries the name, the text around the monitor says the rest. */}
                <span aria-hidden className="absolute inset-0 block">
                  {/* Each slide moves itself, so the current one sits at exactly 0 with no rounding gap. */}
                  {projects.map((p, i) => (
                    <span key={p.id} className={SLIDE} style={{ transform: `translateY(${(i + 1 - Math.max(step, 1)) * 100}%)` }}>
                      <ProjectScreen project={p} eager={step > 0 && Math.abs(step - (i + 1)) <= 1} />
                      {opened &&
                        step === i + 1 &&
                        p.gallery.map((g, n) => (
                          <span
                            key={g.src}
                            className={`absolute inset-0 block transition-opacity duration-300 ${n === shot ? "opacity-100" : "opacity-0"}`}
                          >
                            <ProjectScreen project={p} src={g.src} eager />
                          </span>
                        ))}
                    </span>
                  ))}
                </span>
                <button
                  ref={screen}
                  type="button"
                  onClick={activate}
                  aria-label={
                    project
                      ? `View details for ${project.name}`
                      : hero.enterLabel
                  }
                  className="screen-button absolute inset-0 block"
                />
              </Monitor>
              </div>

              {/* Technology labels */}
              {projects.map((p, i) => (
                <ul
                  key={p.id}
                  aria-label={`Technologies used in ${p.name}`}
                  aria-hidden={step !== i + 1 || opened}
                  className={`pointer-events-none absolute inset-0 transition-[opacity,transform] duration-500 max-md:top-[104%] max-md:bottom-auto max-md:flex max-md:flex-wrap max-md:justify-center max-md:gap-1.5 ${
                    step === i + 1 && !opened ? "opacity-100" : "scale-90 opacity-0"
                  } ${opened ? "max-md:duration-0" : ""}`}
                >
                  {p.labels.map((label, n) => (
                    <li key={label} className={`absolute max-md:static ${LABEL_SPOTS[n % LABEL_SPOTS.length]}`}>
                      <span
                        className="float block rounded-full border border-current/45 px-4 py-1.5 text-sm font-medium whitespace-nowrap max-md:px-3 max-md:py-1 max-md:text-xs"
                        style={{ animationDelay: `${n * -1.3}s`, background: p.bg, color: p.fg }}
                      >
                        {label}
                      </span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {opened && project && project.gallery.length > 1 && (
            <div className="pointer-events-auto animate-[fade-in_0.5s_0.3s_both] px-6 max-md:[animation-delay:0.75s]">
              <Gallery project={project} selected={shot} onSelect={setShot} />
            </div>
          )}
        </div>

        {/* Same box as the closed monitor above; only measured. */}
        <div aria-hidden className={`invisible absolute inset-0 flex flex-col items-center justify-center ${CLOSED_BOX}`}>
          <div ref={landing} className="w-(--mw)">
            <Monitor>{null}</Monitor>
          </div>
        </div>

        <DeskScene ref={desk} onEnter={enter} />

        {/* Bottom bar */}
        <div
          inert={step === 0 || opened}
          className={`absolute inset-x-0 bottom-0 grid grid-cols-[1fr_auto_1fr] items-end gap-4 px-6 pb-6 transition-opacity duration-300 lg:px-10 lg:pb-8 max-md:grid-cols-2 max-md:items-center max-md:gap-x-3 max-md:gap-y-2.5 max-md:px-5 max-md:pb-4 ${
            step === 0 || opened ? "opacity-0" : ""
          }`}
        >
          {/* On phones the two lines drop into the grid on their own. */}
          <div className="max-md:contents">
            <p className="max-w-[19rem] text-sm leading-snug lg:text-base max-md:order-1 max-md:col-span-2 max-md:max-w-none max-md:text-center">
              {project?.tagline}
            </p>
            <p className="font-display mt-2 text-2xl font-extrabold max-md:order-3 max-md:mt-0">
              {pad(Math.max(step, 1))} / {pad(projects.length)}
            </p>
          </div>
          <ul className="flex gap-1.5 lg:gap-2 max-md:order-2 max-md:col-span-2 max-md:gap-1">
            {projects.map((p, i) => (
              <li key={p.id} className="max-md:min-w-0 max-md:flex-1">
                <button
                  type="button"
                  onClick={() => goTo(i + 1)}
                  aria-label={`Show ${p.name}`}
                  aria-current={step === i + 1}
                  className={`relative block aspect-video w-10 overflow-hidden rounded-md border-2 bg-navy text-cream lg:w-14 xl:w-20 max-md:min-h-6 max-md:w-full ${
                    step === i + 1 ? "border-current" : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  {p.screen ? (
                    <Image src={p.screen} alt="" fill sizes="80px" className="object-cover object-top" />
                  ) : (
                    <span aria-hidden className="font-display absolute inset-0 grid place-items-center text-[0.65rem] font-black xl:text-sm">
                      {p.short}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={activate}
            className="justify-self-end rounded-full px-6 py-3 font-semibold whitespace-nowrap max-md:order-4 max-md:px-5 max-md:py-2.5"
            style={{ background: theme.fg, color: theme.bg }}
          >
            View details
          </button>
        </div>

        {/* Details */}
        <button
          ref={back}
          type="button"
          onClick={onClose}
          inert={!opened}
          className={`absolute top-6 left-6 rounded-full border-2 border-current px-5 py-2 font-semibold max-md:top-3 max-md:left-4 ${
            opened ? "transition-opacity delay-200 duration-300" : "opacity-0"
          }`}
        >
          ← Back
        </button>
        <aside
          inert={!opened}
          aria-labelledby="stage-detail-title"
          // A side panel on wide screens, a sheet from the bottom on phones.
          className={`absolute inset-y-0 right-0 w-(--panel) touch-pan-y overflow-y-auto overscroll-contain bg-cream p-8 text-navy shadow-[-24px_0_48px_-24px_rgb(13_21_48/0.45)] transition-[translate,visibility] duration-700 ease-screen lg:p-10 max-md:top-(--sheet) max-md:bottom-[calc(100svh-100dvh)] max-md:left-0 max-md:w-full max-md:rounded-t-3xl max-md:p-6 max-md:shadow-[0_-16px_40px_-16px_rgb(13_21_48/0.5)] ${
            opened
              ? "max-md:delay-200 max-md:duration-600"
              : "translate-x-full max-md:invisible max-md:translate-x-0 max-md:translate-y-full max-md:duration-500"
          }`}
        >
          {project && <ProjectDetail key={project.id} project={project} headingId="stage-detail-title" />}
        </aside>
      </div>
    </section>
  );
}
