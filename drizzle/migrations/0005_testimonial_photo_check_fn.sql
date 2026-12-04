CREATE OR REPLACE FUNCTION public.is_approved_testimonial_photo(_name text)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.testimonials WHERE status = 'approved' AND photo_url = _name)
$$;
REVOKE EXECUTE ON FUNCTION public.is_approved_testimonial_photo(text) FROM public;
GRANT EXECUTE ON FUNCTION public.is_approved_testimonial_photo(text) TO anon, authenticated, service_role;
DROP POLICY IF EXISTS "Read photos of approved testimonials" ON storage.objects;
CREATE POLICY "Read photos of approved testimonials"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'testimonial-photos' AND public.is_approved_testimonial_photo(name));