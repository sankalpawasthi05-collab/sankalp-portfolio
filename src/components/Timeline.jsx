
import { useEffect, useRef, useState } from "react";
import { card, primary, ghost } from "./ui";

export default function Timeline({ items }) {
  const box = useRef(null);
  const [y, setY] = useState(0);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = box.current;
      if (!el) return;

      const r = el.getBoundingClientRect();

      const atEnd =
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight - 5;

      const pos = atEnd
        ? r.height
        : Math.max(
            0,
            Math.min(r.height, window.innerHeight * 0.7 - r.top)
          );

      setY(pos);

      const count = [
        ...el.querySelectorAll("[data-item]"),
      ].filter((n) => n.offsetTop + 20 <= pos).length;

      setReached((old) => Math.max(old, count));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={box} className="relative pl-12">
      <div className="absolute left-3 top-0 h-full w-0.5 bg-slate-800" />

      <div
        className="absolute left-3 top-0 w-0.5 bg-cyan-400"
        style={{ height: y }}
      />

      <div
        className="absolute left-[13px] -translate-x-1/2 -translate-y-1/2 text-2xl text-cyan-400"
        style={{ top: y }}
      >
        ▼
      </div>

      {items.map((item, i) => (
        <div key={item.title} data-item className="mb-8">
          <div className={i < reached ? "pop" : "opacity-0"}>
            <div className={`${card} relative overflow-hidden`}>
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-cyan-400 to-blue-500" />

              <p className="text-sm font-medium text-cyan-400">
                {item.time}
              </p>

              <h3 className="mt-1 text-xl font-semibold">
                {item.title}
              </h3>

              <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-400">
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>

              {(item.certificate || item.recommendation) && (
                <div className="mt-5 border-t border-slate-700 pt-4">
                  <p className="mb-3 text-sm font-semibold text-slate-200">
                    Internship Documents
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {item.certificate && (
                      <a
                        href={item.certificate}
                        target="_blank"
                        rel="noreferrer"
                        className={`${primary} inline-flex items-center gap-2 transition duration-300 hover:scale-105`}
                      >
                        <span>📜</span>
                        View Certificate
                        <span>↗</span>
                      </a>
                    )}

                    {item.recommendation && (
                      <a
                        href={item.recommendation}
                        target="_blank"
                        rel="noreferrer"
                        className={`${ghost} inline-flex items-center gap-2 transition duration-300 hover:scale-105`}
                      >
                        <span>🏆</span>
                        Recommendation Letter
                        <span>↗</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
