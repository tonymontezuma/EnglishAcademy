-- Foundation only: public access is restricted to each student's own records.
-- Room membership management, XP assignment and invitations require a future audited server-side flow.
create table public.students (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(trim(display_name)) between 1 and 100),
  cefr_level text check (cefr_level in ('pre-a1','a1','a2','b1','b2','c1','c2')),
  created_at timestamptz not null default now()
);
create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students(id) on delete cascade,
  completed_at timestamptz not null,
  duration_minutes integer check (duration_minutes between 1 and 1440),
  summary text,
  created_at timestamptz not null default now(),
  unique (id, student_id)
);
create table public.rooms (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.students(id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 100),
  created_at timestamptz not null default now()
);
create table public.room_members (
  room_id uuid not null references public.rooms(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  joined_at timestamptz not null default now(),
  primary key (room_id,student_id)
);
create table public.room_invites (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  created_by uuid not null references public.students(id) on delete cascade,
  token_hash text not null unique,
  expires_at timestamptz not null,
  redeemed_at timestamptz,
  created_at timestamptz not null default now()
);
create table public.xp_events (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null unique,
  student_id uuid not null,
  points integer not null check (points >= 0),
  created_at timestamptz not null default now(),
  foreign key (lesson_id,student_id) references public.lessons(id,student_id) on delete cascade,
  unique (id,student_id)
);
create table public.room_xp_events (
  room_id uuid not null references public.rooms(id) on delete cascade,
  xp_event_id uuid not null,
  student_id uuid not null,
  primary key (room_id,xp_event_id),
  foreign key (xp_event_id,student_id) references public.xp_events(id,student_id) on delete cascade,
  foreign key (room_id,student_id) references public.room_members(room_id,student_id) on delete cascade
);
create table public.achievements (
  id text primary key,
  title text not null,
  description text not null
);
create table public.student_achievements (
  student_id uuid not null references public.students(id) on delete cascade,
  achievement_id text not null references public.achievements(id),
  earned_at timestamptz not null default now(),
  primary key (student_id,achievement_id)
);
create index lessons_student_date on public.lessons(student_id,completed_at desc);
create index room_members_student on public.room_members(student_id);
create index xp_events_student on public.xp_events(student_id);
create index room_xp_events_student on public.room_xp_events(student_id);
alter table public.students enable row level security;
alter table public.lessons enable row level security;
alter table public.rooms enable row level security;
alter table public.room_members enable row level security;
alter table public.room_invites enable row level security;
alter table public.xp_events enable row level security;
alter table public.room_xp_events enable row level security;
alter table public.achievements enable row level security;
alter table public.student_achievements enable row level security;
revoke all on public.students, public.lessons, public.rooms, public.room_members, public.room_invites, public.xp_events, public.room_xp_events, public.achievements, public.student_achievements from anon, authenticated;
grant select,insert,update on public.students to authenticated;
grant select on public.lessons, public.rooms, public.room_members, public.xp_events, public.room_xp_events, public.achievements, public.student_achievements to authenticated;
create policy student_read on public.students for select to authenticated using (id=(select auth.uid()));
create policy student_insert on public.students for insert to authenticated with check (id=(select auth.uid()));
create policy student_update on public.students for update to authenticated using (id=(select auth.uid())) with check (id=(select auth.uid()));
create policy lessons_read on public.lessons for select to authenticated using (student_id=(select auth.uid()));
create policy member_read on public.room_members for select to authenticated using (student_id=(select auth.uid()));
create policy rooms_read on public.rooms for select to authenticated using (owner_id=(select auth.uid()) or exists(select 1 from public.room_members m where m.room_id=id and m.student_id=(select auth.uid())));
create policy xp_read on public.xp_events for select to authenticated using (student_id=(select auth.uid()));
create policy room_xp_read on public.room_xp_events for select to authenticated using (student_id=(select auth.uid()));
create policy achievements_read on public.achievements for select to authenticated using (true);
create policy student_achievements_read on public.student_achievements for select to authenticated using (student_id=(select auth.uid()));
