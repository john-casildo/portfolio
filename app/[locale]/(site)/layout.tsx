import {getTranslations, setRequestLocale} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {Header} from '@/components/ui/Header';
import {Footer} from '@/components/ui/Footer';
import {Ticker} from '@/components/zine/Ticker';
import {EdgeGraffiti} from '@/components/zine/Graffiti';
import {resumeUrl} from '@/lib/site';
import {CvDialog} from '@/components/ui/CvDialog';
import cvEn from '@/assets/cv/John_Casildo_CV_EN.jpg';
import cvEs from '@/assets/cv/John_Casildo_CV_ES.jpg';

type Props = {children: React.ReactNode; params: Promise<{locale: string}>};

// The full site: navigation, contact links and the CV viewer.
export default async function SiteLayout({children, params}: Props) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const tSocial = await getTranslations('Social');

  return (
    <>
      <Header />
      <Ticker />
      <main id="main" className="relative">
        <EdgeGraffiti />
        {children}
      </main>
      <Ticker />
      <Footer />
      <CvDialog
        image={locale === 'es' ? cvEs : cvEn}
        pdfHref={resumeUrl(locale)}
        labels={{title: tSocial('cvTitle'), download: tSocial('download'), close: tSocial('close'), openTab: tSocial('openTab'), alt: tSocial('cvAlt')}}
      />
    </>
  );
}
