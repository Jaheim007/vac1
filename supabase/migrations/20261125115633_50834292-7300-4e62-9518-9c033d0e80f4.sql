CREATE TABLE public.registration_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_token uuid NOT NULL UNIQUE,
  applicant_type text NOT NULL CHECK (applicant_type IN ('parent', 'youth')),
  participant_first_name text NOT NULL CHECK (char_length(btrim(participant_first_name)) BETWEEN 2 AND 80),
  participant_age integer CHECK (participant_age BETWEEN 1 AND 99),
  guardian_name text NOT NULL CHECK (char_length(btrim(guardian_name)) BETWEEN 2 AND 100),
  guardian_email text NOT NULL CHECK (char_length(guardian_email) <= 254 AND guardian_email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  guardian_phone text CHECK (guardian_phone IS NULL OR (char_length(guardian_phone) BETWEEN 6 AND 30 AND guardian_phone ~ '^[+0-9() .-]+$')),
  interests text[] NOT NULL DEFAULT '{}' CHECK (cardinality(interests) <= 4 AND interests <@ ARRAY['sites', 'writing', 'intelligences', 'creativity']::text[]),
  privacy_acknowledged boolean NOT NULL CHECK (privacy_acknowledged = true),
  guardian_consent boolean,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'confirmed', 'closed')),
  abuse_key text NOT NULL CHECK (char_length(abuse_key) = 64),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT parent_consent_required CHECK ((applicant_type = 'parent' AND guardian_consent IS TRUE) OR (applicant_type = 'youth' AND guardian_consent IS NULL))
);
GRANT ALL ON public.registration_requests TO service_role;
ALTER TABLE public.registration_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Registration service can manage requests" ON public.registration_requests FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE INDEX registration_requests_created_at_idx ON public.registration_requests (created_at DESC);
CREATE INDEX registration_requests_abuse_key_idx ON public.registration_requests (abuse_key, created_at);
CREATE OR REPLACE FUNCTION public.touch_registration_request()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;
CREATE TRIGGER touch_registration_request BEFORE UPDATE ON public.registration_requests FOR EACH ROW EXECUTE FUNCTION public.touch_registration_request();