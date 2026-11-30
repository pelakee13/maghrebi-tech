import { readFile } from 'node:fs/promises';
import path from 'node:path';

// The invitation is a standalone, self-contained page (sealed cover, live
// countdown, music, RSVP). It is served as-is so its own CSS/JS run
// untouched: the site CSP sets frame-ancestors 'none', so an iframe embed
// would be blocked, and the page has its own fonts.
//
// Locale: the card defaults to Persian and only switches to English on a
// #/en hash or ?lang=en. The /en route therefore forces the switch at load
// (and flips the root <html> tag), so /en opens in English and /fa opens in
// Persian with no manual toggle. The in-page language toggle keeps working:
// it calls the same applyLang the forced switch uses.
export const dynamic = 'force-static';

// Exact init block in public/wedding-invitation.html. If the card is
// redesigned and this block changes, fail loudly at build time instead of
// silently serving the /en route in Persian.
const EN_INIT = `        if ((location.hash && location.hash.indexOf("en") > -1) ||
            (location.search && location.search.indexOf("lang=en") > -1)) {
          applyLang("en");
        }`;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale } = await params;
  let file = await readFile(
    path.join(process.cwd(), 'public', 'wedding-invitation.html'),
    'utf8',
  );
  if (locale === 'en') {
    if (!file.includes(EN_INIT)) {
      throw new Error(
        'wedding-invitation.html is missing the expected language init block',
      );
    }
    file = file.replace(EN_INIT, '        applyLang("en");');
    file = file.replace(
      '<html lang="fa" dir="rtl">',
      '<html lang="en" dir="ltr">',
    );
  }
  return new Response(file, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
