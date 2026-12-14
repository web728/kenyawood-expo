/**
 * The old WordPress site was compromised and published spam posts at
 * /YYYY/MM/DD/slug/ addresses. Answering "410 Gone" tells search engines to
 * drop them faster than a 404. Any other four-segment path gets a plain 404.
 */
export const dynamic = 'force-dynamic';

type Params = { year: string; month: string; day: string; slug: string };

export async function GET(_req: Request, ctx: { params: Promise<Params> }) {
  const { year, month, day } = await ctx.params;
  const looksLikeWpPost = /^(19|20)\d{2}$/.test(year) && /^\d{2}$/.test(month) && /^\d{2}$/.test(day);
  return new Response(looksLikeWpPost ? 'Gone' : 'Not Found', {
    status: looksLikeWpPost ? 410 : 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'public, max-age=3600' },
  });
}

export const HEAD = GET;
