"use client";

import { ArrowRight, Check, Copy, FileText, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon, Reveal } from "./ui";

export function Contact() {
  const [copied, setCopied] = useState(false);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  const links = [
    { icon: <Mail className="size-4" />, label: profile.email, href: `mailto:${profile.email}` },
    { icon: <Phone className="size-4" />, label: profile.phone, href: profile.phoneHref },
    { icon: <LinkedinIcon />, label: "LinkedIn", href: profile.linkedin },
    { icon: <GithubIcon />, label: "GitHub", href: profile.github },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal>
        <div className="panel overflow-hidden">
          <div className="grid lg:grid-cols-[1.2fr_1fr]">
            <div className="relative overflow-hidden border-b-[3px] border-ink p-6 sm:p-10 lg:border-r-[3px] lg:border-b-0">
              <div aria-hidden className="speed-lines absolute inset-0 opacity-[0.08]" />
              <p className="relative mb-3 inline-block bg-ink px-3 py-1 text-sm font-black tracking-widest text-paper">
                NEXT EPISODE <span className="ml-1 text-red">次回予告</span>
              </p>
              <h2 className="relative font-display text-4xl leading-[1.05] sm:text-5xl">
                Ready for the
                <br />
                next chapter?
              </h2>
              <div className="bubble-box tail-bl relative mt-8 max-w-md px-6 py-4">
                <p className="font-bold">
                  I&apos;m open to software engineering and quant roles, and interesting projects. Drop me a message!
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-3 p-6 sm:p-10">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group flex items-center gap-3 border-2 border-ink bg-white px-4 py-3 font-bold transition-colors hover:bg-ink hover:text-paper"
                >
                  {l.icon}
                  <span className="truncate">{l.label}</span>
                  <ArrowRight className="ml-auto size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </a>
              ))}
              <div className="mt-2 flex flex-wrap gap-3">
                <button onClick={copyEmail} className="ink-btn px-4 py-2 text-sm">
                  {copied ? <Check className="size-4 text-red" /> : <Copy className="size-4" />}
                  {copied ? "Copied!" : "Copy email"}
                </button>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="ink-btn bg-red px-4 py-2 text-sm text-white">
                  <FileText className="size-4" /> Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <footer className="mt-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="relative inline-flex items-center gap-3 font-display text-xl">
          To be continued
          <span className="inline-flex h-9 items-center bg-ink pr-5 pl-3 text-paper [clip-path:polygon(0_0,85%_0,100%_50%,85%_100%,0_100%)]">
            →
          </span>
        </p>
        <p className="text-sm font-bold text-ink-faint">
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>
      </footer>
    </section>
  );
}
