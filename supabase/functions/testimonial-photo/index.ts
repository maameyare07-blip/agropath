import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { createPhotoHandler } from "./handler.ts";

const url = Deno.env.get("SUPABASE_URL");
const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) throw new Error("Photo service is not configured");
const client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

Deno.serve(createPhotoHandler({
  async lookupApprovedPhoto(id) {
    const { data, error } = await client.from("testimonials")
      .select("photo_url").eq("id", id).eq("status", "approved")
      .eq("permission_granted", true).maybeSingle();
    if (error || !data?.photo_url || /^https?:\/\//i.test(data.photo_url)) return null;
    return { path: data.photo_url };
  },
  async download(path) {
    const { data, error } = await client.storage.from("testimonial-photos").download(path);
    return error ? null : data;
  },
}, corsHeaders));