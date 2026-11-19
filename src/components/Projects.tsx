import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/profile";
import { ProjectPreview } from "./ProjectPreview";
import { Chapter, GithubIcon, Reveal, Tag } from "./ui";

const jp: Record<Project["slug"], string> = {
  procall: "プロコール",
  meetnotes: "議事録",
  jobagent: "求職エージェント",
  airchat: "エアチャット",
};

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Chapter no={2} jp="制作編" title="The Build Arc">
        Real-time apps, AI tooling and full-stack products, each one built end to end.
      </Chapter>

      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 0.08}>
            <ProjectCard project={p} episode={i + 1} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project: p, episode }: { project: Project; episode: number }) {
  return (
    <article className="panel group flex h-full flex-col overflow-hidden">
      <div className="relative h-60 overflow-hidden border-b-[3px] border-ink">
        <div aria-hidden className="tone-light absolute inset-0" />
        <span className="absolute top-3 left-3 z-10 bg-ink px-2 py-0.5 text-[11px] font-black tracking-widest text-paper">
          EP.{String(episode).padStart(2, "0")}
        </span>
        <span aria-hidden className="vertical absolute top-3 right-3 z-10 font-display text-sm text-red">
          {jp[p.slug]}
        </span>
        <div className="absolute inset-x-8 top-10 bottom-0 grayscale transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:-rotate-1">
          <ProjectPreview slug={p.slug} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-black tracking-widest text-red uppercase">{p.kind}</p>
        <h3 className="mt-1 font-display text-3xl">{p.name}</h3>
        <p className="mt-3 font-medium leading-relaxed">{p.summary}</p>
        <ul className="mt-4 space-y-1.5 text-sm">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-2">
              <span className="mt-[7px] size-1.5 shrink-0 bg-red" />
              {pt}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        <div className="mt-auto flex gap-3 pt-6">
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="ink-btn bg-red px-4 py-1.5 text-sm text-white">
              Live demo <ArrowUpRight className="size-4" />
            </a>
          )}
          <a href={p.github} target="_blank" rel="noreferrer" className="ink-btn px-4 py-1.5 text-sm">
            <GithubIcon /> Code
          </a>
        </div>
      </div>
    </article>
  );
}
