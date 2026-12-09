const SUPABASE_URL = "https://vpysqshhafthuxvokwqj.supabase.co";
const ANON_KEY = "sb_publishable_aQx814evNIrDuA0eQ7ovyQ_U8LrpJ-B";
const KEY_RE = /^[a-f0-9]{32}$/i;
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const url = new URL(req.url);
  const key = (url.searchParams.get("key") ?? "").toLowerCase();
  if (!KEY_RE.test(key)) return new Response("Not Found", { status: 404 });
  const res = await fetch(
    `${SUPABASE_URL}/functions/v1/serve-indexnow-key?key=${key}&host=${encodeURIComponent(url.host)}`,
    { headers: { Authorization: `Bearer ${ANON_KEY}`, apikey: ANON_KEY } },
  );
  if (!res.ok) return new Response("Not Found", { status: 404 });
  return new Response(await res.text(), {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
  });
}
