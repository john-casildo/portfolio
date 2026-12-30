import type {Metadata} from 'next';
import Image from 'next/image';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {ProjectCard} from '@/components/sections/ProjectCard';
import {featuredFirst} from '@/components/sections/ProjectsSection';
import {StackLogos} from '@/components/ui/StackLogos';
import {getProjects} from '@/lib/projects';
import {site} from '@/lib/site';

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  return {robots: {index: false, follow: false}, alternates: {canonical: `/${locale}/showcase`}};
}

export default async function ShowcasePage({params}: Props) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const tHero = await getTranslations('Hero');
  const tAbout = await getTranslations('About');
  const t = await getTranslations('Projects');
  const labels = {featured: t('featured'), viewCase: t('viewCase'), stack: t('stack'), live: t('live'), liveLabel: t('liveLabel')};

  return (
    <div className="bg-paper/90">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <section aria-labelledby="showcase-title" className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p aria-hidden="true" className="w-fit -rotate-3 font-tag text-2xl">{tHero('tag')}</p>
            <h1 id="showcase-title" className="ink-shadow mt-2 font-display text-[3.1rem] leading-[0.95] text-red sm:text-7xl lg:text-8xl">{tHero('name')}</h1>
            <p className="mt-6 max-w-2xl text-lg">{tAbout('bio')}</p>
            <h2 className="mt-8 font-bold">{tAbout('stackTitle')}</h2>
            <StackLogos items={site.stack} label={tAbout('stackTitle')} />
          </div>
          <Image src="/avatar.png" alt="" width={600} height={1000} className="mx-auto hidden h-auto max-h-[32rem] w-auto md:block" />
        </section>
        <section aria-labelledby="showcase-work" className="mt-16">
          <h2 id="showcase-work" className="ink-shadow font-display text-5xl leading-none">{t('title')}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredFirst(getProjects(locale)).map((project) => (
              <ProjectCard key={project.slug} project={{...project, live: undefined, repo: undefined}} labels={labels} basePath="/showcase" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
