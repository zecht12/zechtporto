import Image from "next/image";
import type { Project } from "@/content";

export function ProjectDetail({ project, headingId }: { project: Project; headingId: string }) {
  return (
    <div className="space-y-7">
      <div>
        <h2 id={headingId} className="font-display text-4xl leading-[0.95] font-black text-balance uppercase lg:text-5xl">
          {project.name}
        </h2>
        <p className="mt-4 max-w-prose leading-relaxed">{project.summary}</p>
      </div>
      <div>
        <h3 className="font-semibold">My role</h3>
        <p className="mt-1">{project.role}</p>
      </div>
      {project.features.length > 0 && (
        <div>
          <h3 className="font-semibold">Key features</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-snug marker:text-orange">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <h3 className="font-semibold">Stack</h3>
        <ul className="mt-2 flex flex-wrap gap-2 text-sm">
          {project.stack.map((item) => (
            <li key={item} className="rounded-full border border-navy/25 px-3 py-1">
              {item}
            </li>
          ))}
        </ul>
      </div>
      {project.note && <p className="max-w-prose text-navy/75">{project.note}</p>}
      {project.link && (
        <a
          href={project.link.href}
          target="_blank"
          rel="noreferrer"
          className="inline-block rounded-full bg-navy px-6 py-3 font-semibold text-cream"
        >
          {project.link.label}
        </a>
      )}
    </div>
  );
}

export function Gallery({
  project,
  selected,
  onSelect,
}: {
  project: Project;
  selected: number;
  onSelect: (index: number) => void;
}) {
  if (project.gallery.length < 2) return null;
  return (
    <ul className="flex flex-wrap justify-center gap-3">
      {project.gallery.map((shot, index) => (
        <li key={shot.src}>
          <button
            type="button"
            onClick={() => onSelect(index)}
            aria-pressed={selected === index}
            aria-label={`Show ${shot.label}`}
            title={shot.label}
            className={`relative block aspect-video w-18 overflow-hidden rounded-md border-2 bg-black sm:w-20 lg:w-28 ${
              selected === index ? "border-current" : "border-transparent opacity-70 hover:opacity-100"
            }`}
          >
            <Image src={shot.src} alt="" fill sizes="112px" className="object-cover object-top" />
          </button>
        </li>
      ))}
    </ul>
  );
}
