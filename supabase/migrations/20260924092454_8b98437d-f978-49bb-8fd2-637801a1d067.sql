CREATE TABLE public.contacts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  name text NOT NULL,
  phone text NOT NULL,
  subscribed boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.contacts TO service_role;
ALTER TABLE public.contacts ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END; $$;
CREATE TRIGGER update_contacts_updated_at BEFORE UPDATE ON public.contacts
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

INSERT INTO public.contacts (email, name, phone)
SELECT DISTINCT ON (lower(trim(email))) lower(trim(email)), name, phone
FROM public.workshop_bookings ORDER BY lower(trim(email)), created_at DESC
ON CONFLICT (email) DO NOTHING;

ALTER TABLE public.workshop_bookings ADD COLUMN contact_id uuid REFERENCES public.contacts(id) ON DELETE CASCADE;
UPDATE public.workshop_bookings b SET contact_id = c.id FROM public.contacts c WHERE c.email = lower(trim(b.email));
CREATE INDEX workshop_bookings_contact_id_idx ON public.workshop_bookings(contact_id);