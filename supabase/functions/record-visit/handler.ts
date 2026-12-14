export type VisitInput = { id: string; visit_id: string; path: string; source: string; country?: string | null };
export type VisitRow = VisitInput & { country: string | null; device: "mobile" | "tablet" | "desktop" };
export function deviceCategory(ua: string): VisitRow["device"] {
  if (/ipad|tablet|android(?!.*mobile)/i.test(ua)) return "tablet";
  return /mobile|iphone|ipod/i.test(ua) ? "mobile" : "desktop";
}
export function reportedCountry(header: string | null) {
  return header && /^[A-Z]{2}$/.test(header) && !["XX", "T1"].includes(header) ? header : null;
}
export function createVisitHandler(deps: {
  parse: (input: unknown) => VisitInput | null;
  insert: (row: VisitRow) => Promise<boolean>;
}, cors: Record<string, string>) {
  const reply = (status: number) => new Response(null, { status, headers: { ...cors, "Cache-Control": "no-store" } });
  return async (req: Request) => {
    if (req.method === "OPTIONS") return reply(204);
    if (req.method !== "POST") return reply(405);
    // The collector is intentionally public; it never returns stored records or private statistics.
    // Origin filtering rejects accidental preview/third-party traffic, not determined spoofing.
    if (req.headers.get("origin") !== "https://agropath.lovable.app") return reply(403);
    if (req.headers.get("dnt") === "1" || req.headers.get("sec-gpc") === "1") return reply(204);
    const ua = req.headers.get("user-agent") || "";
    if (/bot|crawler|spider|headless|playwright/i.test(ua)) return reply(204);
    try {
      const text = await req.text();
      if (text.length > 1024) return reply(413);
      const parsed = deps.parse(JSON.parse(text));
      if (!parsed) return reply(400);
      const source = /^\d+(?:\.\d+){3}$/.test(parsed.source) ? "direct" : parsed.source;
      const ok = await deps.insert({ ...parsed, source, country: reportedCountry(parsed.country ?? req.headers.get("cf-ipcountry")), device: deviceCategory(ua) });
      return reply(ok ? 204 : 503);
    } catch { return reply(400); }
  };
}