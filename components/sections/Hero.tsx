import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import type { HomePageMeta } from '@/lib/schemas';

export function Hero({
  hero,
  image,
  imageAlt,
}: {
  hero: HomePageMeta['hero'];
  /** Real product shot shown beside the headline on desktop, after the
      buttons on mobile. The running app's phone screenshot is the most
      characteristic thing in the subject's world. */
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="border-b border-border">
      <Container className="py-12 sm:py-16">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            {hero.eyebrow ? <p className="text-sm font-medium text-fg-muted">{hero.eyebrow}</p> : null}
            <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">{hero.headline}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-fg-muted">{hero.subheadline}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact">{hero.primaryCta}</ButtonLink>
              <ButtonLink href="/portfolio" variant="secondary">
                {hero.secondaryCta}
              </ButtonLink>
            </div>
          </div>
          {image ? (
            <div>
              <Image
                src={image}
                alt={imageAlt ?? ''}
                width={632}
                height={1280}
                sizes="(min-width: 768px) 300px, 100vw"
                priority
                className="mx-auto w-full max-w-[280px] rounded-xl"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
