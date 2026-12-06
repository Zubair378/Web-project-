import Link from "next/link";
import type { ReactNode } from "react";

export interface SectionCardProps {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  href?: string;
  linkLabel?: string;
}

export function SectionCard({
  title,
  eyebrow = "A LITTLE DETAIL",
  children,
  href,
  linkLabel = "Explore →",
}: SectionCardProps) {
  return (
    <section className="panel flex flex-col justify-between">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2 className="my-2 mb-4 font-serif text-[27px] font-normal text-[#173943]">
          {title}
        </h2>
        {children}
      </div>
      {href ? (
        <Link className="eyebrow mt-5 inline-block hover:text-[#d47e6c]" href={href}>
          {linkLabel}
        </Link>
      ) : null}
    </section>
  );
}
