import { supabase } from "@/integrations/supabase/client";

export const PHOTO_LINK_SECONDS = 300;

/** Turns stored testimonial photo references into short-lived links; external URLs pass through. */
export async function resolveTestimonialPhotos<T extends { photo_url: string | null }>(rows: T[]): Promise<T[]> {
  const paths = rows.map(r => r.photo_url).filter((p): p is string => !!p && !/^https?:\/\//i.test(p));
  if (!paths.length) return rows;
  const { data } = await supabase.storage.from("testimonial-photos").createSignedUrls(paths, PHOTO_LINK_SECONDS);
  const urls = new Map((data ?? []).filter(d => !d.error && d.signedUrl).map(d => [d.path, d.signedUrl]));
  return rows.map(r => (!r.photo_url || /^https?:\/\//i.test(r.photo_url)) ? r : { ...r, photo_url: urls.get(r.photo_url) ?? null });
}
