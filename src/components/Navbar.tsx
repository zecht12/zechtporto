"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { hero, profile, projects } from "@/content";
import { STAGE_QUERY } from "./gsap";

const links = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export function Navbar({ step, hidden }: { step: number; hidden: boolean }) {
  const [menu, setMenu] = useState(false);
  const [past, setPast] = useState(false);
  const theme = !past && step > 0 ? projects[step - 1] : hero;

  // Turn solid once the sections after the monitor reach the top.
  useEffect(() => {
    const target = document.getElementById("after-projects");
    if (!target) return;
    const onScroll = () => setPast(target.getBoundingClientRect().top <= 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    setMenu(false);
    const stage = window.matchMedia(STAGE_QUERY).matches;
    if (id === "projects") {
      const el = document.getElementById(stage ? "projects" : "project-list");
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY + (stage ? window.innerHeight : 0);
      window.scrollTo({ top, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const items = links.map((link) => (
    <li key={link.id}>
      <a href={`#${link.id}`} onClick={(e) => go(e, link.id)} className="block py-2 font-medium hover:underline">
        {link.label}
      </a>
    </li>
  ));

  return (
    <header
      inert={hidden}
      className={`fixed inset-x-0 top-0 z-40 bg-navy text-cream transition-opacity duration-300 ${
        past ? "" : "stage:bg-transparent stage:text-(--nav-fg)"
      } ${hidden ? "pointer-events-none opacity-0" : ""}`}
      style={{ "--nav-fg": theme.fg, "--nav-bg": theme.bg } as React.CSSProperties}
    >
      <nav aria-label="Main" className="flex items-center justify-between gap-3 px-5 py-3 lg:px-10 lg:py-5">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="font-display flex items-center gap-2 text-2xl font-black uppercase"
        >
          <Image src={profile.logo} alt="" width={36} height={36} className="rounded-full" />
          <span className="max-[359px]:sr-only">{profile.brand}</span>
        </a>
        <ul className="hidden gap-8 md:flex">{items}</ul>
        <div className="flex items-center gap-2">
          <a
            href={profile.cv}
            download={profile.cvFileName}
            className={`rounded-full bg-cream px-4 py-2 text-sm font-semibold whitespace-nowrap text-navy ${
              past ? "" : "stage:bg-(--nav-fg) stage:text-(--nav-bg)"
            }`}
          >
            Download CV
          </a>
          <button
            type="button"
            onClick={() => setMenu((open) => !open)}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            className="rounded-full border border-current px-4 py-2 text-sm font-semibold md:hidden"
          >
            Menu
          </button>
        </div>
      </nav>
      <ul id="mobile-menu" hidden={!menu} className="border-t border-cream/20 bg-navy px-5 py-2 text-cream md:hidden">
        {items}
      </ul>
    </header>
  );
}
