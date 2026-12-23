import { useEffect, useState } from "react";
import { profile } from "../data";

const links = ["about", "skills", "projects", "experience", "education", "resume", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="h-1 bg-cyan-400" style={{ width: `${progress}%` }} />
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-5 py-3">
        <a href="#home" className="font-bold text-cyan-400">{profile.name}</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">☰</button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 pt-3 capitalize md:flex md:w-auto md:flex-row md:pt-0`}>
          {links.map((l) => (
            <li key={l}>
              <a href={`#${l}`} onClick={() => setOpen(false)} className="hover:text-cyan-400">{l}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
