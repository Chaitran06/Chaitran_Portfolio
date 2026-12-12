import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Editorial section: numbered index on the left, serif heading on the right, thin rule above. */
export default function Section({
  id,
  index,
  title,
  subtitle,
  children,
}: {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-ink py-16 sm:py-20 lg:py-24">
      <Reveal className="mb-10 grid gap-4 md:grid-cols-12 md:gap-8 lg:mb-14">
        <p className="label md:col-span-3 md:pt-4">{index}</p>
        <div className="md:col-span-9">
          <h2 className="text-[clamp(2.6rem,6vw,4.75rem)] leading-[0.95] tracking-[-0.02em] text-ink">{title}</h2>
          {subtitle && <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-stone">{subtitle}</p>}
        </div>
      </Reveal>
      {children}
    </section>
  );
}
