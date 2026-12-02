import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import { getHomePage, getProjects, getServices } from '@/lib/content';
import { buildMetadata, personJsonLd, professionalServiceJsonLd } from '@/lib/seo';
import { Hero } from '@/components/sections/Hero';
import { ServicesHighlight } from '@/components/sections/ServicesHighlight';
import { TechStackBanner } from '@/components/sections/TechStackBanner';
import { ProjectsHighlight } from '@/components/sections/ProjectsHighlight';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { Bio } from '@/components/sections/Bio';
import { CtaBanner } from '@/components/sections/CtaBanner';
import { JsonLd } from '@/components/ui/JsonLd';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const { meta } = getHomePage(locale);
  return buildMetadata({ locale, path: '', title: meta.title, description: meta.description });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const c = await getTranslations('common');
  const pt = await getTranslations('projectType');
  const { meta } = getHomePage(locale);
  const services = getServices(locale).map((s) => s.meta);
  const allProjects = getProjects(locale).map((p) => p.meta);
  // The running app has its own showcase section after the hero, so it is
  // looked up here, before the Featured work grid excludes it (otherwise
  // the showcase itself would disappear too).
  const running = allProjects.find((p) => p.id === 'running-app');
  // Homepage stays business-focused: consumer/hobby projects live on /portfolio only.
  // The running app is excluded from the grid because it already has its own
  // showcase section directly after the hero; listing it again in Featured
  // work duplicated it on the home page.
  const projects = allProjects.filter((p) => p.featured && !p.consumer && p.id !== 'running-app');
  const typeLabels = { 'web-app': pt('web-app'), bot: pt('bot'), 'mobile-app': pt('mobile-app'), website: pt('website'), tool: pt('tool') };

  return (
    <>
      <JsonLd data={personJsonLd(locale)} />
      <JsonLd data={professionalServiceJsonLd(locale)} />
      <Hero hero={meta.hero} image={running?.image} imageAlt={running?.imageAlt} />
      {/* Running feature: the phone screenshot now lives in the hero, so this
          section keeps only the words (outcome + portfolio link) instead of
          showing the same image twice. */}
      {running && (
        <Section title={running.title} lead={running.summary}>
          {running.result && <p className="max-w-2xl text-lg leading-8 text-fg">{running.result}</p>}
          <div className="mt-6">
            <ButtonLink href="/portfolio#running-app" variant="secondary">
              {c('viewAppDetails')}
            </ButtonLink>
          </div>
        </Section>
      )}
      <ServicesHighlight title={t('servicesTitle')} items={services} viewAll={c('viewAll')} />
      <TechStackBanner title={t('techTitle')} lead={t('techLead')} />
      <ProjectsHighlight title={t('projectsTitle')} lead={t('projectsLead')} items={projects} typeLabels={typeLabels} viewAll={c('viewAll')} />
      <ProcessSteps
        title={t('processTitle')}
        steps={[1, 2, 3].map((n) => ({ title: t(`step${n}Title` as never), text: t(`step${n}Text` as never) }))}
      />
      <Bio title={t('bioTitle')} text={t('bioText')} />
      {/* Short-form heading/text are locale-conditional literals here (no
          messages keys): the banner welcomes website buyers as well as
          automation clients, matching the form's own wording below. */}
      <CtaBanner
        title={locale === 'fa' ? 'دربارهٔ پروژه‌تان بگویید' : 'Tell me about your project'}
        text={
          locale === 'fa'
            ? 'چه سایتی نیاز دارید یا کدام کار تکراری تیم‌تان را می‌خواهید ساده‌تر کنید؟ مشاوره‌ی اول رایگان است و نظر صادقانه‌ام را می‌شنوید.'
            : 'What kind of website do you need, or which repetitive task would you like to simplify? The first consultation is free, and you will get my honest opinion.'
        }
      />
    </>
  );
}
