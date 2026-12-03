-- Run in a NEW Supabase project. Never expose the secret/service_role key.
create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 role text not null check (role in ('admin','player')),
 participant_code text not null unique
);
create table public.player_access (
 admin_id uuid references public.profiles(id) on delete cascade,
 player_id uuid references public.profiles(id) on delete cascade,
 primary key(admin_id,player_id)
);
create table public.game_events (
 event_id uuid primary key,
 player_id uuid not null references public.profiles(id) on delete cascade,
 event jsonb not null,
 received_at timestamptz not null default now()
);
create index game_events_player_idx on public.game_events(player_id);
alter table public.profiles enable row level security;
alter table public.player_access enable row level security;
alter table public.game_events enable row level security;
revoke all on public.profiles, public.player_access, public.game_events from anon, authenticated;
grant select on public.profiles, public.player_access to authenticated;
grant select, insert on public.game_events to authenticated;
create policy own_profile on public.profiles for select to authenticated using (id = auth.uid());
create policy own_links on public.player_access for select to authenticated using (admin_id = auth.uid() or player_id = auth.uid());
create policy read_events on public.game_events for select to authenticated using (
 player_id = auth.uid() or exists (select 1 from public.player_access a join public.profiles p on p.id=a.admin_id where a.admin_id=auth.uid() and a.player_id=game_events.player_id and p.role='admin')
);
create policy insert_own_events on public.game_events for insert to authenticated with check (
 player_id=auth.uid() and exists (select 1 from public.profiles p where p.id=auth.uid() and p.role='player' and p.participant_code=game_events.event->>'participant_id')
 and event->>'event_id'=event_id::text
);
-- After creating two confirmed users via Authentication > Users, execute with actual UUIDs:
-- insert into public.profiles(id, role, participant_code) values
-- ('ADMIN-UUID','admin','ADMIN001'),('PLAYER-UUID','player','P001');
-- insert into public.player_access(admin_id,player_id) values ('ADMIN-UUID','PLAYER-UUID');
-- No browser-side roles or account provisioning; manage links in trusted SQL editor.
