import { afterEach, expect, it, vi } from "vitest";
import { shouldRecordVisit, trafficSource } from "@/lib/visitorStatistics";
import { createVisitHandler, deviceCategory, reportedCountry } from "../../supabase/functions/record-visit/handler";
afterEach(() => vi.unstubAllGlobals());

it("keeps only the lookup country and reuses it within one visit", async () => {
  vi.resetModules();
  const fetchMock = vi.fn(async (_url: string, _options?: RequestInit) => new Response(JSON.stringify({ country: "SO", ip: "192.0.2.1" })));
  vi.stubGlobal("fetch", fetchMock);
  const { visitorCountry } = await import("@/lib/visitorStatistics");
  expect(await visitorCountry()).toBe("SO");
  expect(await visitorCountry()).toBe("SO");
  expect(fetchMock).toHaveBeenCalledTimes(1);
  expect(fetchMock.mock.calls[0][0]).toBe("https://api.country.is/");
});
it("records an unknown country when the lookup fails", async () => {
  vi.resetModules();
  vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("Blocked"); }));
  const { visitorCountry } = await import("@/lib/visitorStatistics");
  expect(await visitorCountry()).toBeNull();
});

it("counts only public production navigation with consent", () => {
  expect(shouldRecordVisit("agropath.lovable.app", "/crop-doctor", true, false)).toBe(true);
  for (const host of ["localhost", "id-preview--project.lovable.app", "id-preview-6--project.lovable.app", "agropath.lovable.app.evil.com"]) {
    expect(shouldRecordVisit(host, "/", true, false)).toBe(false);
  }
  for (const path of ["/admin/visitors", "/farmer/dashboard", "/reset-password", "/unknown"]) expect(shouldRecordVisit("agropath.lovable.app", path, true, false)).toBe(false);
});
it("does not count without acceptance or when tracking protection is enabled", () => {
  expect(shouldRecordVisit("agropath.lovable.app", "/", false, false)).toBe(false);
  expect(shouldRecordVisit("agropath.lovable.app", "/", true, true)).toBe(false);
});
it("strips private paths, query strings and fragments from sources", () => {
  expect(trafficSource("https://www.example.org/private?email=private@example.org#details")).toBe("example.org");
  expect(trafficSource("https://agropath.lovable.app/admin/visitors")).toBe("direct");
  expect(trafficSource("not a url")).toBe("direct");
  expect(trafficSource("https://192.0.2.1/private")).toBe("direct");
  expect(trafficSource("https://[2001:db8::1]/private")).toBe("direct");
});
it("leaves unavailable countries unknown instead of guessing", () => {
  expect(reportedCountry(null)).toBeNull();
  expect(reportedCountry("XX")).toBeNull();
  expect(reportedCountry("bad data")).toBeNull();
  expect(reportedCountry("SO")).toBe("SO");
});
it("stores a device category rather than the full browser signature", () => {
  expect(deviceCategory("Mozilla Android Mobile Chrome")).toBe("mobile");
  expect(deviceCategory("Mozilla Android Chrome")).toBe("tablet");
  expect(deviceCategory("Mozilla Macintosh Chrome")).toBe("desktop");
});
const input = { id: "ca52b5e3-7819-42a8-bc73-cd9e42f7e609", visit_id: "a66a0b28-526c-45a9-885d-8d7acdcff9ea", path: "/", source: "direct" };
const req = (origin = "https://agropath.lovable.app", extra: Record<string, string> = {}) => new Request("https://example.com/record-visit", { method: "POST", headers: { origin, "User-Agent": "Android Mobile Chrome", ...extra }, body: JSON.stringify(input) });
it("rejects preview ingestion without touching visitor data", async () => {
  const insert = vi.fn();
  const handler = createVisitHandler({ parse: () => input, insert }, {});
  expect((await handler(req("https://id-preview--project.lovable.app"))).status).toBe(403);
  expect(insert).not.toHaveBeenCalled();
});
it("drops bot and tracking-protected requests", async () => {
  const insert = vi.fn();
  const handler = createVisitHandler({ parse: () => input, insert }, {});
  for (const headers of [{ dnt: "1" }, { "sec-gpc": "1" }, { "User-Agent": "Googlebot" }]) expect((await handler(req(undefined, headers))).status).toBe(204);
  expect(insert).not.toHaveBeenCalled();
});
it("returns no visitor records from the public collector", async () => {
  const insert = vi.fn(async () => true);
  const handler = createVisitHandler({ parse: () => input, insert }, {});
  const response = await handler(req());
  expect(response.status).toBe(204);
  expect(await response.text()).toBe("");
  expect(insert).toHaveBeenCalledWith({ ...input, country: null, device: "mobile" });
  expect((await handler(new Request("https://example.com/record-visit"))).status).toBe(405);
});