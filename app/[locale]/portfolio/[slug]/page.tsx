import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { routing } from '@/i18n/routing';
import { getProjects } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Card';
import { ButtonLink, ExternalButtonLink } from '@/components/ui/Button';
import { MdxRenderer } from '@/components/content/MdxRenderer';
import { ProjectGallery } from '@/components/content/ProjectGallery';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => getProjects(locale).map((p) => ({ locale, slug: p.meta.id })));
}

function getProject(locale: string, slug: string) {
  return getProjects(locale).find((p) => p.meta.id === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const project = getProject(locale, slug);
  if (!project) return {};
  const other = routing.locales.find((l) => l !== locale);
  return buildMetadata({
    locale,
    path: `/portfolio/${slug}`,
    title: project.meta.title,
    description: project.meta.summary,
    languagesOverride: other
      ? {
          [locale]: `${site.url}/${locale}/portfolio/${slug}`,
          [other]: `${site.url}/${other}/portfolio/${slug}`,
        }
      : { [locale]: `${site.url}/${locale}/portfolio/${slug}` },
  });
}

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const project = getProject(locale, slug);
  if (!project) notFound();
  const { meta, body } = project;
  const c = await getTranslations('common');
  const t = await getTranslations('portfolio');
  const pt = await getTranslations('projectType');

  return (
    <Container className="max-w-3xl py-14 sm:py-20" as="article">
      <Badge className="self-start">{pt(meta.type)}</Badge>
      <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{meta.title}</h1>
      <p className="mt-3 text-lg leading-8 text-fg-muted">{meta.summary}</p>
      {meta.image && (
        <Image
          src={meta.image}
          alt={meta.imageAlt ?? ''}
          width={960}
          height={540}
          sizes="100vw"
          className="mt-8 aspect-[16/9] w-full rounded-xl object-cover"
        />
      )}
      {meta.gallery && (
        <div className="mt-8">
          <ProjectGallery images={meta.gallery} title={meta.title} />
        </div>
      )}
      <dl className="mt-8 space-y-6">
        {meta.problem && (
          <div>
            <dt className="font-semibold">{t('problem')}</dt>
            <dd className="mt-1 leading-7 text-fg-muted">{meta.problem}</dd>
          </div>
        )}
        {meta.solution && (
          <div>
            <dt className="font-semibold">{t('solution')}</dt>
            <dd className="mt-1 leading-7 text-fg-muted">{meta.solution}</dd>
          </div>
        )}
        {meta.impact && (
          <div>
            <dt className="font-semibold">{t('impact')}</dt>
            <dd className="mt-1 leading-7 text-fg-muted">{meta.impact}</dd>
          </div>
        )}
        {meta.result && (
          <div>
            <dt className="font-semibold">{t('result')}</dt>
            <dd className="mt-1 leading-7 text-fg-muted">{meta.result}</dd>
          </div>
        )}
      </dl>
      <div className="mt-8">
        <MdxRenderer source={body} />
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        {meta.url && <ExternalButtonLink href={meta.url}>{meta.urlLabel ?? c('visit')}</ExternalButtonLink>}
        {meta.githubUrl && (
          <a
            href={meta.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent hover:underline"
          >
            {locale === 'fa' ? 'مشاهدهٔ کد' : 'View source'}
          </a>
        )}
      </div>
      <p className="mt-8 text-sm">
        <span className="font-semibold">{c('role')}: </span>
        <span className="text-fg-muted">{meta.role}</span>
      </p>
      {meta.techStack && <p className="mt-2 text-sm text-fg-muted">{meta.techStack.join(' · ')}</p>}
      <div className="mt-12">
        <ButtonLink href="/portfolio" variant="secondary">
          {c('backToList')}
        </ButtonLink>
      </div>
    </Container>
  );
}
