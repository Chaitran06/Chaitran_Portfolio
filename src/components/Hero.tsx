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
      <div className="grid gap-12 pb-12 pt-10 sm:pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-14 lg:pt-[min(3rem,4vh)]">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="reveal label">01 — Introduction</p>
          <h1 className="reveal mt-[min(1.5rem,2.5vh)] text-[clamp(3.25rem,14vw,4.5rem)] lg:text-[clamp(3rem,min(8vw,13.5vh),7rem)] leading-[0.88] tracking-[-0.035em] text-ink [animation-delay:60ms]">
            V. Sree
            <br />
            <em className="text-forest">Chaitran.</em>
          </h1>
          {/* Who and where, right under the name: designation, then degree and institute. */}
          <div className="reveal mt-[min(1.5rem,3vh)] max-w-[34rem] border-t border-ink pt-[min(1rem,2vh)] [animation-delay:100ms]">
            <p className="text-[clamp(1.1rem,1.5vw,1.35rem)] font-semibold tracking-[-0.015em] text-ink">{profile.designation}</p>
            <p className="mt-1.5 flex items-center gap-2.5 text-[14.5px] text-stone">
              <img
                src={profile.affiliation.logo}
                alt=""
                width={22}
                height={22}
                className="h-[22px] w-[22px] shrink-0 object-contain"
              />
              <span>
                <span className="font-semibold text-forest">{profile.affiliation.degree}</span> · {profile.affiliation.school}
              </span>
            </p>
          </div>
          <p className="reveal mt-[min(1rem,2vh)] max-w-[34rem] text-[17px] leading-relaxed text-stone [animation-delay:140ms]">{profile.intro}</p>

          <div className="reveal mt-[min(1.75rem,3.5vh)] flex flex-wrap items-center gap-x-6 gap-y-4 [animation-delay:180ms]">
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

          <ul className="reveal mt-[min(1.75rem,3.5vh)] flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] text-stone [animation-delay:240ms]">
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

        <figure className="reveal flex w-full flex-col lg:col-span-5 lg:max-w-[29rem] lg:justify-self-end [animation-delay:150ms]">
          <ChatPanel open={chatOpen} onToggle={onToggleChat} seed={chatSeed} onSeedUsed={onSeedUsed} />
        </figure>
      </div>
    </section>
  );
}
