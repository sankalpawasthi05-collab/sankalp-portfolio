import { useState } from "react";
import { profile } from "../data";
import { Section, Pop, primary } from "./ui";

const input = "w-full rounded-xl border border-slate-700 bg-slate-900 p-3 outline-none focus:border-cyan-400";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));

    if (!profile.formKey) {
      const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name} (${data.email})`);
      window.location.href = `mailto:${profile.email}?subject=Portfolio contact&body=${body}`;
      return;
    }
    setStatus("Sending...");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: profile.formKey, ...data }),
      });
      if (!res.ok) throw new Error();
      setStatus("Message sent!");
      form.reset();
    } catch {
      setStatus("Send nahi hua. Please email directly.");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-8 md:grid-cols-2">
        <Pop>
          <div className="space-y-4 break-all">
            <p>Email: <a className="text-cyan-400" href={`mailto:${profile.email}`}>{profile.email}</a></p>
            <p><a className="hover:text-cyan-400" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn →</a></p>
            <p><a className="hover:text-cyan-400" href={profile.github} target="_blank" rel="noreferrer">GitHub →</a></p>
          </div>
        </Pop>
        <Pop delay={150}>
          <form onSubmit={submit} className="space-y-3">
            <input className={input} name="name" placeholder="Name" required />
            <input className={input} name="email" type="email" placeholder="Email" required />
            <textarea className={input} name="message" rows="4" placeholder="Message" required />
            <button className={primary}>Send Message</button>
            <p className="text-sm text-slate-400" role="status">{status}</p>
          </form>
        </Pop>
      </div>
    </Section>
  );
}
