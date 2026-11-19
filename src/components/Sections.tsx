import { ArrowUpRight } from "lucide-react";
import { competitive, contestRanks, education, leadership, otherAchievements, skills } from "@/data/profile";
import { TechIcon } from "./TechIcon";
import { Chapter, Reveal } from "./ui";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Chapter no={3} jp="技術スタック" title="Tech Stack" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.04}>
            <div className="panel h-full overflow-hidden">
              <p className="border-b-[3px] border-ink bg-ink px-4 py-1.5 text-xs font-black tracking-[0.2em] text-paper uppercase">
                {s.group}
              </p>
              <ul className="grid grid-cols-2 gap-2 p-4">
                {s.items.map((it) => (
                  <li
                    key={it}
                    className="flex items-center gap-2.5 border-2 border-ink bg-paper px-2.5 py-2 text-sm font-bold transition-colors hover:bg-ink hover:text-paper"
                  >
                    <TechIcon name={it} className="size-[18px] shrink-0" />
                    <span className="truncate">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
        <Reveal delay={0.2}>
          <div className="panel h-full overflow-hidden">
            <div aria-hidden className="tone-light absolute inset-0" />
            <div className="relative m-4 border-2 border-ink bg-white p-4">
              <p className="mb-2 text-xs font-black tracking-[0.2em] text-red uppercase">Coursework</p>
              <p className="text-sm leading-relaxed font-medium">
                Distributed Systems, Operating Systems, Computer Networks, DBMS, Machine Learning, Deep Learning,
                Probability &amp; Statistics, Data Structures &amp; Algorithms.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Chapter no={4} jp="競技プログラミング編" title="The Competitive Programming Arc">
        2000+ problems solved across Codeforces, LeetCode, CodeChef and AtCoder. This is where I sharpened my
        fundamentals.
      </Chapter>

      <div className="grid gap-4 md:grid-cols-3">
        {competitive.map((c, i) => (
          <Reveal key={c.platform} delay={i * 0.06}>
            <a
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="panel group block h-full overflow-hidden p-6 transition-transform hover:-translate-y-1"
            >
              <div aria-hidden className="focus-lines absolute inset-[-30%] opacity-[0.08]" />
              <div className="relative flex items-center justify-between">
                <p className="font-black">{c.platform}</p>
                <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <p className="sfx relative mt-4 text-7xl">{c.rating}</p>
              <div className="relative mt-4 flex flex-wrap items-center gap-2">
                <span className="bg-ink px-2 py-0.5 text-xs font-black tracking-wider text-paper uppercase">{c.title}</span>
                {"note" in c && <span className="text-xs font-bold text-ink-soft">{c.note}</span>}
                <span className="text-xs font-bold text-ink-faint">@{c.handle}</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="panel h-full overflow-hidden">
            <p className="border-b-[3px] border-ink bg-ink px-6 py-2 text-xs font-black tracking-[0.2em] text-paper uppercase">
              Contest ranks
            </p>
            <RankList items={contestRanks} />
          </div>
        </Reveal>
        <Reveal delay={0.06} className="lg:col-span-5">
          <div className="panel h-full overflow-hidden">
            <p className="border-b-[3px] border-ink bg-ink px-6 py-2 text-xs font-black tracking-[0.2em] text-paper uppercase">
              More achievements
            </p>
            <RankList items={otherAchievements} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function RankList({ items }: { items: typeof contestRanks }) {
  return (
    <ul className="divide-y-2 divide-dashed divide-ink/25">
      {items.map((a) => {
        const body = (
          <>
            <span className="w-28 shrink-0 font-display text-base leading-tight whitespace-nowrap text-red sm:w-36 sm:text-lg">{a.rank}</span>
            <span className="min-w-0 flex-1">
              <span className="block font-black">{a.event}</span>
              {a.detail && <span className="block text-sm font-medium text-ink-soft">{a.detail}</span>}
            </span>
            {a.href && (
              <ArrowUpRight className="mt-0.5 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            )}
          </>
        );
        return (
          <li key={a.event}>
            {a.href ? (
              <a
                href={a.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 px-6 py-3.5 transition-colors hover:bg-paper"
              >
                {body}
              </a>
            ) : (
              <div className="flex items-start gap-4 px-6 py-3.5">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Campus() {
  return (
    <section id="campus" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Chapter no={5} jp="キャンパス編" title="Campus" />
      <div className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <div className="panel h-full p-6 sm:p-7">
            <p className="mb-4 font-display text-2xl">Leadership</p>
            <ol className="border-l-[3px] border-ink">
              {leadership.map((l) => (
                <li key={l.role} className="relative pb-5 pl-6 last:pb-0">
                  <span aria-hidden className="absolute top-1 -left-[9px] size-[15px] border-[3px] border-ink bg-red" />
                  <p className="text-xs font-black tracking-wider text-ink-faint">{l.period}</p>
                  <p className="mt-0.5 font-black">{l.role}</p>
                  <p className="text-sm font-medium">{l.org}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="panel h-full p-6 sm:p-7">
            <p className="mb-4 font-display text-2xl">Education</p>
            <ol className="border-l-[3px] border-ink">
              {education.map((e) => (
                <li key={e.detail} className="relative pb-5 pl-6 last:pb-0">
                  <span aria-hidden className="absolute top-1 -left-[9px] size-[15px] border-[3px] border-ink bg-red" />
                  <p className="text-xs font-black tracking-wider text-ink-faint">{e.period}</p>
                  <p className="mt-0.5 font-black">{e.detail}</p>
                  <p className="text-sm font-medium">{e.school}</p>
                  <p className="mt-1.5 inline-block bg-ink px-2 py-0.5 text-xs font-black tracking-wide text-paper">
                    {e.score}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
