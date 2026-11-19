import { experience } from "@/data/profile";
import { Chapter, GoogleLogo, Reveal, Tag } from "./ui";

export function Experience() {
  const job = experience[0];
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Chapter no={1} jp="インターン編" title="Internship">
        Summer 2026, shipping production code on Google Cloud.
      </Chapter>

      <Reveal>
        <article className="panel overflow-hidden">
          {/* header strip */}
          <header className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink bg-ink px-5 py-3 text-paper sm:px-7">
            <p className="flex items-center gap-3 font-display text-2xl sm:text-3xl">
              <span className="grid size-10 place-items-center rounded-full bg-white">
                <GoogleLogo className="size-6" />
              </span>
              {job.company}
            </p>
            <p className="bg-paper px-2 py-0.5 text-xs font-black tracking-wider text-ink">{job.period}</p>
          </header>

          <div className="grid lg:grid-cols-[18rem_1fr]">
            {/* role column */}
            <div className="relative overflow-hidden border-b-[3px] border-ink p-6 sm:p-7 lg:border-r-[3px] lg:border-b-0">
              <div aria-hidden className="tone-light absolute inset-0 [mask-image:linear-gradient(to_top,#000,transparent_75%)]" />
              <div className="relative">
                <p className="text-xs font-black tracking-[0.2em] text-red uppercase">Role</p>
                <p className="mt-1 text-xl font-black leading-tight">{job.role}</p>
                <p className="mt-5 text-xs font-black tracking-[0.2em] text-red uppercase">Team</p>
                <p className="mt-1 font-bold">{job.team}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {job.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </div>
              </div>
            </div>

            {/* work log */}
            <ul className="divide-y-2 divide-dashed divide-ink/25">
              {job.points.map((p) => (
                <li key={p.title} className="p-6 sm:p-7">
                  <h3 className="text-lg font-black">{p.title}</h3>
                  <p className="mt-1.5 leading-relaxed font-medium text-ink-soft">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
