import type { ReactNode } from "react";

type Props = {
  id: string;
  title: string;
  lead?: ReactNode;
  children: ReactNode;
  className?: string;
};

/** Shared section frame: title column on the left at desktop, content on the right. */
export function Section({ id, title, lead, children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`lazy-section border-t border-line ${className}`}>
      <div className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8 md:py-28">
        <div className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-12">
          <h2 id={`${id}-title`} className="h2 lg:col-span-5">
            {title}
          </h2>
          {lead && <div className="measure text-muted lg:col-span-6 lg:col-start-7 lg:pt-2">{lead}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}
