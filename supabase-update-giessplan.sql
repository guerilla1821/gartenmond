-- Gartenmond Update: Haushalts-Login, Gießplan, Wohnräume, Push-Nachrichten
-- Im Supabase-Dashboard unter "SQL Editor" einfügen und "Run" klicken.
-- Die Warnung zu "destructive operations" betrifft nur das Ersetzen der Zugriffsregeln, es werden keine Daten gelöscht.

-- Personen im Haushalt (wer gegossen hat)
create table if not exists public.people (
  name       text primary key check (char_length(name) between 1 and 30),
  created_at timestamptz not null default now()
);

-- Gieß-Protokoll: wer hat wann welchen Bereich gegossen
create table if not exists public.watering (
  id      text primary key,
  zone_id text not null references public.zones(id) on delete cascade,
  at      timestamptz not null default now(),
  by_name text,
  fert    boolean not null default false
);
create index if not exists watering_zone_at on public.watering (zone_id, at desc);

-- Push-Abos der Handys
create table if not exists public.push_subs (
  endpoint   text primary key,
  sub        jsonb not null,
  person     text,
  created_at timestamptz not null default now()
);

grant select, insert, update, delete on public.people, public.watering, public.push_subs to authenticated;
grant all on public.people, public.watering, public.push_subs to service_role;

alter table public.people    enable row level security;
alter table public.watering  enable row level security;
alter table public.push_subs enable row level security;

drop policy if exists "lesen"     on public.people;
drop policy if exists "gaertnern" on public.people;
create policy "lesen"     on public.people for select to authenticated using (public.my_role() is not null);
create policy "gaertnern" on public.people for all    to authenticated using (public.my_role() in ('admin','gardener')) with check (public.my_role() in ('admin','gardener'));

drop policy if exists "lesen"     on public.watering;
drop policy if exists "gaertnern" on public.watering;
create policy "lesen"     on public.watering for select to authenticated using (public.my_role() is not null);
create policy "gaertnern" on public.watering for all    to authenticated using (public.my_role() in ('admin','gardener')) with check (public.my_role() in ('admin','gardener'));

drop policy if exists "haushalt" on public.push_subs;
create policy "haushalt" on public.push_subs for all to authenticated using (public.my_role() is not null) with check (public.my_role() is not null);

-- Live-Abgleich zwischen den Handys
do $$ begin alter publication supabase_realtime add table public.watering; exception when duplicate_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.people;   exception when duplicate_object then null; end $$;

-- Haushaltskonto als Verwalter freischalten (muss zur Adresse in config.js passen)
insert into public.members (email, role) values ('fbatliner+garten@hotmail.com', 'admin')
on conflict (email) do update set role = 'admin';

-- Räume in der Wohnung
insert into public.zones (id, name, kind, light, color, note, ord) values
  ('raum-wohnzimmer',   'Wohnzimmer',   'Innenraum', 'Halbschatten', '#3B7547', '', 9000000000001),
  ('raum-schlafzimmer', 'Schlafzimmer', 'Innenraum', 'Halbschatten', '#4A6884', '', 9000000000002),
  ('raum-arbeitszimmer','Arbeitszimmer','Innenraum', 'Halbschatten', '#A8731C', '', 9000000000003),
  ('raum-bad',          'Bad',          'Innenraum', 'Schatten',     '#954F74', 'Hohe Luftfeuchte: gut für Farne, Calathea, Anthurien und Orchideen.', 9000000000004)
on conflict (id) do nothing;
