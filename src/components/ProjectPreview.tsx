import type { Project } from "@/data/profile";

/** Stylised, code-drawn mini screenshots of each project's UI. */
export function ProjectPreview({ slug }: { slug: Project["slug"] }) {
  return (
    <div className="h-full overflow-hidden border-[3px] border-b-0 border-ink bg-[#0b0d12]">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ml-2 h-3.5 w-40 rounded bg-white/[0.05] px-2 font-mono text-[9px] leading-3.5 text-faint">
          {urls[slug]}
        </span>
      </div>
      <div className="h-full p-3">{previews[slug]}</div>
    </div>
  );
}

const urls: Record<Project["slug"], string> = {
  procall: "pro-call.vercel.app",
  meetnotes: "scaler-flies.vercel.app",
  jobagent: "~/job-agent",
  airchat: "airchat.app/chat",
};

const bar = (w: string, cls = "bg-white/10") => <div className={`h-1.5 rounded-full ${cls}`} style={{ width: w }} />;

const previews: Record<Project["slug"], React.ReactNode> = {
  procall: (
    <div className="grid h-full grid-cols-[1.1fr_1fr] gap-2.5">
      <div className="grid grid-rows-2 gap-2.5">
        <div className="relative rounded-lg bg-gradient-to-br from-[#2b2f5c] to-[#151829]">
          <div className="absolute inset-0 m-auto size-9 rounded-full bg-white/15" />
          <span className="absolute bottom-1.5 left-2 rounded bg-black/50 px-1.5 text-[8px] text-white/80">Interviewer</span>
        </div>
        <div className="relative rounded-lg bg-gradient-to-br from-[#163c3a] to-[#0f1a1c]">
          <div className="absolute inset-0 m-auto size-9 rounded-full bg-white/15" />
          <span className="absolute bottom-1.5 left-2 rounded bg-black/50 px-1.5 text-[8px] text-white/80">Candidate</span>
          <span className="absolute top-1.5 right-2 flex items-center gap-1 text-[8px] text-[#ff6b6b]">
            <span className="size-1.5 rounded-full bg-[#ff6b6b]" /> REC
          </span>
        </div>
      </div>
      <div className="rounded-lg border border-line bg-[#0e1117] p-2.5 font-mono text-[9px] leading-[1.6]">
        <p className="mb-1.5 text-faint">two_sum.ts</p>
        <p><span className="text-[#c792ea]">function</span> <span className="text-[#82aaff]">twoSum</span>(nums, t) {"{"}</p>
        <p className="pl-3"><span className="text-[#c792ea]">const</span> seen = <span className="text-[#c792ea]">new</span> Map();</p>
        <p className="pl-3"><span className="text-[#c792ea]">for</span> (<span className="text-[#c792ea]">let</span> i = 0; i &lt; n; i++) {"{"}</p>
        <p className="pl-6"><span className="text-[#c792ea]">if</span> (seen.has(t - nums[i]))</p>
        <p className="pl-9"><span className="text-[#c792ea]">return</span> [seen.get(..), i];</p>
        <p className="pl-6">seen.set(nums[i], i);</p>
        <p className="pl-3">{"}"}</p>
        <p>{"}"}</p>
        <p className="mt-2 text-[#7ee2a8]">✓ 4/4 test cases passed</p>
      </div>
    </div>
  ),
  meetnotes: (
    <div className="grid h-full grid-cols-[0.7fr_1.3fr] gap-2.5">
      <div className="space-y-1.5 rounded-lg border border-line bg-white/[0.02] p-2">
        {["Q3 roadmap sync", "Design review", "Hiring loop", "Customer call"].map((m, i) => (
          <div key={m} className={`rounded-md px-2 py-1.5 ${i === 0 ? "bg-accent/20" : ""}`}>
            <p className="text-[9px] text-fg/90">{m}</p>
            <p className="text-[8px] text-faint">{32 - i * 6} min</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2 rounded-lg border border-line bg-white/[0.02] px-2 py-1.5">
          <span className="grid size-4 place-items-center rounded-full bg-fg text-[7px] text-bg">▶</span>
          <div className="flex h-4 flex-1 items-center gap-[2px]">
            {Array.from({ length: 34 }).map((_, i) => (
              <span
                key={i}
                className={`w-[3px] rounded-full ${i < 13 ? "bg-accent" : "bg-white/15"}`}
                style={{ height: `${25 + ((i * 37) % 70)}%` }}
              />
            ))}
          </div>
          <span className="font-mono text-[8px] text-faint">04:12</span>
        </div>
        <div className="flex-1 space-y-1.5 rounded-lg border border-line bg-white/[0.02] p-2 text-[9px] leading-snug">
          <p className="text-muted"><span className="text-accent-2">Maya</span> Let&apos;s lock the launch scope first.</p>
          <p className="rounded bg-accent/15 px-1 text-fg"><span className="text-accent-2">Ravi</span> Pagination ships this sprint.</p>
          <p className="text-muted"><span className="text-accent-2">Maya</span> Great, add it to action items.</p>
          <div className="mt-1.5 border-t border-line pt-1.5">
            <p className="mb-1 text-[8px] tracking-wider text-faint uppercase">Action items</p>
            <p className="text-muted">☑ Finalise scope doc</p>
            <p className="text-muted">☐ Ship pagination</p>
          </div>
        </div>
      </div>
    </div>
  ),
  jobagent: (
    <div className="grid h-full grid-cols-[1fr_0.9fr] gap-2.5 font-mono text-[9px] leading-[1.7]">
      <div className="rounded-lg border border-line bg-[#0e1117] p-2.5">
        <p className="text-fg"><span className="text-accent-2">❯</span> jobagent run</p>
        <p className="text-muted">scanning feed… 60 posts</p>
        <p className="text-muted">dedupe → 41 new</p>
        <p className="text-muted">keyword filter → 17</p>
        <p className="text-muted">llm: is_hiring? → 9</p>
        <p className="text-muted">extract + score vs resume</p>
        <p className="text-[#7ee2a8]">✓ 3 matches ≥ 70</p>
        <p className="text-[#7ee2a8]">✓ sent to telegram</p>
      </div>
      <div className="flex flex-col gap-2 rounded-lg bg-gradient-to-b from-[#17212b] to-[#0f161d] p-2 font-sans">
        <p className="text-[8px] text-faint">Telegram · JobAgent bot</p>
        {[
          ["SDE-1 · Fintech", "Bengaluru", 88],
          ["Backend Engineer", "Remote", 81],
          ["Full-stack Intern", "Gurugram", 74],
        ].map(([r, l, s]) => (
          <div key={r as string} className="rounded-lg rounded-tl-sm bg-[#2b5278]/70 px-2 py-1.5">
            <p className="text-[9px] text-white">{r}</p>
            <div className="mt-0.5 flex justify-between text-[8px] text-white/60">
              <span>{l}</span>
              <span className="text-[#7ee2a8]">fit {s}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
  airchat: (
    <div className="grid h-full grid-cols-[0.55fr_1.45fr] gap-2.5">
      <div className="space-y-2 rounded-lg border border-line bg-white/[0.02] p-2">
        {["Aditi", "Kabir", "Sara", "Dev"].map((n, i) => (
          <div key={n} className="flex items-center gap-1.5">
            <span className="relative size-5 rounded-full bg-gradient-to-br from-accent/60 to-accent-2/40">
              {i < 2 && <span className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full border border-[#0b0d12] bg-[#28c840]" />}
            </span>
            <span className="text-[9px] text-muted">{n}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-col justify-end gap-1.5 rounded-lg border border-line bg-white/[0.02] p-2 text-[9px]">
        <p className="max-w-[70%] rounded-xl rounded-bl-sm bg-white/10 px-2 py-1 text-fg/90">did the deploy go through?</p>
        <p className="ml-auto max-w-[70%] rounded-xl rounded-br-sm bg-accent px-2 py-1 text-white">yep, live on prod 🚀</p>
        <p className="max-w-[70%] rounded-xl rounded-bl-sm bg-white/10 px-2 py-1 text-fg/90">that was fast</p>
        <p className="text-[8px] text-faint italic">Aditi is typing…</p>
        <div className="mt-1 flex items-center gap-1.5 rounded-full border border-line px-2 py-1">
          {bar("60%", "bg-white/10")}
          <span className="ml-auto grid size-4 place-items-center rounded-full bg-accent text-[7px] text-white">➤</span>
        </div>
      </div>
    </div>
  ),
};
