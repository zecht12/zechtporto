import Image from "next/image";
import { forwardRef } from "react";
import { hero, profile } from "@/content";
import { Monitor } from "./Monitor";
import { PHOTO_SIZES, TopProjects } from "./Screens";

/** The screen switching on, once, when the page opens. */
export function PowerOn() {
  return (
    <>
      <span aria-hidden className="intro-shade pointer-events-none absolute inset-0 bg-black" />
      <span aria-hidden className="intro-line pointer-events-none absolute inset-x-0 top-1/2 h-px bg-cream shadow-[0_0_18px_4px_rgb(247_244_238/0.7)]" />
    </>
  );
}

/** The top-projects monitor; the whole screen is one button. */
export function TopMonitor({ onEnter }: { onEnter: () => void }) {
  return (
    <Monitor>
      <span aria-hidden className="absolute inset-0 block">
        <TopProjects />
      </span>
      <button type="button" onClick={onEnter} aria-label={hero.enterLabel} className="screen-button absolute inset-0 block" />
      <PowerOn />
    </Monitor>
  );
}

/**
 * The opening scene on large screens: the photo on the right, looking across the desk at the monitor.
 * Stage animates the parts marked data-desk to zoom into the monitor.
 */
export const DeskScene = forwardRef<HTMLDivElement, { onEnter: () => void }>(function DeskScene({ onEnter }, ref) {
  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 text-cream [--desk:min(46vw,calc((100svh-19rem)*1.7778))] [--floor:24svh] portrait:[--desk:74vw] portrait:[--floor:32svh]"
    >
      <div data-desk="surface" className="absolute inset-x-0 bottom-0 h-(--floor) border-t border-cream/15 bg-[#090e24]" />
      <div data-desk="disc" aria-hidden className="absolute -right-[10svh] bottom-[calc(var(--disc)/-2)] size-(--disc) rounded-full bg-orange [--disc:min(96svh,58vw)] portrait:[--disc:52svh]" />

      <div
        data-desk="monitor"
        className="pointer-events-auto absolute bottom-[calc(var(--floor)-1rem)] left-[calc(39%-var(--desk)/2)] w-(--desk) portrait:left-[calc(46%-var(--desk)/2)]"
      >
        <div className="intro-rise">
          <TopMonitor onEnter={onEnter} />
        </div>
      </div>

      <div data-desk="person" className="absolute -right-[3vw] bottom-0 h-[72svh] portrait:-right-[8vw] portrait:h-[38svh]">
        <Image
          src={profile.photo}
          alt=""
          width={900}
          height={889}
          sizes={PHOTO_SIZES}
          loading="eager"
          fetchPriority="high"
          className="intro-person h-full w-auto max-w-none drop-shadow-[-16px_8px_24px_rgb(0_0_0/0.35)]"
        />
      </div>

      <div data-desk="name" className="absolute bottom-7 left-6 lg:left-10">
        <p className="font-display text-[clamp(2rem,4.4vw,4.5rem)] leading-[0.88] font-black uppercase">
          {profile.nameLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-3 font-medium lg:text-lg">{profile.role}</p>
      </div>

      <p data-desk="hint" className="absolute bottom-[calc(var(--floor)/2-2rem)] left-[39%] -translate-x-1/2 text-center font-medium whitespace-nowrap portrait:bottom-[calc(var(--floor)-4.5rem)] portrait:left-[46%]">
        {hero.hint}
        <span aria-hidden className="float mx-auto mt-2 block size-3 rotate-45 border-r-2 border-b-2 border-current" />
      </p>
    </div>
  );
});
