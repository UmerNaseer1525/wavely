create table profiles (id uuid primary key references auth.users on delete cascade, display_name text, created_at timestamptz default now());
create table liked_tracks (user_id uuid references auth.users on delete cascade, track_id text, liked_at timestamptz default now(), primary key (user_id, track_id));
create table playlists (id uuid primary key default gen_random_uuid(), user_id uuid not null references auth.users on delete cascade, name text not null);
create table playlist_tracks (playlist_id uuid references playlists on delete cascade, track_id text, position int not null, primary key (playlist_id, track_id));
create table play_history (user_id uuid references auth.users on delete cascade, track_id text, genre text, seconds_played int, played_at timestamptz default now());

alter table profiles enable row level security;
alter table liked_tracks enable row level security;
alter table playlists enable row level security;
alter table playlist_tracks enable row level security;
alter table play_history enable row level security;

create policy own on profiles for all using (id = auth.uid()) with check (id = auth.uid());
create policy own on liked_tracks for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own on playlists for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own on play_history for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy own on playlist_tracks for all
  using (exists (select 1 from playlists p where p.id = playlist_id and p.user_id = auth.uid()))
  with check (exists (select 1 from playlists p where p.id = playlist_id and p.user_id = auth.uid()));

create function delete_account() returns void language sql security definer set search_path = '' as
$$ delete from auth.users where id = auth.uid() $$;
revoke execute on function delete_account() from public, anon;
grant execute on function delete_account() to authenticated;
