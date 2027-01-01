"use client";

import { useState } from "react";
import { contact, profile } from "@/content";
import { FitTitle } from "./FitTitle";

/** The clipboard API needs HTTPS; the fallback covers previews on a local network. */
async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.append(area);
    area.select();
    const done = document.execCommand("copy");
    area.remove();
    return done;
  }
}

const external = { target: "_blank", rel: "noreferrer" };
const row = "flex flex-col gap-1 py-5 md:flex-row md:items-center md:justify-between md:gap-6";
const value = "font-display text-3xl font-extrabold break-all md:text-5xl";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    if (!(await copy(contact.email.value))) return;
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="flex min-h-svh flex-col justify-center bg-orange px-5 pt-24 pb-12 text-navy">
      <div className="mx-auto w-full max-w-6xl">
        <h2 id="contact-title">
          <span className="sr-only">Get in touch</span>
          <span aria-hidden className="block text-center">
            <FitTitle text={contact.title} />
          </span>
        </h2>

        <ul className="mt-8 divide-y-2 divide-navy/20 border-y-2 border-navy/20">
          <li className={row}>
            <span className="font-medium">{contact.phone.label}</span>
            <a href={contact.phone.href} {...external} className={`${value} hover:underline`}>
              {contact.phone.value}
            </a>
          </li>
          <li className={row}>
            <span className="font-medium">{contact.email.label}</span>
            <span className="flex flex-wrap items-center gap-4">
              <a href={contact.email.href} className={`${value} hover:underline`}>
                {contact.email.value}
              </a>
              <button type="button" onClick={copyEmail} className="rounded-full border-2 border-current px-4 py-1.5 text-sm font-semibold">
                {copied ? "Copied" : "Copy"}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied" : ""}
              </span>
            </span>
          </li>
          {contact.links.map((link) => (
            <li key={link.label} className={row}>
              <span className="font-medium">{link.label}</span>
              <a href={link.href} {...external} className={`${value} hover:underline`}>
                {link.value}
              </a>
            </li>
          ))}
          <li className={row}>
            <span className="font-medium">{contact.location.label}</span>
            <span className="text-lg font-medium md:text-2xl">{contact.location.value}</span>
          </li>
        </ul>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={profile.cv} download={profile.cvFileName} className="rounded-full bg-navy px-7 py-3 font-semibold text-cream">
            Download CV
          </a>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="rounded-full border-2 border-current px-7 py-3 font-semibold"
          >
            Back to top
          </button>
        </div>
      </div>
    </section>
  );
}
