// GET /case-studies/feed — every published Investor Brief post whose title starts
// with "Case Study", newest first, as JSON for the /case-studies page.
// Added 8 Dec 2026 at Steve's request: the weekly case studies publish to the
// Daily Brief (D1 brief_posts, acp-brief worker) and were never reaching
// /case-studies, which was a hand-kept list. Read only.
export async function onRequestGet({ env }) {
  try {
    const { results } = await env.DB.prepare(
      `SELECT slug, title, dek, published_at FROM brief_posts
        WHERE status = 'published'
          AND title LIKE 'Case Study%'
          AND published_at <= strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
        ORDER BY published_at DESC
        LIMIT 200`
    ).all();
    const items = (results || []).map(r => ({
      url: '/investor-brief/daily/' + r.slug,
      title: r.title,
      dek: r.dek || '',
      date: r.published_at,
    }));
    return new Response(JSON.stringify({ items }), {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=300',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ items: [] }), {
      status: 200,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
}
