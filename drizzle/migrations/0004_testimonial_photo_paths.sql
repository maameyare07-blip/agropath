UPDATE public.testimonials
SET photo_url = substring(photo_url from '/testimonial-photos/([^?]+)')
WHERE photo_url ~ '/storage/v1/object/sign/testimonial-photos/';

CREATE POLICY "Read photos of approved testimonials"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (
    bucket_id = 'testimonial-photos'
    AND EXISTS (SELECT 1 FROM public.testimonials t WHERE t.status = 'approved' AND t.photo_url = storage.objects.name)
  );