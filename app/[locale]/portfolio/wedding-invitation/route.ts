import { readFile } from 'node:fs/promises';
import path from 'node:path';

// The invitation is a standalone, self-contained page (cover opening, live
// countdown, music, RSVP). It is served as-is so its own CSS/JS run
// untouched: the site CSP sets frame-ancestors 'none', so an iframe embed
// would be blocked, and the page is RTL Persian with its own fonts.
export const dynamic = 'force-static';

export async function GET() {
  const file = await readFile(
    path.join(process.cwd(), 'public', 'wedding-invitation.html'),
    'utf8',
  );
  return new Response(file, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });
}
