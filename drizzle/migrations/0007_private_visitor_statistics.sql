CREATE TABLE public.visitor_page_views (
 id uuid PRIMARY KEY,
 visit_id uuid NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now(),
 path text NOT NULL CHECK (path IN ('/','/trainings','/crop-doctor','/privacy-policy','/testimonial')),
 country text CHECK (country ~ '^[A-Z]{2}$'),
 device text NOT NULL CHECK (device IN ('mobile','tablet','desktop')),
 source text NOT NULL CHECK (char_length(source) BETWEEN 1 AND 253 AND source ~ '^[a-z0-9.-]+$')
);
CREATE INDEX visitor_page_views_created_at_idx ON public.visitor_page_views(created_at DESC);
GRANT SELECT ON public.visitor_page_views TO authenticated;
GRANT ALL ON public.visitor_page_views TO service_role;
REVOKE ALL ON public.visitor_page_views FROM anon;
ALTER TABLE public.visitor_page_views ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Administrators read traffic" ON public.visitor_page_views FOR SELECT TO authenticated USING ((select public.has_role((select auth.uid()), 'admin')));
CREATE FUNCTION public.visitor_statistics(_days integer DEFAULT 30) RETURNS jsonb LANGUAGE plpgsql STABLE SECURITY INVOKER SET search_path = public AS $$
DECLARE start_at timestamptz; end_at timestamptz; result jsonb;
BEGIN
 IF auth.uid() IS NULL OR NOT public.has_role(auth.uid(), 'admin') THEN RAISE EXCEPTION 'Admin access required' USING ERRCODE='42501'; END IF;
 IF _days NOT IN (7,30,90) THEN RAISE EXCEPTION 'Invalid reporting period'; END IF;
 end_at := ((now() AT TIME ZONE 'UTC')::date + 1)::timestamp AT TIME ZONE 'UTC';
 start_at := end_at - make_interval(days => _days);
 WITH current_views AS (SELECT * FROM public.visitor_page_views WHERE created_at >= start_at AND created_at < end_at),
 previous_views AS (SELECT * FROM public.visitor_page_views WHERE created_at >= start_at - make_interval(days => _days) AND created_at < start_at),
 daily AS (SELECT to_char(day, 'YYYY-MM-DD') AS day, count(v.id) AS views, count(DISTINCT v.visit_id) AS visits FROM generate_series((start_at AT TIME ZONE 'UTC')::date, (end_at AT TIME ZONE 'UTC')::date - 1, interval '1 day') day LEFT JOIN current_views v ON (v.created_at AT TIME ZONE 'UTC')::date = day::date GROUP BY day ORDER BY day),
 countries AS (SELECT coalesce(country,'unknown') AS label, count(DISTINCT visit_id) AS visits FROM current_views GROUP BY country ORDER BY visits DESC, label),
 pages AS (SELECT path AS label, count(*) AS views FROM current_views GROUP BY path ORDER BY views DESC, label),
 devices AS (SELECT device AS label, count(DISTINCT visit_id) AS visits FROM current_views GROUP BY device ORDER BY visits DESC, label),
 sources AS (SELECT source AS label, count(DISTINCT visit_id) AS visits FROM current_views GROUP BY source ORDER BY visits DESC, label)
 SELECT jsonb_build_object(
 'visits',(SELECT count(DISTINCT visit_id) FROM current_views),
 'views',(SELECT count(*) FROM current_views),
 'previous_visits',(SELECT count(DISTINCT visit_id) FROM previous_views),
 'previous_views',(SELECT count(*) FROM previous_views),
 'countries_count',(SELECT count(DISTINCT country) FROM current_views),
 'first_recorded_at',(SELECT min(created_at) FROM public.visitor_page_views),
 'daily',coalesce((SELECT jsonb_agg(to_jsonb(daily)) FROM daily),'[]'::jsonb),
 'countries',coalesce((SELECT jsonb_agg(to_jsonb(countries)) FROM countries),'[]'::jsonb),
 'pages',coalesce((SELECT jsonb_agg(to_jsonb(pages)) FROM pages),'[]'::jsonb),
 'devices',coalesce((SELECT jsonb_agg(to_jsonb(devices)) FROM devices),'[]'::jsonb),
 'sources',coalesce((SELECT jsonb_agg(to_jsonb(sources)) FROM sources),'[]'::jsonb)
 ) INTO result;
 RETURN result;
END; $$;
REVOKE EXECUTE ON FUNCTION public.visitor_statistics(integer) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.visitor_statistics(integer) TO authenticated;