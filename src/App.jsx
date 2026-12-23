import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import { Section, Pop, card, primary, ghost } from "./components/ui";
import { skillInfo, projectInfo } from "./details";
import { profile, about, skills, projects, experience, education } from "./data";

const Tag = ({ children }) => (
  <span className="rounded-full bg-slate-800 px-3 py-1 text-sm transition hover:scale-110 hover:bg-cyan-400 hover:text-slate-950">
    {children}
  </span>
);

const More = ({ points }) =>
  points && (
    <details className="group mt-4 border-t border-slate-700 pt-3">
      <summary className="cursor-pointer list-none font-semibold text-cyan-400">
        Know more <span className="inline-block transition group-open:rotate-90">→</span>
      </summary>
      <ul className="pop mt-3 space-y-2">
        {points.map((t) => (
          <li key={t} className="rounded-lg border border-slate-700 bg-slate-800 p-3 text-sm text-slate-300">{t}</li>
        ))}
      </ul>
    </details>
  );

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />

      <Section id="about" title="About Me">
        <div className="grid gap-5 md:grid-cols-3">
          <Pop><div className={card}><h3 className="mb-2 font-semibold">Education</h3><p className="text-slate-400">{about.text}</p></div></Pop>
          <Pop delay={150}><div className={card}><h3 className="mb-2 font-semibold">Career Objective</h3><p className="text-slate-400">{about.objective}</p></div></Pop>
          <Pop delay={300}><div className={card}><h3 className="mb-3 font-semibold">Interests</h3><div className="flex flex-wrap gap-2">{about.interests.map((i) => <Tag key={i}>{i}</Tag>)}</div></div></Pop>
        </div>
      </Section>

      <Section id="skills" title="Technical Skills">
        <div className="grid gap-5 sm:grid-cols-2">
          {Object.entries(skills).map(([group, list], i) => (
            <Pop key={group} delay={i * 120}>
              <div className={card}>
                <h3 className="mb-3 font-semibold text-cyan-400">{group}</h3>
                <div className="flex flex-wrap gap-2">{list.map((s) => <Tag key={s}>{s}</Tag>)}</div>
                <More points={skillInfo[group]} />
              </div>
            </Pop>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((p, i) => (
            <Pop key={p.title} delay={i * 150}>
              <article className={`${card} relative flex flex-col overflow-hidden`}>
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-violet-500 to-blue-500" />
                <img src={p.image} alt={`${p.title} screenshot`} className="mb-4 aspect-video w-full rounded-lg object-cover" />
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="my-3 flex-1 text-slate-400">{p.description}</p>
                <div className="flex flex-wrap gap-2">{p.tech.map((t) => <Tag key={t}>{t}</Tag>)}</div>
                <div className="mb-4"><More points={projectInfo[i]} /></div>
                <div className="flex gap-2">
                  {p.live && <a className={primary} href={p.live} target="_blank" rel="noreferrer">Live Demo</a>}
                  {p.github && <a className={ghost} href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
                </div>
              </article>
            </Pop>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience"><Timeline items={experience} /></Section>
      <Section id="education" title="Education"><Timeline items={education} /></Section>

      <Section id="resume" title="Resume">
        <Pop>
          <div className="flex flex-wrap gap-3">
            <a className={ghost} href={profile.resume} target="_blank" rel="noreferrer">View Resume</a>
            <a className={primary} href={profile.resume} download>Download Resume PDF</a>
          </div>
        </Pop>
      </Section>

      <Contact />
      <footer className="border-t border-slate-800 py-6 text-center text-slate-500">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
