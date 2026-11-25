CREATE OR REPLACE FUNCTION public.validate_registration_contact_numbers()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  IF NEW.guardian_phone IS NULL OR char_length(btrim(NEW.guardian_phone)) < 6 OR char_length(NEW.guardian_phone) > 30 OR NEW.guardian_phone !~ '^[+0-9() .-]+$' OR char_length(regexp_replace(NEW.guardian_phone, '[^0-9]', '', 'g')) < 6 THEN
    RAISE EXCEPTION 'A valid guardian telephone number is required' USING ERRCODE = '23514';
  END IF;
  IF NEW.guardian_whatsapp IS NULL OR char_length(btrim(NEW.guardian_whatsapp)) < 6 OR char_length(NEW.guardian_whatsapp) > 30 OR NEW.guardian_whatsapp !~ '^[+0-9() .-]+$' OR char_length(regexp_replace(NEW.guardian_whatsapp, '[^0-9]', '', 'g')) < 6 THEN
    RAISE EXCEPTION 'A valid guardian WhatsApp number is required' USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER validate_registration_contact_numbers BEFORE INSERT OR UPDATE OF guardian_phone, guardian_whatsapp ON public.registration_requests FOR EACH ROW EXECUTE FUNCTION public.validate_registration_contact_numbers();