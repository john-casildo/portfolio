import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {CaseStudy} from '@/components/sections/CaseStudy';
import {routing} from '@/i18n/routing';
import {getProject, getSlugs, validateContent} from '@/lib/projects';

type Params = {locale: string; slug: string};

export function generateStaticParams(): Params[] {
  validateContent();
  return routing.locales.flatMap((locale) => getSlugs().map((slug) => ({locale, slug})));
}

export async function generateMetadata({params}: {params: Promise<Params>}): Promise<Metadata> {
  const {locale, slug} = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const project = getProject(slug, locale);
  if (!project) return {};
  return {
    title: `${project.title} — John Casildo`,
    description: project.summary,
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: Object.fromEntries(routing.locales.map((l) => [l, `/${l}/projects/${slug}`])),
    },
  };
}

export default async function ProjectPage({params}: {params: Promise<Params>}) {
  const {locale, slug} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const project = getProject(slug, locale);
  if (!project) notFound();

  return <CaseStudy project={project} />;
}
