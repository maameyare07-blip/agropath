type PhotoAccess = { path: string } | null;
type Dependencies = {
  lookupApprovedPhoto: (id: string) => Promise<PhotoAccess>;
  download: (path: string) => Promise<Blob | null>;
};

const privateHeaders = {
  "Cache-Control": "private, no-store, max-age=0",
  "CDN-Cache-Control": "no-store",
  "Surrogate-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
};

/** Public images are authorized on every request, never by a reusable token. */
export function createPhotoHandler(deps: Dependencies, corsHeaders: Record<string, string>) {
  return async (req: Request): Promise<Response> => {
    const headers = { ...corsHeaders, ...privateHeaders };
    const deny = (status: number) => new Response(null, { status, headers });
    if (req.method === "OPTIONS") return deny(204);
    if (req.method !== "GET") return deny(405);
    const id = new URL(req.url).searchParams.get("id") ?? "";
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) return deny(400);
    try {
      const photo = await deps.lookupApprovedPhoto(id);
      if (!photo) return deny(404);
      const image = await deps.download(photo.path);
      if (!image || !/^image\/(jpeg|png|webp|gif)$/i.test(image.type)) return deny(404);
      // Recheck after download in case moderation changed during the request.
      const current = await deps.lookupApprovedPhoto(id);
      if (!current || current.path !== photo.path) return deny(404);
      return new Response(image, { headers: { ...headers, "Content-Type": image.type } });
    } catch {
      return deny(404);
    }
  };
}