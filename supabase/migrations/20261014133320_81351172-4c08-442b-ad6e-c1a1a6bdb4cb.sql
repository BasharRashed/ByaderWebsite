ALTER TABLE public.admin_users
  ADD COLUMN IF NOT EXISTS first_name text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS last_name text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS role text NOT NULL DEFAULT 'worker' CHECK (role IN ('admin','worker')),
  ADD COLUMN IF NOT EXISTS status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved'));
UPDATE public.admin_users SET role = 'admin', status = 'approved';

CREATE OR REPLACE FUNCTION public.verify_admin_credentials(_username text, _password text)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_users WHERE username = _username AND status = 'approved'
    AND password_hash = extensions.crypt(_password, password_hash));
$$;

CREATE OR REPLACE FUNCTION public.get_staff_role(_username text, _password text)
 RETURNS text LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
  SELECT role FROM public.admin_users WHERE username = _username AND status = 'approved'
    AND password_hash = extensions.crypt(_password, password_hash);
$$;

CREATE OR REPLACE FUNCTION public.register_worker(_first_name text, _last_name text, _username text, _password text)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM public.admin_users WHERE username = _username) THEN
    RAISE EXCEPTION 'USERNAME_TAKEN';
  END IF;
  INSERT INTO public.admin_users (username, password_hash, first_name, last_name, role, status)
  VALUES (_username, extensions.crypt(_password, extensions.gen_salt('bf', 10)), _first_name, _last_name, 'worker', 'pending');
END; $$;

CREATE OR REPLACE FUNCTION public.change_staff_password(_username text, _old_password text, _new_password text)
 RETURNS boolean LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public', 'extensions'
AS $$
DECLARE n integer;
BEGIN
  UPDATE public.admin_users SET password_hash = extensions.crypt(_new_password, extensions.gen_salt('bf', 10))
  WHERE username = _username AND status = 'approved' AND password_hash = extensions.crypt(_old_password, password_hash);
  GET DIAGNOSTICS n = ROW_COUNT;
  RETURN n > 0;
END; $$;

REVOKE EXECUTE ON FUNCTION public.verify_admin_credentials(text,text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.get_staff_role(text,text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.register_worker(text,text,text,text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.change_staff_password(text,text,text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.verify_admin_credentials(text,text), public.get_staff_role(text,text),
  public.register_worker(text,text,text,text), public.change_staff_password(text,text,text) TO service_role;