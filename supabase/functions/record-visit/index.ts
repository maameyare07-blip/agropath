import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@4";
import { createVisitHandler } from "./handler.ts";

const schema = z.object({
  id: z.uuid(), visit_id: z.uuid(),
  path: z.enum(["/", "/trainings", "/crop-doctor", "/privacy-policy", "/testimonial"]),
  source: z.string().min(1).max(253).regex(/^[a-z0-9.-]+$/),
  country: z.string().regex(/^[A-Z]{2}$/).nullable().optional(),
}).strict();
const url = Deno.env.get("SUPABASE_URL");
const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) throw new Error("Traffic service is not configured");
const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
Deno.serve(createVisitHandler({
  parse(input) { const result = schema.safeParse(input); return result.success ? result.data : null; },
  async insert(row) {
    const { error } = await client.from("visitor_page_views").upsert(row, { onConflict: "id", ignoreDuplicates: true });
    return !error;
  },
}, corsHeaders));