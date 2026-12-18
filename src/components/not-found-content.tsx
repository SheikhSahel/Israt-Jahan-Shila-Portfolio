"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { siteContent } from "@/data/content";

export function NotFoundContent() {
  const { locale } = useSite();
  const copy = siteContent[locale].notFound;

  return (
    <section className="not-found content-width">
      <span className="not-found-code" aria-hidden="true">404</span>
      <div className="not-found-content">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
        <div className="not-found-actions">
          <Link className="button-link" href="/">
            {copy.home}<ArrowRight size={16} />
          </Link>
          <Link className="button-link button-link--secondary" href="/work">
            {copy.work}<ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
