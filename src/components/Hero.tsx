"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, FileText, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, GoogleLogo, LinkedinIcon } from "./ui";

const stats = [
  ["Role", "Software Engineer"],
  ["Experience", "SWE Intern, Google Cloud (Summer '26)"],
  ["Education", "B.Tech CSE, DTU '27 · CGPA 8.86"],
  ["Focus", "Full-stack products · AI agents"],
  ["Ratings", "Codeforces Expert · LeetCode Guardian · CodeChef 4★"],
  ["Location", profile.location],
];

export function Hero() {
  const reduce = useReducedMotion();
  const slam = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, scale: 1.08 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.35, delay, ease: [0.2, 1.4, 0.4, 1] as const },
        };

  return (
    <section id="top" className="mx-auto max-w-6xl px-5 pt-24 pb-16 sm:px-8 sm:pt-28">
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Panel 1: title splash */}
        <motion.div {...slam(0)} className="panel relative min-h-[460px] overflow-hidden lg:col-span-7 lg:row-span-2">
          <div aria-hidden className="focus-lines absolute inset-[-20%] opacity-[0.16]" />
          <div aria-hidden className="tone-light absolute right-0 bottom-0 h-1/2 w-2/3 [mask-image:linear-gradient(to_top_left,#000,transparent_70%)]" />

          {profile.photo ? (
            <div className="absolute right-12 bottom-0 hidden w-[42%] sm:block">
              <div className="relative aspect-[3/4] overflow-hidden border-[3px] border-b-0 border-ink bg-paper">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="size-full object-cover object-top contrast-125 grayscale"
                />
                <div aria-hidden className="tone-light absolute inset-0 mix-blend-multiply" />
              </div>
              <span aria-hidden className="sfx absolute -top-10 -left-10 -rotate-12 text-6xl">ドン!</span>
            </div>
          ) : (
            <span aria-hidden className="sfx absolute top-[38%] right-14 rotate-12 text-6xl sm:text-8xl">ドン!</span>
          )}
          <span
            aria-hidden
            className="vertical absolute top-6 right-4 font-display text-xl tracking-[0.2em] text-red sm:text-2xl"
          >
            アリハント・ジャイン
          </span>

          <div className="relative flex h-full flex-col justify-between gap-10 p-6 sm:p-10">
            <div className="bubble-box tail-bl max-w-sm px-6 py-4 text-lg font-bold sm:text-xl">
              Hi! I build full-stack products and AI agents.
            </div>
            <div>
              <p className="mb-3 inline-block bg-ink px-3 py-1 text-xs font-black tracking-[0.25em] text-paper">
                SOFTWARE ENGINEER
              </p>
              <h1 className="font-display text-[2.8rem] leading-[0.9] tracking-tight sm:text-[5.4rem]">
                ARIHANT
                <br />
                <span className="relative inline-block">
                  JAIN
                  <span aria-hidden className="absolute -bottom-2 left-0 h-3 w-full bg-red" />
                </span>
              </h1>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#experience"
                  className="ink-btn gap-2.5 py-1.5 pr-3.5 pl-2 text-sm"
                >
                  <span className="grid size-7 place-items-center rounded-full border-2 border-ink bg-white">
                    <GoogleLogo className="size-4" />
                  </span>
                  SWE Intern @ Google Cloud
                </a>
                <span className="text-sm font-bold">CS @ Delhi Technological University</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Panel 2: profile */}
        <motion.div {...slam(0.12)} className="panel overflow-hidden lg:col-span-5">
          <div className="flex items-center justify-between border-b-[3px] border-ink bg-ink px-4 py-2 text-paper">
            <span className="text-xs font-black tracking-[0.25em]">PROFILE</span>
            <span className="text-xs font-bold text-red">プロフィール</span>
          </div>
          <div className="p-4 sm:px-5">
            <dl className="space-y-1.5 text-sm">
              {stats.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[7rem_1fr] gap-2 border-b border-dashed border-ink/30 pb-1.5 last:border-0">
                  <dt className="text-[11px] font-black tracking-wider text-red uppercase">{k}</dt>
                  <dd className="font-bold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>

        {/* Panel 3: about + actions */}
        <motion.div {...slam(0.22)} className="panel p-5 lg:col-span-5">
          <p className="mb-1 text-[11px] font-black tracking-[0.25em] text-ink-faint">ABOUT</p>
          <p className="text-[17px] leading-relaxed font-medium">{profile.intro}</p>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-sm font-bold">
            <span className="mr-1 text-[11px] font-black tracking-[0.2em] text-red uppercase">Open to</span>
            {profile.openTo.map((r) => (
              <span key={r} className="border-2 border-ink bg-ink px-2 py-0.5 text-paper">
                {r} roles
              </span>
            ))}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a href="#projects" className="ink-btn bg-red px-4 py-2 text-sm text-white">
              See my work <ArrowDown className="size-4" />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="ink-btn px-4 py-2 text-sm">
              <FileText className="size-4" /> Resume
            </a>
          </div>
          <div className="mt-4 flex items-center gap-2">
            {[
              { href: profile.github, label: "GitHub", icon: <GithubIcon className="size-[18px]" /> },
              { href: profile.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="size-[18px]" /> },
              { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="size-[18px]" /> },
              { href: profile.phoneHref, label: "Phone", icon: <Phone className="size-[18px]" /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                {...(s.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                className="grid size-10 place-items-center border-2 border-ink bg-white transition-colors hover:bg-ink hover:text-paper"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
