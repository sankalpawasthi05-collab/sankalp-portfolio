import { useEffect, useRef, useState } from "react";
import { card } from "./ui";

// Scroll ke saath arrow neeche jata hai; jis card tak pahunchta hai wo pop hota hai
export default function Timeline({ items }) {
  const box = useRef(null);
  const [y, setY] = useState(0);
  const [reached, setReached] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = box.current;
      const r = el.getBoundingClientRect();
      // page ke end par arrow poora neeche tak jaye
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 5;
      const pos = atEnd ? r.height : Math.max(0, Math.min(r.height, window.innerHeight * 0.7 - r.top));
      setY(pos);
      const count = [...el.querySelectorAll("[data-item]")].filter((n) => n.offsetTop + 20 <= pos).length;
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
      <div className="absolute left-3 top-0 w-0.5 bg-cyan-400" style={{ height: y }} />
      <div className="absolute left-[13px] -translate-x-1/2 -translate-y-1/2 text-2xl text-cyan-400" style={{ top: y }}>
        ▼
      </div>
      {items.map((item, i) => (
        <div key={item.title} data-item className="mb-8">
          <div className={i < reached ? "pop" : "opacity-0"}>
            <div className={card}>
              <p className="text-sm text-cyan-400">{item.time}</p>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <ul className="mt-3 list-disc pl-5 text-slate-400">
                {item.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
