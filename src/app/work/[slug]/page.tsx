import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/components/case-study-page";
import { caseStudies } from "@/data/content";

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  if (!study) {
    return { title: "Project not found | Israt Jahan Shila" };
  }

  return {
    title: `${study.title} | Israt Jahan Shila`,
    description: `Visual analysis of ${study.title}, a ${study.category.toLowerCase()} project by Israt Jahan Shila.`,
    openGraph: {
      type: "article",
      title: `${study.title} | Israt Jahan Shila`,
      ...(siteUrl
        ? { images: [{ url: new URL(study.image, siteUrl).toString(), width: study.imageWidth, height: study.imageHeight, alt: study.title }] }
        : {}),
    },
  };
}

export default async function ProjectCaseStudy({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) notFound();

  return <CaseStudyPage study={study} />;
}
