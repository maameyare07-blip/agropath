export const PUBLIC_TRAFFIC_PATHS = ["/", "/trainings", "/crop-doctor", "/privacy-policy", "/testimonial"] as const;
export const PUBLIC_SITE_HOST = "agropath.lovable.app";

export function shouldRecordVisit(host: string, path: string, consent: boolean, blocked: boolean) {
  return host === PUBLIC_SITE_HOST && PUBLIC_TRAFFIC_PATHS.some(p => p === path) && consent && !blocked;
}

export function trafficSource(referrer: string) {
  if (!referrer) return "direct";
  try {
    const url = new URL(referrer);
    if (!/^https?:$/.test(url.protocol)) return "direct";
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (/^\d+(?:\.\d+){3}$/.test(host) || host.includes(":")) return "direct";
    return host === PUBLIC_SITE_HOST ? "direct" : host;
  } catch { return "direct"; }
}

// One country lookup per open-page visit. The IP field is never kept or sent to AgroPath.
let countryLookup: Promise<string | null> | undefined;
export function visitorCountry(): Promise<string | null> {
  countryLookup ??= (async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2000);
    try {
      const response = await fetch("https://api.country.is/", { signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer" });
      if (!response.ok) return null;
      const { country } = await response.json();
      return typeof country === "string" && /^[A-Z]{2}$/.test(country) && country !== "XX" ? country : null;
    } catch { return null; } finally { clearTimeout(timeout); }
  })();
  return countryLookup;
}

export type TrafficGroup = { label: string; visits?: number; views?: number };
export type TrafficReport = {
  visits: number; views: number; previous_visits: number; previous_views: number;
  countries_count: number; first_recorded_at: string | null;
  daily: { day: string; visits: number; views: number }[];
  countries: TrafficGroup[]; pages: TrafficGroup[]; devices: TrafficGroup[]; sources: TrafficGroup[];
};