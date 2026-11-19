import { Bot, Database, MousePointerClick, SquareTerminal, Zap, type LucideIcon } from "lucide-react";
import {
  siBootstrap,
  siC,
  siClaude,
  siConvex,
  siCplusplus,
  siCursor,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siGooglegemini,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siShadcnui,
  siSocketdotio,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

const brand: Record<string, SimpleIcon> = {
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  Python: siPython,
  "C++": siCplusplus,
  C: siC,
  React: siReact,
  "Next.js": siNextdotjs,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  Bootstrap: siBootstrap,
  "Node.js": siNodedotjs,
  Express: siExpress,
  FastAPI: siFastapi,
  MongoDB: siMongodb,
  PostgreSQL: siPostgresql,
  SQLite: siSqlite,
  Convex: siConvex,
  "Gemini API": siGooglegemini,
  Ollama: siOllama,
  "Claude Code": siClaude,
  Cursor: siCursor,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  Vercel: siVercel,
  "Socket.IO": siSocketdotio,
};

// Not in Simple Icons, so use a generic glyph.
const generic: Record<string, LucideIcon> = {
  SQL: Database,
  Groq: Zap,
  Playwright: MousePointerClick,
  Codex: SquareTerminal,
};

export function TechIcon({ name, className = "size-5" }: { name: string; className?: string }) {
  const icon = brand[name];
  if (icon) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
        <path d={icon.path} />
      </svg>
    );
  }
  const Glyph = generic[name] ?? Bot;
  return <Glyph aria-hidden className={className} strokeWidth={2.2} />;
}
