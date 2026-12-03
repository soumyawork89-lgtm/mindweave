-- OPTIONAL: After creating and confirming an email/password user in Supabase Auth,
-- replace the placeholder email below and run this in the trusted SQL Editor.
-- This appoints the user as a researcher and links existing research participants.
-- Do not run this for an ordinary player. Do not put a password in SQL or GitHub.
do $$
declare admin_uuid uuid; researcher_email text := 'REPLACE-WITH-YOUR-EMAIL@example.com';
begin
 select id into admin_uuid from auth.users
 where lower(email)=lower(researcher_email) and email_confirmed_at is not null and coalesce(is_anonymous,false)=false;
 if admin_uuid is null then raise exception 'Create and confirm the administrator email/password account in Authentication > Users first.'; end if;
 if exists(select 1 from public.profiles where id=admin_uuid and role<>'admin') then raise exception 'This account is already a player. Create a separate researcher account.'; end if;
 insert into public.profiles(id,role,participant_code) values(admin_uuid,'admin','ADMIN-'||admin_uuid::text) on conflict(id) do nothing;
 insert into public.player_access(admin_id,player_id) select admin_uuid,id from public.profiles where role='player' on conflict do nothing;
end $$;
