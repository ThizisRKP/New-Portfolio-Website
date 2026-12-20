import { useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { personalInfo } from "../data/personalInfo";
export const links = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Contact",
];
export default function Nav({
  active,
  theme,
  toggle,
}: {
  active: string;
  theme: string;
  toggle: () => void;
}) {
  const [open, setOpen] = useState(false);
  const item = (l: string) => (
    <a
      key={l}
      href={`#${l.toLowerCase()}`}
      onClick={() => setOpen(false)}
      className={`px-3 py-1.5 rounded-md text-sm transition ${active === l.toLowerCase() ? "accent bg-[var(--surface)]" : "muted hover:text-[var(--text)]"}`}
    >
      {l}
    </a>
  );
  return (
    <header className="fixed top-0 inset-x-0 z-40 glass border-b border-[var(--line)]">
      <nav
        className="max-w-[1080px] mx-auto px-5 h-14 flex items-center justify-between"
        aria-label="Main"
      >
        <a href="#home" className="font-display font-bold">
          {personalInfo.name.split(" ")[0]}
          <span className="accent">.</span>
        </a>
        <div className="hidden md:flex gap-1">{links.map(item)}</div>
        <div className="flex gap-2">
          <button className="p-2" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className="p-2 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden flex flex-col p-3 border-t border-[var(--line)]">
          {links.map(item)}
        </div>
      )}
    </header>
  );
}
