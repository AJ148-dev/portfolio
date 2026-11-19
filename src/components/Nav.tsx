"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  { href: "#experience", label: "Internship" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Tech Stack" },
  { href: "#achievements", label: "Competitive Programming" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-[3px] transition-colors ${
        scrolled ? "border-ink bg-paper" : "border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid size-9 place-items-center bg-ink font-display text-sm text-paper">AJ</span>
          <span className="hidden leading-tight whitespace-nowrap sm:block">
            <span className="block font-display text-sm">{profile.name.toUpperCase()}</span>
            <span className="block text-[10px] font-bold tracking-[0.3em] text-red">アリハント・ジャイン</span>
          </span>
        </a>
        <div className="flex items-center gap-1">
          <ul className="hidden items-center lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="px-3 py-2 text-sm font-bold whitespace-nowrap underline-offset-[6px] decoration-[3px] decoration-red hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={profile.resume} target="_blank" rel="noreferrer" className="ink-btn ml-3 px-4 py-1.5 text-sm">
            Resume
          </a>
        </div>
      </nav>
    </header>
  );
}
