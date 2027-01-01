import Image from "next/image";
import { siCloudinary, siFlutter, siNextdotjs, siPostgresql, siPrisma, siSupabase, siTypescript } from "simple-icons";
import { hero, projects, type Project } from "@/content";

export const SCREEN_SIZES = "(min-width: 768px) 60vw, 92vw";
/** Both opening layouts ask for the photo at the same size, so it is fetched once. */
export const PHOTO_SIZES = "(min-width: 768px) 50vw, 72vw";

/** Stack entries without a published icon show their first letter. */
const ICONS: Record<string, string> = {
  "Next.js": siNextdotjs.path,
  TypeScript: siTypescript.path,
  Prisma: siPrisma.path,
  PostgreSQL: siPostgresql.path,
  Cloudinary: siCloudinary.path,
  Flutter: siFlutter.path,
  Supabase: siSupabase.path,
};

/** Where each of the three windows sits, in percent of the screen. */
const WINDOWS = [
  { left: 4, top: 17, width: 62 },
  { left: 69, top: 17, width: 27 },
  { left: 69, top: 52, width: 27 },
];
const main = WINDOWS[0];

/** Scaling the whole desktop by this, around this point, makes the first window fill the screen. */
export const ZOOM = {
  scale: 100 / main.width,
  origin: `${(100 * main.left) / (100 - main.width)}% ${(100 * main.top) / (100 - main.width)}%`,
};

/** The opening screen: a desktop with the top three projects open. */
export function TopProjects() {
  return (
    <span className="absolute inset-0 block bg-[#18234d] text-left text-cream">
      <span data-desk="collage" className="absolute inset-0 block" style={{ transformOrigin: ZOOM.origin }}>
        <span data-desk="caption" className="font-display absolute top-[5%] left-[4%] text-[max(4cqw,13px)] leading-none font-black uppercase">
          {hero.screenTitle}
        </span>
        {projects.slice(0, WINDOWS.length).map((project, i) => {
          const spot = WINDOWS[i];
          return (
            <span key={project.id}>
              <span
                className="@container absolute block aspect-video overflow-hidden rounded-[0.6cqw] bg-navy shadow-[0_1.4cqw_3cqw_rgb(0_0_0/0.45)]"
                style={{ left: `${spot.left}%`, top: `${spot.top}%`, width: `${spot.width}%` }}
              >
                <ProjectScreen project={project} eager />
              </span>
              {/* A window is 16:9 inside a 16:9 screen, so its height in percent equals its width. */}
              <span
                data-desk="caption"
                className="absolute truncate text-[max(2.3cqw,9.5px)] font-semibold"
                style={{ left: `${spot.left}%`, top: `${spot.top + spot.width + 1.5}%`, width: `${spot.width}%` }}
              >
                {project.giantTitle}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

/** The project's screenshot, or a title card until there is one. */
export function ProjectScreen({
  project,
  src = project.screen,
  eager = false,
}: {
  project: Project;
  src?: string;
  eager?: boolean;
}) {
  if (!src) {
    return (
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-[5cqw] bg-navy px-[6cqw] text-center text-cream">
        <span className="font-display text-[9cqw] leading-[0.9] font-black uppercase">{project.name}</span>
        <span className="flex flex-wrap justify-center gap-[4cqw]">
          {project.stack.map((item) => (
            <span key={item} className="flex min-w-[10cqw] flex-col items-center gap-[1.5cqw] text-[2.2cqw]">
              {ICONS[item] ? (
                <svg aria-hidden viewBox="0 0 24 24" className="size-[6cqw] fill-current">
                  <path d={ICONS[item]} />
                </svg>
              ) : (
                <span aria-hidden className="font-display grid size-[6cqw] place-items-center rounded-full border border-current text-[3.6cqw] font-black">
                  {item[0]}
                </span>
              )}
              {item}
            </span>
          ))}
        </span>
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={SCREEN_SIZES}
      loading={eager ? "eager" : "lazy"}
      className="object-cover object-top"
    />
  );
}
