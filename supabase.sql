-- MindWeave v2.2: fresh install OR upgrade from v2.1. Run in the trusted SQL Editor.
-- Use a dedicated research project. All provisioned admins can read new research participants.
begin;
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 role text not null check (role in ('admin','player')),
 participant_code text not null unique
);
create table if not exists public.player_access (
 admin_id uuid references public.profiles(id) on delete cascade,
 player_id uuid references public.profiles(id) on delete cascade,
 primary key(admin_id,player_id)
);
create table if not exists public.game_events (
 event_id uuid primary key,
 player_id uuid not null references public.profiles(id) on delete cascade,
 event jsonb not null,
 received_at timestamptz not null default now()
);
alter table public.profiles add column if not exists display_name text;
alter table public.profiles add column if not exists disclosed_age integer;
alter table public.profiles add column if not exists avatar text;
alter table public.profiles add column if not exists consent_version text;
alter table public.profiles add column if not exists consent_at timestamptz;
alter table public.profiles add column if not exists withdrawn_at timestamptz;
create index if not exists game_events_player_idx on public.game_events(player_id);
alter table public.profiles enable row level security;
alter table public.player_access enable row level security;
alter table public.game_events enable row level security;
revoke all on public.profiles, public.player_access, public.game_events from public, anon, authenticated;
grant select on public.profiles, public.player_access to authenticated;
grant select, insert on public.game_events to authenticated;
drop policy if exists own_profile on public.profiles;
drop policy if exists own_links on public.player_access;
drop policy if exists read_events on public.game_events;
drop policy if exists insert_own_events on public.game_events;
create policy own_profile on public.profiles for select to authenticated using (id=auth.uid());
create policy own_links on public.player_access for select to authenticated using (admin_id=auth.uid() or player_id=auth.uid());
create policy read_events on public.game_events for select to authenticated using (
 player_id=auth.uid() or (coalesce(auth.jwt()->>'is_anonymous','false')='false' and exists (
 select 1 from public.player_access a join public.profiles p on p.id=a.admin_id
 where a.admin_id=auth.uid() and a.player_id=game_events.player_id and p.role='admin'))
);
create policy insert_own_events on public.game_events for insert to authenticated with check (
 player_id=auth.uid() and exists (select 1 from public.profiles p where p.id=auth.uid()
 and p.role='player' and p.consent_at is not null and p.withdrawn_at is null and p.consent_version='2.2'
 and p.participant_code=game_events.event->>'participant_id')
 and event->>'event_id'=event_id::text and event->>'consent_version'='2.2'
);
-- A caller can enroll only as a player, never as an administrator.
create or replace function public.mindweave_enroll(p_name text,p_age integer,p_avatar text,p_consent text)
returns jsonb language plpgsql security definer set search_path='' as $$
declare caller uuid:=auth.uid(); r public.profiles%rowtype;
begin
 if caller is null then raise exception 'Authentication required'; end if;
 if p_consent is distinct from '2.2' then raise exception 'Consent required'; end if;
 if char_length(coalesce(p_name,''))>60 or (p_age is not null and (p_age<18 or p_age>120))
 or p_avatar is null or p_avatar not in ('🧑','👩','👨','👵','👴','🦉','🦋','🐱','🐶','🌻','🐼','🐰') then raise exception 'Invalid player profile'; end if;
 select * into r from public.profiles where id=caller for update;
 if found then
  if r.role<>'player' then raise exception 'Player account required'; end if;
  update public.profiles set display_name=nullif(btrim(p_name),''),disclosed_age=p_age,avatar=p_avatar,
  consent_version='2.2',consent_at=now(),withdrawn_at=null where id=caller returning * into r;
 else
  if coalesce(auth.jwt()->>'is_anonymous','false')<>'true' then raise exception 'Player account not provisioned'; end if;
  insert into public.profiles(id,role,participant_code,display_name,disclosed_age,avatar,consent_version,consent_at)
  values(caller,'player','P-'||caller::text,nullif(btrim(p_name),''),p_age,p_avatar,'2.2',now()) returning * into r;
  insert into public.player_access(admin_id,player_id) select id,caller from public.profiles where role='admin' on conflict do nothing;
 end if;
 return to_jsonb(r);
end; $$;
create or replace function public.mindweave_withdraw()
returns void language plpgsql security definer set search_path='' as $$
declare r public.profiles%rowtype; eid uuid:=gen_random_uuid();
begin
 update public.profiles set withdrawn_at=now() where id=auth.uid() and role='player' and consent_at is not null and withdrawn_at is null returning * into r;
 if not found then raise exception 'No active enrolled player'; end if;
 insert into public.game_events(event_id,player_id,event) values(eid,r.id,jsonb_build_object('event_id',eid,'participant_id',r.participant_code,'event_type','consent_withdrawn','consent_version','2.2','timestamp',now(),'version','2.2.0'));
end; $$;
revoke all on function public.mindweave_enroll(text,integer,text,text), public.mindweave_withdraw() from public, anon, authenticated;
grant execute on function public.mindweave_enroll(text,integer,text,text), public.mindweave_withdraw() to authenticated;
commit;
-- After creating your email/password account in Authentication > Users, run:
-- insert into public.profiles(id,role,participant_code) values ('YOUR-ADMIN-UUID','admin','ADMIN001');
-- Never run a role assignment from the public browser. New anonymous players are linked automatically.
-- For an admin created AFTER players enrolled, deliberately link existing participants:
-- insert into public.player_access(admin_id,player_id)
-- select 'YOUR-ADMIN-UUID'::uuid,id from public.profiles where role='player' on conflict do nothing;
-- To delete a participant's research records, verify their request and delete their game_events,
-- player_access and profiles records in trusted SQL, then remove their auth user if appropriate.
