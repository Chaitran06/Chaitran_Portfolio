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
    <section id={id} className="border-t border-ink py-14 sm:py-16 lg:py-20">
      <Reveal className="mb-8 grid gap-3 md:grid-cols-12 md:gap-8 lg:mb-10">
        <p className="label md:col-span-3 md:pt-3">{index}</p>
        <div className="md:col-span-9">
          <h2 className="text-balance text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1] tracking-[-0.02em] text-ink">{title}</h2>
          {subtitle && <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-stone">{subtitle}</p>}
        </div>
      </Reveal>
      {children}
    </section>
  );
}
