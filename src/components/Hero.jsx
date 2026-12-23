import { useEffect, useState } from "react";
import { profile } from "../data";
import { primary, ghost } from "./ui";

// Typing effect
function useTyping(words) {
  const [state, setState] = useState({ word: 0, len: 0, del: false });
  useEffect(() => {
    const full = words[state.word];
    const t = setTimeout(() => {
      setState(({ word, len, del }) => {
        if (!del && len === full.length) return { word, len, del: true };
        if (del && len === 0) return { word: (word + 1) % words.length, len: 0, del: false };
        return { word, len: len + (del ? -1 : 1), del };
      });
    }, !state.del && state.len === full.length ? 1500 : state.del ? 40 : 90);
    return () => clearTimeout(t);
  }, [state, words]);
  return words[state.word].slice(0, state.len);
}

export default function Hero() {
  const role = useTyping(profile.roles);
  return (
    <section id="home" className="mx-auto flex min-h-screen max-w-5xl flex-col-reverse items-center justify-center gap-10 px-5 pt-20 md:flex-row md:justify-between">
      <div className="pop text-center md:text-left">
        <span className="mb-4 inline-block rounded-full border border-slate-600 bg-slate-900 px-4 py-1 text-sm text-cyan-400">
          <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-green-400" />
          Open to placements
        </span>
        <p className="text-slate-400">Hi, I am</p>
        <h1 className="grad text-4xl font-extrabold md:text-6xl">{profile.name}</h1>
        <p className="mt-3 min-h-8 text-xl text-cyan-400">{role}|</p>
        <p className="mt-4 max-w-md text-slate-400">{profile.intro}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
          {["React", "JavaScript", "Node.js", "Tailwind CSS"].map((t) => (
            <span key={t} className="rounded-full border border-slate-700 bg-slate-900 px-4 py-1 text-sm">{t}</span>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
          <a className={primary} href={profile.resume} download>Download Resume</a>
          <a className={ghost} href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className={ghost} href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <a href="#about" className="bounce mt-10 inline-block text-3xl text-cyan-400" aria-label="Scroll down">↓</a>
      </div>
      <img src={profile.photo} alt={profile.name} className="float h-52 w-52 rounded-full border-4 border-cyan-400 object-cover shadow-2xl shadow-violet-600/60 md:h-72 md:w-72" />
    </section>
  );
}
