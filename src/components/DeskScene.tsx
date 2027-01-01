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
      // --mtop (phones): where the monitor starts; the desk, name and photo hang from it.
      className="pointer-events-none absolute inset-0 text-cream [--desk:min(46vw,calc((100svh-19rem)*1.7778))] [--floor:24svh] md:portrait:[--desk:74vw] md:portrait:[--floor:32svh] max-md:[--desk:min(92vw,calc((100svh-18rem)*1.7778))] max-md:[--mtop:calc(4.5rem+17vw)]"
    >
      <div
        data-desk="surface"
        className="absolute inset-x-0 bottom-[calc(100svh-100lvh)] h-[calc(var(--floor)+100lvh-100svh)] border-t border-cream/15 bg-[#090e24] max-md:top-[calc(var(--mtop)+var(--desk)*0.7-1rem)] max-md:h-auto"
      />
      <div data-desk="disc" aria-hidden className="absolute -right-[10svh] bottom-[calc(var(--disc)/-2)] size-(--disc) rounded-full bg-orange [--disc:min(96svh,58vw)] md:portrait:[--disc:52svh] max-md:-right-[54vw] max-md:[--disc:104vw] [@media(max-width:767px)_and_(max-aspect-ratio:1/2)]:-right-[24vw]" />

      <div
        data-desk="monitor"
        className="pointer-events-auto absolute bottom-[calc(var(--floor)-1rem)] left-[calc(39%-var(--desk)/2)] w-(--desk) md:portrait:left-[calc(46%-var(--desk)/2)] max-md:top-(--mtop) max-md:bottom-auto max-md:left-[calc(50%-var(--desk)/2)]"
      >
        <div className="intro-rise">
          <TopMonitor onEnter={onEnter} />
        </div>
      </div>

      <div
        data-desk="person"
        className="absolute -right-[3vw] bottom-[calc(100svh-100lvh)] h-[calc(72svh+100lvh-100svh)] md:portrait:-right-[8vw] md:portrait:h-[38svh] max-md:-right-[9vw] max-md:h-[calc(min(76vw,100svh-var(--mtop)-var(--desk)*0.7+2rem)+100lvh-100svh)]"
      >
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

      <div data-desk="name" className="absolute bottom-7 left-6 lg:left-10 max-md:top-[calc(var(--mtop)+var(--desk)*0.7+1rem)] max-md:bottom-auto max-md:left-5">
        <p className="font-display text-[clamp(2rem,4.4vw,4.5rem)] leading-[0.88] font-black uppercase max-md:text-[clamp(1.75rem,9vw,2.5rem)]">
          {profile.nameLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <p className="mt-3 font-medium lg:text-lg max-md:mt-2 max-md:text-sm max-[359px]:max-w-32 max-[359px]:leading-tight">{profile.role}</p>
      </div>

      <p data-desk="hint" className="absolute bottom-[calc(var(--floor)/2-2rem)] left-[39%] -translate-x-1/2 text-center font-medium whitespace-nowrap md:portrait:bottom-[calc(var(--floor)-4.5rem)] md:portrait:left-[46%] max-md:top-[calc(var(--mtop)+var(--desk)*0.7+7.5rem)] max-md:bottom-auto max-md:left-5 max-md:translate-x-0 max-md:text-left max-md:text-xs">
        <span className="pointer-coarse:hidden">{hero.hint}</span>
        <span className="hidden pointer-coarse:inline">{hero.hintTouch}</span>
        <span aria-hidden className="float mx-auto mt-2 block size-3 rotate-45 border-r-2 border-b-2 border-current max-md:ml-1" />
      </p>
    </div>
  );
});
