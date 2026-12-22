import { LABS } from "@/content/curriculum";
import { DIFFICULTY_LABEL } from "@/content/types";

/** Índice de los retos en la portada: lo que hay, en orden y sin adornos. */
export function HomeIndex() {
  return (
    <aside aria-labelledby="home-index" className="rounded-xl border border-ink-600 bg-ink-900/90 font-mono text-sm">
      <h2 id="home-index" className="border-b border-ink-700 px-5 py-3 font-medium text-ink-200">
        Retos de esta versión
      </h2>
      <ol className="divide-y divide-ink-700/70">
        {LABS.map((lab) => (
          <li key={lab.id} className="grid grid-cols-[2.25rem_1fr] items-baseline px-5 py-3">
            <span className="text-accent">
              {lab.kind === "checkpoint" ? "CP" : `0${lab.kind === "tutorial" ? 0 : lab.number}`.slice(-2)}
            </span>
            <span>
              <span className="block font-sans font-medium text-ink-50">{lab.title}</span>
              <span className="text-xs text-ink-400">
                {DIFFICULTY_LABEL[lab.difficulty]}, {lab.estimatedMinutes} min
              </span>
            </span>
          </li>
        ))}
      </ol>
    </aside>
  );
}
