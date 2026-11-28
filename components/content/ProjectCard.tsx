import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Badge, Card } from '@/components/ui/Card';
import type { ProjectMeta } from '@/lib/schemas';

/** Animated or high-res preview (gif/mp4/webm) shown in place of the static screenshot. */
function MediaPreview({ src, alt }: { src: string; alt: string }) {
  if (/\.(mp4|webm)$/i.test(src)) {
    return (
      <video
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className="aspect-[16/9] w-full rounded-xl border border-border object-cover"
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={640}
      height={360}
      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
      className="aspect-[16/9] w-full rounded-xl object-cover"
    />
  );
}

export function ProjectCard({ meta, typeLabel }: { meta: ProjectMeta; typeLabel: string }) {
  const t = useTranslations('projectCard');
  const c = useTranslations('common');
  const locale = useLocale();
  return (
    <Card className="flex h-full flex-col gap-4">
      {/* No image slot at all when the project has no image/mediaPreview. */}
      {meta.mediaPreview ? (
        <MediaPreview src={meta.mediaPreview} alt={meta.imageAlt ?? ''} />
      ) : meta.image ? (
        <Image
          src={meta.image}
          alt={meta.imageAlt ?? ''}
          width={640}
          height={360}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[16/9] w-full rounded-xl object-cover"
        />
      ) : null}
      <Badge className="self-start">{typeLabel}</Badge>
      <h3 className="text-lg font-semibold">{meta.title}</h3>
      <p className="text-sm leading-7 text-fg-muted">{meta.summary}</p>
      {meta.problem && (
        <p className="text-sm leading-6 text-fg-muted">
          <span className="font-medium text-fg">{t('problem')}: </span>
          {meta.problem}
        </p>
      )}
      {meta.solution && (
        <p className="text-sm leading-6 text-fg-muted">
          <span className="font-medium text-fg">{t('built')}: </span>
          {meta.solution}
        </p>
      )}
      {/* Footer pinned to the card bottom so cards in a row end at the same
          height instead of leaving uneven empty space below shorter cards. */}
      {(meta.impact || meta.result || (meta.techStack && meta.techStack.length > 0) || meta.caseStudySlug || meta.githubUrl) && (
        <div className="mt-auto flex flex-col gap-4">
          {(meta.impact || meta.result) && (
            <p className="border-t border-border pt-3 text-sm leading-6 text-fg">
              {meta.impact && (
                <span className="me-2 inline-block rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                  {meta.impact}
                </span>
              )}
              {/* Explicit space: JSX strips the newline between the badge and the
                  result, so without this the two run together in the rendered text
                  ("...languagesSwitching language..."). */}
              {meta.impact && meta.result ? ' ' : null}
              {meta.result}
            </p>
          )}
          {meta.techStack && meta.techStack.length > 0 && (
            <ul aria-label={t('tech')} className="flex flex-wrap gap-1.5">
              {meta.techStack.map((tech) => (
                <li key={tech} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-fg-muted">
                  {tech}
                </li>
              ))}
            </ul>
          )}
          {(meta.caseStudySlug || meta.githubUrl) && (
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1 text-sm font-medium">
              {meta.caseStudySlug && (
                <Link href={`/blog/${meta.caseStudySlug}`} className="text-accent hover:underline">
                  {c('readCaseStudy', { title: meta.title })}
                </Link>
              )}
              {meta.githubUrl && (
                <a href={meta.githubUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  {/* No messages key exists for this; locale-conditional literal. */}
                  {locale === 'fa' ? 'مشاهدهٔ کد' : 'View source'}
                </a>
              )}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
