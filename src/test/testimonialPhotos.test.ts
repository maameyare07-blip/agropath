import { expect, it, vi } from "vitest";
import { createPhotoHandler } from "../../supabase/functions/testimonial-photo/handler";

const id = "bc9bdf80-8b29-4a18-9b11-e66d6eed4b26";
const request = () => new Request(`https://example.com/testimonial-photo?id=${id}`);

it("denies the same photo link immediately after approval is withdrawn", async () => {
  let approved = true;
  const download = vi.fn(async () => new Blob(["photo"], { type: "image/png" }));
  const handler = createPhotoHandler({
    lookupApprovedPhoto: async () => approved ? { path: "portrait.png" } : null,
    download,
  }, {});
  const first = await handler(request());
  expect(first.status).toBe(200);
  expect(first.headers.get("Cache-Control")).toContain("no-store");
  approved = false;
  expect((await handler(request())).status).toBe(404);
  expect(download).toHaveBeenCalledTimes(1);
});

it("denies a photo when approval changes while it downloads", async () => {
  const lookupApprovedPhoto = vi.fn().mockResolvedValueOnce({ path: "portrait.png" }).mockResolvedValueOnce(null);
  const handler = createPhotoHandler({ lookupApprovedPhoto, download: async () => new Blob(["photo"], { type: "image/png" }) }, {});
  expect((await handler(request())).status).toBe(404);
});

it("rejects invalid identifiers without reading photos", async () => {
  const lookupApprovedPhoto = vi.fn();
  const handler = createPhotoHandler({ lookupApprovedPhoto, download: vi.fn() }, {});
  expect((await handler(new Request("https://example.com/testimonial-photo?id=../private"))).status).toBe(400);
  expect(lookupApprovedPhoto).not.toHaveBeenCalled();
});