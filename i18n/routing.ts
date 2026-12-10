import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // Persian temporarily disabled (2026-12-10, owner request): re-enable by
  // adding 'fa' back here. No fa content is deleted; /fa/* returns 404.
  // The type keeps 'fa' so the existing fa branches keep compiling.
  locales: ['en'] as ('en' | 'fa')[],
  defaultLocale: 'en',
  localePrefix: 'always',
  // Never override the English default using the Accept-Language header.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export const localeDir = (locale: string): 'rtl' | 'ltr' => (locale === 'fa' ? 'rtl' : 'ltr');
