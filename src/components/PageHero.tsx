import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  lead?: string;
  crumb?: { label: string; href?: string };
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, lead, crumb, children }: Props) {
  return (
    <section className="page-hero">
      <div className="container">
        <nav className="breadcrumb" aria-label="Sayfa konumu">
          <Link href="/">Ana Sayfa</Link>
          <span aria-hidden="true">/</span>
          {crumb?.href ? (
            <>
              <Link href={crumb.href}>{crumb.label}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{title}</span>
            </>
          ) : (
            <span aria-current="page">{crumb?.label ?? title}</span>
          )}
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {lead ? <p>{lead}</p> : null}
        {children}
      </div>
    </section>
  );
}
