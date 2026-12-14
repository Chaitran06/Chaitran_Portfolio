import { profile } from "../data/profile";

/** Matte forest-green contact block and a minimal footer line. */
export default function Footer() {
  return (
    <>
      <section id="contact" className="mx-auto max-w-page scroll-mt-20 px-5 pb-4 pt-2 sm:px-10 lg:px-14">
        <div className="bg-forest px-6 py-12 text-paper sm:px-12 sm:py-14 lg:px-16">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-sage">07 / Contact</p>
          <h2 className="mt-5 max-w-3xl text-balance text-[clamp(2.25rem,4.6vw,4rem)] leading-[1] tracking-[-0.02em]">
            Good work starts with a conversation.
          </h2>
          <p className="mt-5 max-w-2xl text-pretty text-[17px] leading-relaxed text-sage">
            I'm open to {profile.openTo}. Email is the fastest way to reach me.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-[44px] items-center bg-paper px-5 py-2.5 text-[13px] font-semibold text-ink transition-colors duration-200 hover:bg-sage"
            >
              {profile.email}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-[13px] font-semibold underline decoration-sage/50 underline-offset-[5px] hover:decoration-paper">
              LinkedIn ↗
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-[13px] font-semibold underline decoration-sage/50 underline-offset-[5px] hover:decoration-paper">
              GitHub ↗
            </a>
            <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="text-[13px] font-semibold underline decoration-sage/50 underline-offset-[5px] hover:decoration-paper">
              Résumé ↗
            </a>
          </div>
        </div>
      </section>
      <footer id="site-footer" className="mx-auto flex max-w-page flex-wrap justify-between gap-3 px-5 pb-8 pt-4 text-[12px] text-stone sm:px-10 lg:px-14">
        <span>
          © {new Date().getFullYear()} {profile.fullName}
        </span>
        <a href="#top" className="link">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
