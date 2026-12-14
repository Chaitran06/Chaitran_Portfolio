import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#match", label: "JD Match" },
  { href: "#journey", label: "Background" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ chatOpen, onToggleChat }: { chatOpen: boolean; onToggleChat: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper">
      <nav className="mx-auto flex h-[72px] max-w-page items-center justify-between gap-6 px-5 sm:px-10 lg:px-14">
        <a href="#top" className="text-[19px] font-extrabold tracking-[-0.06em] text-ink">
          chaitran<span className="font-semibold text-stone">/portfolio</span>
        </a>
        <div className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="link text-[13px] font-semibold text-ink decoration-transparent">
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="link hidden text-[13px] font-semibold sm:inline">
            Résumé ↗
          </a>
          <button onClick={onToggleChat} aria-pressed={chatOpen} className="btn-primary !min-h-[40px] !px-4 !py-2">
            {chatOpen ? "Minimise Proxy" : "Open Proxy"}
          </button>
          <button onClick={() => setOpen(!open)} className="icon-btn lg:hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-rule bg-paper px-5 py-2 lg:hidden">
          {[...LINKS, { href: profile.resumeUrl, label: "Résumé (PDF)" }].map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-rule py-3 text-sm font-semibold last:border-0">
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
