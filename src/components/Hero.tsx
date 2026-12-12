import { profile } from "../data/profile";
import ChatPanel from "./ChatPanel";

export default function Hero({
  chatOpen,
  onToggleChat,
  chatSeed,
  onSeedUsed,
}: {
  chatOpen: boolean;
  onToggleChat: () => void;
  chatSeed: string | null;
  onSeedUsed: () => void;
}) {
  return (
    <section id="top" aria-label="Introduction">
      <div className="grid gap-12 pb-12 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-14 lg:pt-14">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="reveal label">01 — Introduction</p>
          <h1 className="reveal mt-7 text-[clamp(4rem,10vw,8.5rem)] leading-[0.86] tracking-[-0.035em] text-ink [animation-delay:60ms]">
            V. Sree
            <br />
            <em className="text-forest">Chaitran.</em>
          </h1>
          <p className="reveal mt-8 max-w-[34rem] text-lg leading-relaxed text-stone [animation-delay:120ms]">{profile.intro}</p>

          <div className="reveal mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:180ms]">
            <a href="#projects" className="btn-primary">
              Explore selected work ↘
            </a>
            <a href="#match" className="link text-[13px] font-semibold">
              Match your JD ↗
            </a>
            <a href={profile.resumeUrl} download className="link text-[13px] font-semibold">
              Download résumé ↓
            </a>
          </div>

          <ul className="reveal mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] text-stone [animation-delay:240ms]">
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer" className="link">
                GitHub ↗
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="link">
                {profile.email}
              </a>
            </li>
          </ul>
        </div>

        <figure className="reveal flex flex-col lg:col-span-5 [animation-delay:150ms]">
          <ChatPanel open={chatOpen} onToggle={onToggleChat} seed={chatSeed} onSeedUsed={onSeedUsed} />
        </figure>
      </div>
    </section>
  );
}
