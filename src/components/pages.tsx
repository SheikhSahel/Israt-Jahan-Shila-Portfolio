"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  ChevronRight,
  Globe2,
  GraduationCap,
  Layers3,
  Palette,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { BEHANCE_PROFILE_URL, behanceProjects, caseStudies, siteContent } from "@/data/content";
import type { ProjectCategory } from "@/data/content";
import { useSite } from "@/components/site-provider";
import { ActionLink, PageTitleFrom, SectionHeading } from "@/components/ui";

function MonogramCrest() {
  const { locale } = useSite();
  const ui = siteContent[locale].ui;
  return (
    <div className="crest-card" aria-label={ui.crestAria}>
      <div className="crest-topline"><span>{ui.crestEstablished}</span><span className="crest-star">✳</span><span>{ui.crestPractice}</span></div>
      <div className="crest-art">
        <div className="crest-orbit crest-orbit--one" />
        <div className="crest-orbit crest-orbit--two" />
        <div className="crest-orbit crest-orbit--three" />
        <div className="crest-diamond" />
        <div className="crest-glyph">I<span>J</span>S</div>
        <span className="crest-point crest-point--one" />
        <span className="crest-point crest-point--two" />
      </div>
      <div className="crest-caption"><span className="crest-line" /><span>Israt · Jahan · Shila</span><span className="crest-line" /></div>
      <div className="crest-bottomline">{ui.crestDisciplines[0]} <i>✦</i> {ui.crestDisciplines[1]} <i>✦</i> {ui.crestDisciplines[2]}</div>
    </div>
  );
}

