import {hasLocale} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {Link} from '@/i18n/navigation';
import {LocaleToggle} from '@/components/ui/LocaleToggle';
import {Footer} from '@/components/ui/Footer';
import {JCStamp} from '@/components/zine/JCStamp';
import {Ticker} from '@/components/zine/Ticker';
import {EdgeGraffiti} from '@/components/zine/Graffiti';
import {site} from '@/lib/site';

type Props = {children: React.ReactNode; params: Promise<{locale: string}>};

// Contact-free version for freelance platforms that don't allow contact details before a contract.
// Nothing here may link to the full site, the CV, a code repo, a live project or a social profile.
export default async function ShowcaseLayout({children, params}: Props) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <>
      <header className="sticky top-0 z-30 border-b-[3px] border-ink bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-x-4 px-4 py-2 md:py-3">
          <Link href="/showcase" aria-label={site.name} className="inline-flex min-h-12 min-w-12 items-center">
            <JCStamp rough={false} className="h-10 w-10 text-red" />
          </Link>
          <LocaleToggle />
        </div>
      </header>
      <Ticker />
      <main id="main" className="relative">
        <EdgeGraffiti />
        {children}
      </main>
      <Footer />
    </>
  );
}
