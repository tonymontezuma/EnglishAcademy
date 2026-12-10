-- Students may register only their own lessons; XP remains server-controlled.
grant insert (student_id, completed_at, duration_minutes, summary) on public.lessons to authenticated;

create policy lessons_insert_own on public.lessons
  for insert to authenticated
  with check (student_id = (select auth.uid()));

alter table public.lessons add constraint lessons_summary_length
  check (summary is null or char_length(summary) <= 2000);