export function HomePage() {
  const { locale } = useSite();
  const copy = siteContent[locale].home;
  return (
    <div className="home-page">
      <section className="hero-section content-width">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="eyebrow eyebrow-with-mark"><span className="eyebrow-mark" />{copy.eyebrow}</div>
          <h1>{copy.title}</h1>
          <p className="hero-intro">{copy.intro}</p>
          <div className="hero-actions">
            <ActionLink href="/work">{copy.ctaWork}</ActionLink>
            <ActionLink href="/journey" secondary>{copy.ctaJourney}</ActionLink>
          </div>
          <div className="hero-signature"><span className="signature-rule" />{siteContent[locale].ui.heroSignature}</div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.12 }}>
          <div className="visual-index">01 <span>—</span> 05</div>
          <MonogramCrest />
          <div className="visual-note"><span className="teal-pip" />{copy.crestLabel}</div>
        </motion.div>
      </section>

      <section className="metrics-section content-width" aria-label={siteContent[locale].ui.highlightsLabel}>
        {copy.highlights.map((item, index) => (
          <motion.div className="metric-card" key={item.value} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ delay: index * 0.08 }}>
            <span className="metric-index">0{index + 1}</span><strong>{item.value}</strong><span>{item.label}</span>
          </motion.div>
        ))}
      </section>

      <section className="explore-section content-width">
        <SectionHeading eyebrow={copy.exploreEyebrow} title={copy.exploreTitle} />
        <div className="explore-grid">
          {copy.explore.map((item, index) => (
            <Link href={item.href} className="explore-card" key={item.href}>
              <span className="explore-number">0{index + 1}</span>
              <div><h3>{item.title}</h3><p>{item.text}</p></div>
              <ArrowDownRight className="explore-arrow" size={19} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  const { locale } = useSite();
  const copy = siteContent[locale].about;
  const icons = [<Sparkles key="spark" />, <Palette key="palette" />, <Layers3 key="layers" />];
  return (
    <div className="content-page">
      <PageTitleFrom page="about" type="header" />
      <section className="content-width story-section">
        <div className="story-grid">
          <div className="story-label"><span className="section-index">01 / {siteContent[locale].ui.storyLabel}</span><span className="story-vertical">{siteContent[locale].ui.storyLocation}</span></div>
          <div className="story-content">
            <h2>{copy.storyTitle}</h2><p>{copy.storyText}</p>
            <div className="value-tags">{copy.values.map((value) => <span key={value}><Check size={14} />{value}</span>)}</div>
          </div>
          <div className="story-art">
            <div className="story-art-ring" /><span className="story-art-number">IJS</span>
            <span className="story-art-copy">{siteContent[locale].ui.storyArtLabel}</span>
          </div>
        </div>
      </section>
      <section className="content-width disciplines-section">
        <SectionHeading eyebrow={siteContent[locale].ui.disciplinesEyebrow} title={copy.disciplinesTitle} />
        <div className="discipline-grid">
          {copy.disciplines.map((item, index) => (
            <motion.article className="discipline-card" key={item.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.09 }}>
              <div className={`discipline-icon discipline-icon--${index + 1}`}>{icons[index]}</div>
              <span className="discipline-count">0{index + 1}</span>
              <p className="discipline-english">{item.english}</p><h3>{item.title}</h3><p className="discipline-description">{item.text}</p>
              <div className="tag-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

export function JourneyPage() {
  const { locale } = useSite();
  const copy = siteContent[locale].journey;
  return (
    <div className="content-page">
      <PageTitleFrom page="journey" type="header" />
      <section className="content-width timeline-section">
        <div className="timeline-intro"><span className="section-index">01 / {siteContent[locale].ui.milestonesLabel}</span><p>{siteContent[locale].ui.milestonesIntro}</p></div>
        <div className="timeline">
          {copy.milestones.map((item, index) => (
            <motion.article className="timeline-item" key={item.year} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45, delay: index * 0.04 }}>
              <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
              <div className="timeline-year">{item.year}</div>
              <div className="timeline-copy"><h2>{item.title}</h2><p className="timeline-place">{item.place}</p><p>{item.text}</p></div>
              <ArrowDownRight className="timeline-arrow" size={18} />
            </motion.article>
          ))}
        </div>
      </section>
      <section className="content-width journey-travel">
        <div className="travel-art"><Globe2 size={32} strokeWidth={1.2} /><div className="travel-orbit" /><span>23° 42′ N<br />90° 24′ E</span></div>
        <div className="travel-copy">
          <p className="eyebrow">{copy.travelsEyebrow}</p><h2>{copy.travelsTitle}</h2><p>{copy.travelsText}</p>
          <div className="country-list">{copy.countries.map((country) => <span key={country}>{country}</span>)}</div>
        </div>
      </section>
    </div>
  );
}

export function WorkPage() {
  const { locale } = useSite();
  const copy = siteContent[locale].work;
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selected, setSelected] = useState<(typeof behanceProjects)[number] | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalOpenerRef = useRef<HTMLElement | null>(null);
  const closingRef = useRef(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const filterValues: Array<"all" | ProjectCategory> = ["all", "3D Visual Design", "Graphic Design", "Fashion Design"];
  const categoryLabel = (category: string) => {
    if (category === "3D Visual Design") return copy.categories.visual;
    if (category === "Graphic Design") return copy.categories.graphic;
    if (category === "Fashion Design") return copy.categories.fashion;
    return category;
  };
  const projects = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase();
    return behanceProjects.filter((project) => {
      const matchesCategory = filter === "all" || project.category === filter;
      const matchesSearch = !query
        || project.title.toLocaleLowerCase().includes(query)
        || categoryLabel(project.category).toLocaleLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [filter, locale, searchQuery]);
  const selectedIndex = selected ? projects.findIndex((project) => project.title === selected.title) : -1;

  const moveSelectedProject = useCallback((offset: number) => {
    if (selectedIndex < 0 || projects.length < 2) return;
    const nextIndex = (selectedIndex + offset + projects.length) % projects.length;
    setSelected(projects[nextIndex]);
  }, [projects, selectedIndex]);
  const moveSelectedProjectRef = useRef(moveSelectedProject);
  moveSelectedProjectRef.current = moveSelectedProject;
  const isModalOpen = selected !== null;

  const closeProjectPreview = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setIsClosing(true);
  };

  useEffect(() => {
    const focusSearchOnSlash = (event: KeyboardEvent) => {
      const target = event.target;
      const isEditing = target instanceof HTMLElement
        && (target.isContentEditable || target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement);
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey || isEditing || selected) return;
      event.preventDefault();
      searchInputRef.current?.focus();
    };

    document.addEventListener("keydown", focusSearchOnSlash);
    return () => document.removeEventListener("keydown", focusSearchOnSlash);
  }, [selected]);

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !closingRef.current) {
        event.preventDefault();
        closeProjectPreview();
        return;
      }

      if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && !closingRef.current) {
        event.preventDefault();
        moveSelectedProjectRef.current(event.key === "ArrowLeft" ? -1 : 1);
        return;
      }

      if (event.key !== "Tab") return;
      const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusableElements?.length) {
        event.preventDefault();
        modalRef.current?.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (isModalOpen) {
      closeButtonRef.current?.focus();
    } else {
      modalOpenerRef.current?.focus();
      modalOpenerRef.current = null;
      closingRef.current = false;
    }
  }, [isModalOpen]);

  return (
    <div className="content-page">
      <PageTitleFrom page="work" type="header" />
      <section className="content-width portfolio-section">
        <div className="portfolio-toolbar">
          <span className="section-index" aria-live="polite" aria-atomic="true">
            {siteContent[locale].ui.collectionLabel} <span className="toolbar-count">· {projects.length} {copy.resultsLabel}</span>
          </span>
          <div className="portfolio-controls">
            <label className="portfolio-search">
              <Search size={16} aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchLabel}
                aria-keyshortcuts="/"
              />
              {!searchQuery && <kbd aria-hidden="true">/</kbd>}
              {searchQuery && (
                <button type="button" className="search-clear" onClick={() => setSearchQuery("")} aria-label={copy.clearSearch}>
                  <X size={15} />
                </button>
              )}
            </label>
            <div className="filter-list" role="group" aria-label={siteContent[locale].ui.filterProjects}>
              {copy.filters.map((label, index) => (
                <button
                  type="button"
                  className={filter === filterValues[index] ? "filter-button is-active" : "filter-button"}
                  onClick={() => setFilter(filterValues[index])}
                  aria-pressed={filter === filterValues[index]}
                  key={label}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {projects.length > 0 ? (
          <div className="project-grid" id="project-results">
            {projects.map((project, index) => (
              <motion.article className="project-card" key={project.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ delay: index * 0.06 }}>
                <button
                  type="button"
                  className="project-art"
                  aria-label={`${siteContent[locale].ui.previewProject}: ${project.title}`}
                  onClick={(event) => {
                    modalOpenerRef.current = event.currentTarget;
                    closingRef.current = false;
                    setIsClosing(false);
                    setSelected(project);
                  }}
                >
                  <Image className="project-image" src={project.image} alt="" fill sizes="(max-width: 700px) 46vw, (max-width: 960px) 30vw, 360px" />
                  <span className="art-index">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span><span className="art-label">{categoryLabel(project.category)}</span><span className="art-caption">{project.title}</span><span className="project-open"><ArrowRight size={17} /></span>
                </button>
                <div className="project-info">
                  <div>
                    <h2>{project.title}</h2>
                    <p>{categoryLabel(project.category)}</p>
                    {caseStudies.some((caseStudy) => caseStudy.slug === project.slug) && (
                      <Link className="project-case-link" href={`/work/${project.slug}`}>
                        {copy.caseStudyLink}<ArrowRight size={13} />
                      </Link>
                    )}
                  </div>
                  <ArrowDownRight size={17} />
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="project-empty" role="status">
            <Search size={22} aria-hidden="true" />
            <p>{copy.noResults}</p>
            <button type="button" className="filter-button" onClick={() => { setSearchQuery(""); setFilter("all"); }}>
              {copy.resetFilters}
            </button>
          </div>
        )}
      </section>
      <section className="content-width behance-banner">
        <div className="behance-symbol">Bē</div>
        <div className="behance-copy"><p className="eyebrow">{copy.behanceEyebrow}</p><h2>{copy.behanceTitle}</h2><p>{copy.behanceText}</p></div>
        <ActionLink href={BEHANCE_PROFILE_URL} external>{copy.behanceButton}</ActionLink>
        <span className="banner-orbit" />
      </section>
      <AnimatePresence
        onExitComplete={() => {
          if (!closingRef.current) return;
          setSelected(null);
          setIsClosing(false);
        }}
      >
        {selected && !isClosing && (
          <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeProjectPreview}>
            <motion.div ref={modalRef} className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabIndex={-1} initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: 0.98 }} onClick={(event) => event.stopPropagation()}>
              <button ref={closeButtonRef} type="button" className="icon-button modal-close" onClick={closeProjectPreview} aria-label={copy.modalClose}><X size={18} /></button>
              <div className="modal-art project-art">
                <Image className="project-image" src={selected.image} alt={selected.title} fill sizes="(max-width: 700px) 90vw, 360px" />
                <span className="art-index">{String(selectedIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                <span className="art-caption">{selected.title}</span>
                <button type="button" className="modal-step modal-step--previous" aria-label={copy.previousProject} onClick={() => moveSelectedProject(-1)} disabled={projects.length < 2}>
                  <ChevronLeft size={20} />
                </button>
                <button type="button" className="modal-step modal-step--next" aria-label={copy.nextProject} onClick={() => moveSelectedProject(1)} disabled={projects.length < 2}>
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="modal-content"><p className="eyebrow">{categoryLabel(selected.category)}</p><h2 id="modal-title">{selected.title}</h2><ActionLink href={selected.url} external>{copy.viewOnBehance}</ActionLink></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function CredentialsPage() {
  const { locale } = useSite();
  const copy = siteContent[locale].credentials;
  const credentialIcons = [<Award key="award" />, <Palette key="palette" />, <GraduationCap key="grad" />, <BookOpen key="book" />, <BookOpen key="book2" />];
  return (
    <div className="content-page">
      <PageTitleFrom page="credentials" type="header" />
      <section className="content-width credentials-section">
        <div className="credential-heading"><SectionHeading eyebrow={siteContent[locale].ui.learningMap} title={copy.vaultTitle} /><span className="section-index">05 / 05</span></div>
        <div className="credential-list">
          {copy.credentials.map((item, index) => (
            <motion.article className="credential-row" key={item.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.05 }}>
              <div className="credential-icon">{credentialIcons[index]}</div><span className="credential-index">0{index + 1}</span><div className="credential-main"><h2>{item.title}</h2><p>{item.institution}</p></div><span className="credential-detail">{item.detail}</span><Check className="credential-check" size={17} />
            </motion.article>
          ))}
        </div>
      </section>
      <section className="content-width connect-card">
        <div className="connect-card-top"><span className="connect-icon"><BriefcaseBusiness size={19} /></span><span className="section-index">{copy.connectEyebrow}</span><span className="connect-status"><span />{siteContent[locale].ui.openForConnections}</span></div>
        <div className="connect-card-body"><div><h2>{copy.connectTitle}</h2><p>{copy.connectText}</p></div><div className="connect-action"><ActionLink href={BEHANCE_PROFILE_URL} external>{copy.connectButton}</ActionLink><span><Check size={13} />{copy.privacyNote}</span></div></div>
        <div className="connect-decoration">IJS<span>✳</span></div>
      </section>
    </div>
  );
}
