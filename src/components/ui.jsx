import { useEffect, useRef, useState } from "react";

// Element screen par aaye to true
export function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSeen(true),
      { threshold: 0.15 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

// Scroll karte hi content pop hota hai
export function Pop({ children, delay = 0, className = "" }) {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} className={className}>
      <div className={`h-full ${seen ? "pop" : "opacity-0"}`} style={{ animationDelay: `${delay}ms` }}>
        {children}
      </div>
    </div>
  );
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-5 py-20">
      <Pop>
        <h2 className="mb-10 text-3xl font-bold">
          {title} <span className="nudge inline-block text-cyan-400">→</span>
        </h2>
      </Pop>
      {children}
    </section>
  );
}

export const btn =
  "inline-block rounded-full px-5 py-2.5 font-semibold transition hover:-translate-y-1 hover:scale-105";
export const primary = `${btn} bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-600/40`;
export const ghost = `${btn} border border-slate-600 hover:border-cyan-400`;
export const card =
  "h-full rounded-2xl border border-slate-700 bg-slate-900/80 p-6 shadow-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-violet-600/30";
