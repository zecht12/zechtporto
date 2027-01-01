import { ticker } from "@/content";

/** The running band between the projects and the experience section. */
export function Ticker() {
  return (
    <div className="overflow-hidden bg-navy py-14">
      <div className="-mx-4 -rotate-2 bg-cream py-4 text-navy">
        <div className="marquee flex w-max">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} aria-label={copy ? undefined : "Technologies"} className="flex shrink-0">
              {ticker.map((item) => (
                <li key={item} className="font-display flex items-center gap-8 pr-8 text-3xl font-black uppercase md:text-5xl">
                  {item}
                  <span aria-hidden className="size-2.5 rounded-full bg-orange" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
