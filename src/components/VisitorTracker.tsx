import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { shouldRecordVisit, trafficSource, visitorCountry } from "@/lib/visitorStatistics";

// Memory only: reloads/new tabs start a new visit. Never link traffic to farmer accounts.
let visitId: string | undefined;
let lastNavigation: string | undefined;
export default function VisitorTracker() {
  const location = useLocation();
  useEffect(() => {
    const record = () => {
      let consent = false;
      try { consent = localStorage.getItem("agropath-cookie-consent") === "accepted"; } catch { return; }
      const blocked = navigator.doNotTrack === "1" || (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
      if (!shouldRecordVisit(window.location.hostname, location.pathname, consent, blocked)) return;
      if (lastNavigation === location.key || typeof crypto.randomUUID !== "function") return;
      lastNavigation = location.key;
      visitId ??= crypto.randomUUID();
      // Only public paths; never send search parameters, account IDs, emails, or symptom data.
      const body = {
        id: crypto.randomUUID(), visit_id: visitId, path: location.pathname,
        source: trafficSource(document.referrer),
      };
      void visitorCountry().then(country => supabase.functions.invoke("record-visit", { body: { ...body, country } }))
        .catch(() => { /* Measurement must never interrupt the website. */ });
    };
    record();
    window.addEventListener("agropath-consent-accepted", record);
    return () => window.removeEventListener("agropath-consent-accepted", record);
  }, [location.pathname, location.key]);
  return null;
}