create table public.dishes (
  id bigint generated always as identity primary key,
  category text not null,
  name text not null,
  description text not null default '',
  price int not null check (price >= 0),
  size text not null default '',
  price2 int check (price2 >= 0),
  size2 text not null default '',
  available boolean not null default true,
  photo_url text
);
create table public.admins (user_id uuid primary key references auth.users on delete cascade);

alter table public.dishes enable row level security;
alter table public.admins enable row level security;

create policy "admin sees self" on public.admins for select to authenticated using (user_id = auth.uid());
create policy "all read" on public.dishes for select using (true);
create policy "admin write" on public.dishes for all to authenticated
  using (exists (select 1 from public.admins where user_id = auth.uid()))
  with check (exists (select 1 from public.admins where user_id = auth.uid()));

grant select on public.dishes to anon, authenticated;
grant insert, update, delete on public.dishes to authenticated;
grant select on public.admins to authenticated;

insert into storage.buckets (id, name, public) values ('photos', 'photos', true);
create policy "admin upload" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and exists (select 1 from public.admins where user_id = auth.uid()));
