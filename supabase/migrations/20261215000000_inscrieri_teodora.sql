-- Înscrierile la „Fără să te pierzi pe tine” (Teodora Mețiu × Vera Lozovanu-Guțu, 27–28 feb 2027)
create table if not exists public.inscrieri_teodora (
  id uuid primary key default gen_random_uuid(),
  creat_la timestamptz not null default now(),
  nume text not null,
  telefon text not null,
  email text not null,
  instagram text,
  tarif text not null check (tarif in ('329', '449')),
  plata text not null default 'avans' check (plata in ('avans', 'integral')),
  sursa text,
  -- pentru Anastasia
  contactat boolean not null default false,
  achitat text not null default 'nimic' check (achitat in ('nimic', 'avans', 'integral')),
  nota text
);

alter table public.inscrieri_teodora enable row level security;

-- Vizitatorii pot doar să trimită o înscriere. Nu pot citi, modifica sau șterge nimic.
create policy "oricine poate trimite o inscriere"
  on public.inscrieri_teodora for insert
  to anon, authenticated
  with check (true);
