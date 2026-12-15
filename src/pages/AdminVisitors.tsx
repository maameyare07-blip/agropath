import { useLocale } from "@/lib/farmerI18n";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { BarChart3, Globe2, Loader2, RefreshCw, Users, Eye } from "lucide-react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { useFarmerLang, useText } from "@/lib/farmerI18n";
import type { TrafficGroup, TrafficReport } from "@/lib/visitorStatistics";

export default function AdminVisitors() {
  const locale = useLocale();
  const text = useText();
  const { lang } = useFarmerLang();
  const [params, setParams] = useSearchParams();
  const requestedDays = Number(params.get("days") || 30);
  const days = [7, 30, 90].includes(requestedDays) ? requestedDays : 30;
  const stats = useQuery({ queryKey: ["visitor-statistics", days], queryFn: async () => {
    const { data, error } = await supabase.rpc("visitor_statistics", { _days: days });
    if (error) throw error;
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid traffic report");
    return data as unknown as TrafficReport;
  }});
  const number = (value: number) => value.toLocaleString(locale);
  const date = (value: string) => new Date(value.length === 10 ? `${value}T00:00:00Z` : value).toLocaleDateString(locale, { month: "short", day: "numeric", timeZone: "UTC" });
  const label = (value: string) => {
    if (value === "unknown") return text("Unknown country");
    if (value === "direct") return text("Direct / internal");
    if (["mobile", "tablet", "desktop"].includes(value)) return text({ mobile: "Mobile", tablet: "Tablet", desktop: "Desktop" }[value]);
    if (/^[A-Z]{2}$/.test(value)) {
      try { return new Intl.DisplayNames([lang], { type: "region" }).of(value) || value; } catch { return value; }
    }
    return value;
  };
  const group = (title: string, items: TrafficGroup[], pageViews = false) => <section className="min-w-0 bg-card border border-border rounded-xl p-5">
    <h2 className="font-heading text-lg font-semibold mb-4">{text(title)}</h2>
    {items.length === 0 ? <p className="text-muted-foreground text-sm">{text("No visits in this period.")}</p> : <table className="w-full text-sm table-fixed">
      <thead><tr className="border-b"><th className="text-start pb-3 font-medium">{text(title)}</th><th className="text-end pb-3 font-medium w-20">{text(pageViews ? "Page views" : "Visits")}</th></tr></thead>
      <tbody>{items.slice(0, 20).map(item => <tr key={item.label} className="border-b last:border-0"><td className="py-3 pe-3 break-all" dir="auto">{label(item.label)}</td><td className="py-3 text-end tabular-nums">{number((pageViews ? item.views : item.visits) ?? 0)}</td></tr>)}</tbody>
    </table>}
    {items.length > 20 && <p className="mt-3 text-sm text-muted-foreground">{text("Top 20 shown.")}</p>}
  </section>;
  return <main>
    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
      <div><h1 className="font-heading text-3xl font-bold">{text("Visitor statistics")}</h1><p className="text-muted-foreground mt-2">{text("Your website’s progress, visible only to administrators.")}</p></div>
      <Button variant="outline" disabled={stats.isFetching} onClick={() => void stats.refetch()}><RefreshCw className={stats.isFetching ? "animate-spin" : ""} />{text("Refresh")}</Button>
    </div>
    <div className="flex flex-wrap items-center gap-3 mb-6"><label htmlFor="traffic-period" className="font-medium">{text("Reporting period")}</label><select id="traffic-period" className="min-h-11 rounded-md border border-input bg-background px-3 text-foreground" value={days} onChange={e => setParams(previous => { previous.set("days", e.target.value); return previous; })}>
      {[7, 30, 90].map(d => <option key={d} value={d}>{text(`Last ${d} days`)}</option>)}
    </select><span className="text-sm text-muted-foreground">{text("Dates use UTC and include today.")}</span></div>
    {stats.isPending ? <div role="status" className="flex items-center gap-3 py-12"><Loader2 className="animate-spin text-primary" />{text("Loading")}</div> : stats.isError ? <div role="alert" className="bg-card border rounded-xl p-6"><p>{text("Unable to load visitor statistics.")}</p><Button className="mt-4" onClick={() => void stats.refetch()}>{text("Retry")}</Button></div> : <>
      <div className="grid sm:grid-cols-3 gap-4 mb-6">{[
        { title: "Visits", value: stats.data.visits, previous: stats.data.previous_visits, icon: Users },
        { title: "Page views", value: stats.data.views, previous: stats.data.previous_views, icon: Eye },
        { title: "Known countries", value: stats.data.countries_count, icon: Globe2 },
      ].map(card => <article key={card.title} className="bg-card border border-border rounded-xl p-5"><div className="flex justify-between gap-3 text-muted-foreground"><h2>{text(card.title)}</h2><card.icon className="w-5 h-5 text-primary" /></div><p className="font-heading text-4xl font-bold mt-4 tabular-nums">{number(card.value)}</p>{card.previous !== undefined && <p className="text-sm text-muted-foreground mt-2">{text("Previous period:")} {number(card.previous)}</p>}</article>)}</div>
      {stats.data.views === 0 ? <section className="bg-card border border-dashed border-border rounded-xl py-12 px-5 text-center mb-6"><BarChart3 className="w-9 h-9 text-primary mx-auto mb-4" /><h2 className="font-heading text-xl font-semibold">{text("No visits recorded yet")}</h2><p className="text-muted-foreground mt-3 max-w-xl mx-auto">{text("This separate counter starts with new visits after publishing. Earlier Lovable analytics history is not imported. Preview visits are excluded.")}</p></section> : <section className="bg-card border border-border rounded-xl p-5 mb-6 min-w-0">
        <h2 className="font-heading text-xl font-semibold mb-5">{text("Daily progress")}</h2>
        <div className="h-72 w-full" dir="ltr" aria-label={text("Daily progress")}><ResponsiveContainer width="100%" height="100%"><LineChart data={stats.data.daily} margin={{ top: 5, right: 16, bottom: 5, left: 0 }}><CartesianGrid stroke="hsl(var(--border))" strokeDasharray="3 3" /><XAxis dataKey="day" tickFormatter={date} minTickGap={30} stroke="hsl(var(--muted-foreground))" /><YAxis allowDecimals={false} width={40} stroke="hsl(var(--muted-foreground))" /><Tooltip labelFormatter={value => date(String(value))} contentStyle={{ background: "hsl(var(--card))", borderColor: "hsl(var(--border))", color: "hsl(var(--foreground))" }} /><Legend /><Line name={text("Visits")} dataKey="visits" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} isAnimationActive={false} /><Line name={text("Page views")} dataKey="views" stroke="hsl(var(--muted-foreground))" strokeWidth={2} dot={false} isAnimationActive={false} /></LineChart></ResponsiveContainer></div>
        <details className="mt-4"><summary className="min-h-11 flex items-center cursor-pointer text-primary">{text("View daily totals")}</summary><table className="w-full text-sm"><thead><tr><th className="text-start py-2">{text("Date")}</th><th className="text-end">{text("Visits")}</th><th className="text-end">{text("Page views")}</th></tr></thead><tbody>{stats.data.daily.map(day => <tr key={day.day} className="border-t"><td className="py-2">{date(day.day)}</td><td className="text-end">{number(day.visits)}</td><td className="text-end">{number(day.views)}</td></tr>)}</tbody></table></details>
      </section>}
      <div className="grid lg:grid-cols-2 gap-4">{group("Countries", stats.data.countries)}{group("Popular pages", stats.data.pages, true)}{group("Devices", stats.data.devices)}{group("Traffic sources", stats.data.sources)}</div>
      <aside className="mt-6 p-5 rounded-xl bg-secondary/40 text-sm text-muted-foreground space-y-3">
        <p>{text("A visit is one open page session, not a unique person. Reloading or opening another tab starts another visit.")}</p>
        <p>{text("Only public pages on the published website count, after the cookie notice is accepted. Tracking protection, bots, private pages and previews are excluded, so totals may differ from Lovable Analytics.")}</p>
        <p>{text("Countries are approximate network-reported locations when available; unavailable locations are shown as Unknown country. No names, emails, account IDs or IP addresses are stored. Sources show referring website names only.")}</p>
        <p>{text("Country lookup uses Country.is after acceptance. VPNs, network routing and blocked lookups can affect the results.")}</p>
        <p>{text("New visits appear when you refresh this report. Public counters can be affected by automated or spoofed requests.")}</p>
        {stats.data.first_recorded_at && <p>{text("First recorded visit:")} {new Date(stats.data.first_recorded_at).toLocaleString(locale, { timeZone: "UTC" })} UTC</p>}
      </aside>
    </>}
  </main>;
}