"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useSite } from "@/components/site-provider";
import { ActionLink } from "@/components/ui";
import { caseStudies, caseStudyContent, siteContent } from "@/data/content";

type CaseStudy = (typeof caseStudies)[number];

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const { locale } = useSite();
  const copy = caseStudyContent[locale];
  const details = copy.caseStudies[study.slug];
  const categoryCopy = siteContent[locale].work.categories;
  const categoryLabel = study.category === "3D Visual Design"
    ? categoryCopy.visual
    : study.category === "Graphic Design"
      ? categoryCopy.graphic
      : categoryCopy.fashion;
  const studyIndex = caseStudies.findIndex((item) => item.slug === study.slug);
  const previousStudy = caseStudies[(studyIndex + caseStudies.length - 1) % caseStudies.length];
  const nextStudy = caseStudies[(studyIndex + 1) % caseStudies.length];

  return (
    <article className="content-page case-study-page">
      <header className="content-width case-study-header">
        <nav className="breadcrumb" aria-label={siteContent[locale].ui.breadcrumbLabel}>
          <Link href="/">{siteContent[locale].ui.homeBreadcrumb}</Link>
          <span aria-hidden="true">/</span>
          <Link href="/work">{copy.breadcrumb}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{study.title}</span>
        </nav>
        <p className="eyebrow">{categoryLabel} · {copy.visualAnalysisLabel}</p>
        <h1>{study.title}</h1>
        <p className="case-study-intro">{details.intro}</p>
      </header>

      <div className="content-width case-study-overview">
        <figure className="case-study-artwork">
          <Image
            src={study.image}
            alt={details.imageAlt}
            width={study.imageWidth}
            height={study.imageHeight}
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 70vw, 760px"
            preload
          />
          <figcaption>{copy.finalArtworkLabel}</figcaption>
        </figure>

        <aside className="case-study-facts" aria-label={locale === "bn" ? "প্রকল্পের তথ্য" : "Project details"}>
          <div className="case-study-fact">
            <span className="section-index">{copy.roleLabel}</span>
            <p>{copy.role}</p>
          </div>
          <div className="case-study-fact">
            <span className="section-index">{siteContent[locale].ui.disciplinesEyebrow}</span>
            <p>{categoryLabel}</p>
          </div>
          <div className="case-study-fact">
            <span className="section-index">{copy.toolsLabel}</span>
            <ul className="case-study-tools">
              {study.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            {"toolNote" in details && <p className="case-study-tool-note">{details.toolNote}</p>}
          </div>
        </aside>
      </div>

      <section className="content-width case-study-analysis" aria-labelledby="visual-analysis-title">
        <div>
          <p className="eyebrow">{copy.visualAnalysisLabel}</p>
          <h2 id="visual-analysis-title">{study.title}</h2>
          <p className="case-study-analysis-copy">{details.analysis}</p>
        </div>
        <ul className="case-study-decisions">
          {details.decisions.map((decision) => <li key={decision}>{decision}</li>)}
        </ul>
      </section>

      <aside className="content-width case-study-note" role="note">
        <p>{copy.visualAnalysisNote}</p>
        <p>{copy.softwareNote}</p>
      </aside>

      <footer className="content-width case-study-footer">
        <Link className="case-study-back" href="/work">
          <ArrowLeft size={16} />{copy.backToWork}
        </Link>
        <ActionLink href={study.url} external>
          {copy.viewOnBehance}
        </ActionLink>
      </footer>

      <nav className="content-width case-study-pagination" aria-label={locale === "bn" ? "অন্যান্য প্রকল্প" : "More projects"}>
        <Link href={`/work/${previousStudy.slug}`} rel="prev">
          <span className="section-index">{locale === "bn" ? "আগের প্রকল্প" : "Previous project"}</span>
          <span><ArrowLeft size={15} />{previousStudy.title}</span>
        </Link>
        <Link href={`/work/${nextStudy.slug}`} rel="next">
          <span className="section-index">{locale === "bn" ? "পরের প্রকল্প" : "Next project"}</span>
          <span>{nextStudy.title}<ArrowRight size={15} /></span>
        </Link>
      </nav>
    </article>
  );
}
