import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  ['Home', '#home'], ['About', '#about'], ['Education', '#education'], ['Skills', '#skills'],
  ['Projects', '#projects'], ['Achievements', '#achievements'], ['Certifications', '#certifications'],
  ['Experience', '#experience'], ['Goals', '#goals'], ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="font-display text-sm tracking-widest text-cyan-300 glow-text">MANI SANKAR</a>
        <ul className="hidden gap-5 text-sm xl:flex">
          {links.map(([label, href]) => (
            <li key={href}><a className="hover:text-cyan-300 transition-colors" href={href}>{label}</a></li>
          ))}
        </ul>
        <button className="xl:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul className="glass mx-4 rounded-2xl p-4 xl:hidden">
          {links.map(([label, href]) => (
            <li key={href}>
              <a className="block py-2" href={href} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
