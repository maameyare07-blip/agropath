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
    return host === PUBLIC_SITE_HOST ? "direct" : host;
  } catch { return "direct"; }
}

export type TrafficGroup = { label: string; visits?: number; views?: number };
export type TrafficReport = {
  visits: number; views: number; previous_visits: number; previous_views: number;
  countries_count: number; first_recorded_at: string | null;
  daily: { day: string; visits: number; views: number }[];
  countries: TrafficGroup[]; pages: TrafficGroup[]; devices: TrafficGroup[]; sources: TrafficGroup[];
};