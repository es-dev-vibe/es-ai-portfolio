import { useEffect, useState } from "react";
import { scenes } from "./content";

export function Terminal() {
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0);
  const [doneCount, setDoneCount] = useState(0);
  const [partial, setPartial] = useState("");

  const lines = scenes[scene].lines;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDoneCount(lines.length);
      setPartial("");
      return;
    }

    setDoneCount(0);
    setPartial("");
    let line = 0;
    let chars = 0;
    let timer = 0;
    let cancelled = false;

    const step = () => {
      if (cancelled) return;
      if (line >= lines.length) {
        setDoneCount(lines.length);
        setPartial("");
        return;
      }
      const text = lines[line];
      chars += 1;
      if (chars > text.length) {
        line += 1;
        chars = 0;
        setDoneCount(line);
        setPartial("");
        timer = window.setTimeout(step, 140);
        return;
      }
      setDoneCount(line);
      setPartial(text.slice(0, chars));
      timer = window.setTimeout(step, text[chars - 1] === " " ? 12 : 16);
    };

    timer = window.setTimeout(step, 320);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [scene, run, lines]);

  const finished = doneCount >= lines.length;

  return (
    <div className="panel overflow-hidden shadow-glow">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-faint" aria-hidden />
        <span className="size-2.5 rounded-full bg-violet" aria-hidden />
        <span className="size-2.5 rounded-full bg-emerald" aria-hidden />
        <span className="ml-2 font-mono text-xs text-faint">~/evgeniya.ai — сборка</span>
      </div>
      <div
        className="min-h-64 px-4 py-4 font-mono text-sm leading-relaxed sm:min-h-72 sm:px-5"
        aria-live="polite"
      >
        {lines.slice(0, doneCount).map((line) => (
          <div key={line} className={line.startsWith("✓") ? "text-emerald" : "text-fg"}>
            {line.startsWith("$") ? (
              <>
                <span className="text-emerald">$</span>
                {line.slice(1)}
              </>
            ) : (
              line
            )}
          </div>
        ))}
        {!finished && (
          <div className={partial.startsWith("✓") ? "text-emerald" : "text-fg"}>
            {partial.startsWith("$") ? (
              <>
                <span className="text-emerald">$</span>
                {partial.slice(1)}
              </>
            ) : (
              partial
            )}
            <span className="caret" aria-hidden />
          </div>
        )}
        {finished && (
          <div className="text-faint">
            <span className="text-emerald">$</span>
            <span className="caret" aria-hidden />
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
        {scenes.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setScene(index);
              setRun((n) => n + 1);
            }}
            className={
              index === scene
                ? "btn-accent tap h-9 px-3 font-mono text-xs"
                : "btn-ghost tap h-9 px-3 font-mono text-xs text-muted"
            }
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
