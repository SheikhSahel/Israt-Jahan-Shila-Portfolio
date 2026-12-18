"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSite } from "@/components/site-provider";
import { siteContent } from "@/data/content";

export function PageHeader({ page, eyebrow, title, intro }: { page: string; eyebrow: string; title: string; intro: string }) {
  const { locale } = useSite();
  return (
    <section className="page-header content-width">
      <nav className="breadcrumb" aria-label={siteContent[locale].ui.breadcrumbLabel}>
        <Link href="/">{siteContent[locale].ui.homeBreadcrumb}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{page}</span>
      </nav>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-intro">{intro}</p>
      </motion.div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <div className="section-heading">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function ActionLink({ href, children, secondary = false, external = false }: { href: string; children: ReactNode; secondary?: boolean; external?: boolean }) {
  const className = `button-link${secondary ? " button-link--secondary" : ""}`;
  if (external) {
    return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowRight size={16} /></a>;
  }
  return <Link className={className} href={href}>{children}<ArrowRight size={16} /></Link>;
}

export function PageTitleFrom({ page, type }: { page: "about" | "journey" | "work" | "credentials"; type: "header" }) {
  const { locale } = useSite();
  const content = siteContent[locale][page];
  return <PageHeader page={content.breadcrumb} eyebrow={content.eyebrow} title={content.title} intro={content.intro} />;
}
