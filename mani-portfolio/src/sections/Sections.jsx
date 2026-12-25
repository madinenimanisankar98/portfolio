import { motion } from 'framer-motion';
import { Github, Linkedin, Download, ChevronDown, Mail, Phone, Rocket, Clapperboard, Code2, ExternalLink, ImageOff } from 'lucide-react';
import { useState } from 'react';
import Section from '../components/Section.jsx';
import { HeroPlanet } from '../components/Scene.jsx';
import ProfilePhoto from '../components/ProfilePhoto.jsx';
import { profile, education, skills, projects, achievements, certifications, experience, goals } from '../data/portfolio.js';

const Empty = ({ text }) => <p className="text-slate-400 italic">{text}</p>;

export function Home() {
  return (
    <section id="home" className="flex min-h-screen flex-col items-center justify-center px-5 pt-24 text-center">
      <ProfilePhoto className="h-32 w-32 md:h-40 md:w-40" />
      <HeroPlanet />
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
        className="font-display glow-text mt-4 text-4xl font-black md:text-6xl">
        {profile.name}
      </motion.h1>
      <p className="mt-3 text-lg text-cyan-300">{profile.title}</p>
      <p className="mx-auto mt-6 max-w-2xl text-slate-300">{profile.intro}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a href="#about" className="btn-primary">Explore My Universe</a>
        <a href={profile.resumeUrl} download className="btn-ghost"><Download size={18} /> Download Resume</a>
      </div>
      <div className="mt-8 flex gap-5">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-cyan-300"><Github /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-cyan-300"><Linkedin /></a>
      </div>
      <a href="#about" aria-label="Scroll down" className="mt-12 animate-bounce text-violet-300"><ChevronDown /></a>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-slate-300">
          <ProfilePhoto className="mb-4 h-48 w-48" />
          <p>{profile.intro}</p>
          <p>I am on the path to becoming a professional software engineer, with a focus on AI, machine learning and data science.</p>
        </div>
        <div className="space-y-4">
          <div className="glass rounded-2xl p-5"><Code2 className="mb-2 text-cyan-300" /> <b>Software Development</b><p className="text-sm text-slate-400">Building web apps and tools with Python, Java and JavaScript.</p></div>
          <div className="glass rounded-2xl p-5"><Clapperboard className="mb-2 text-cyan-300" /> <b>Cinema and Filmmaking</b><p className="text-sm text-slate-400">Storytelling, direction and visual craft.</p></div>
          <div className="glass rounded-2xl p-5"><Rocket className="mb-2 text-cyan-300" /> <b>Future Ambitions</b><p className="text-sm text-slate-400">Engineering and film, built side by side.</p></div>
        </div>
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="relative border-l border-violet-500/50 pl-6">
        {education.map((e, i) => (
          <motion.li key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="mb-10">
            <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full bg-cyan-400 shadow-[0_0_15px_#22d3ee]" />
            <p className="text-sm uppercase tracking-widest text-violet-300">{e.level}</p>
            <h3 className="text-xl font-semibold text-white">{e.name}</h3>
            <p className="text-slate-400">{e.detail}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="grid gap-8 md:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group}>
            <h3 className="mb-4 text-lg text-cyan-300">{group}</h3>
            <div className="flex flex-wrap gap-3">
              {items.map((s) => (
                <motion.span key={s} whileHover={{ scale: 1.08, y: -3 }}
                  className="glass cursor-default rounded-full px-4 py-2 text-sm text-slate-100">{s}</motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ p }) {
  return (
    <motion.article whileHover={{ y: -8, rotateX: 3, rotateY: -3 }} style={{ transformStyle: 'preserve-3d' }}
      className="glass flex flex-col rounded-3xl p-6">
      <div className="mb-4 flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-violet-900 to-cyan-900">
        {p.screenshot
          ? <img src={p.screenshot} alt={`${p.name} screenshot`} loading="lazy" className="h-full w-full object-cover" />
          : <span className="flex items-center gap-2 text-sm text-slate-300"><ImageOff size={16} /> Screenshot placeholder</span>}
      </div>
      <h3 className="text-xl font-semibold text-white">{p.name}</h3>
      <p className="mt-2 flex-1 text-sm text-slate-300">{p.description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {p.technologies.map((t) => <span key={t} className="rounded-full bg-violet-500/20 px-3 py-1 text-xs text-violet-200">{t}</span>)}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-primary text-sm"><ExternalLink size={16} /> Live Demo</a>}
        {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost text-sm"><Github size={16} /> GitHub</a>}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((p) => <ProjectCard key={p.name} p={p} />)}
      </div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      {achievements.length === 0 ? <Empty text="No achievements added yet. Add them in src/data/portfolio.js." /> :
        <ul className="grid gap-4 md:grid-cols-2">{achievements.map((a) => <li key={a.title} className="glass rounded-2xl p-5"><b>{a.title}</b><p className="text-sm text-slate-400">{a.detail}</p></li>)}</ul>}
    </Section>
  );
}

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      {certifications.length === 0 ? <Empty text="No certifications added yet. Add them in src/data/portfolio.js." /> :
        <ul className="grid gap-4 md:grid-cols-3">{certifications.map((c) => (
          <li key={c.name} className="glass rounded-2xl p-5"><b>{c.name}</b><p className="text-sm text-slate-400">{c.organization}</p><p className="text-xs text-slate-500">{c.date}</p></li>
        ))}</ul>}
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experience.length === 0 ? <Empty text="No experience added yet. Internships and work will appear here." /> :
        <ul className="space-y-4">{experience.map((x) => <li key={x.title} className="glass rounded-2xl p-5"><b>{x.title}</b><p className="text-sm text-slate-400">{x.organization} · {x.period}</p><p className="mt-2 text-slate-300">{x.detail}</p></li>)}</ul>}
    </Section>
  );
}

export function Goals() {
  return (
    <Section id="goals" title="My Goals">
      <div className="grid gap-6 md:grid-cols-3">
        {goals.map((g, i) => (
          <motion.div key={g.title} whileHover={{ y: -10, scale: 1.02 }} className="glass rounded-3xl p-6 text-center">
            <div className="font-display mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-400 text-xl font-black text-white shadow-[0_0_30px_#7c3aed]">{i + 1}</div>
            <h3 className="text-lg font-semibold text-white">{g.title}</h3>
            <p className="mt-2 text-sm text-slate-300">{g.text}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);

  const validate = () => {
    if (form.name.trim().length < 2) return 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return 'Please enter a valid email.';
    if (form.message.trim().length < 10) return 'Message should be at least 10 characters.';
    return '';
  };

  const submit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) return setStatus({ type: 'error', text: error });
    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Failed to send.');
      setForm({ name: '', email: '', message: '' });
      setStatus({ type: 'ok', text: 'Message sent. Thank you!' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSending(false);
    }
  };

  const input = 'w-full rounded-xl bg-black/40 border border-violet-500/30 px-4 py-3 text-slate-100 focus:outline-none focus:border-cyan-400';

  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-5">
          <a className="flex items-center gap-3 hover:text-cyan-300" href={`tel:${profile.phone}`}><Phone size={18} /> {profile.phone}</a>
          <a className="flex items-center gap-3 hover:text-cyan-300" href={`mailto:${profile.email}`}><Mail size={18} /> {profile.email}</a>
          <a className="flex items-center gap-3 hover:text-cyan-300" href={profile.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
          <a className="flex items-center gap-3 hover:text-cyan-300" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
        </div>
        <form onSubmit={submit} noValidate className="space-y-4">
          <input className={input} placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input className={input} placeholder="Your email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <textarea className={input} rows={5} placeholder="Your message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <button type="submit" disabled={sending} className="btn-primary disabled:opacity-50">{sending ? 'Sending...' : 'Send Message'}</button>
          {status.text && <p className={status.type === 'ok' ? 'text-emerald-300' : 'text-rose-300'}>{status.text}</p>}
        </form>
      </div>
    </Section>
  );
}

export function Footer() {
  return <footer className="py-10 text-center text-sm text-slate-500">© {new Date().getFullYear()} {profile.name}</footer>;
}
