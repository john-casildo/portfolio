import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {CaseStudy} from '@/components/sections/CaseStudy';
import {routing} from '@/i18n/routing';
import {getProject, getSlugs} from '@/lib/projects';

type Params = {locale: string; slug: string};

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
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
    robots: {index: false, follow: false},
    alternates: {canonical: `/${locale}/showcase/${slug}`},
  };
}

export default async function ShowcaseProjectPage({params}: {params: Promise<Params>}) {
  const {locale, slug} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const project = getProject(slug, locale);
  if (!project) notFound();
  return <CaseStudy project={project} contactFree />;
}
