-- Garden Garcia · tabelas de conteúdo no Supabase
-- Rode no SQL Editor do Supabase. Depois importe cms/seed/supabase-seed.sql (gerado por `npm run cms:seed`).
-- O site só LÊ estes dados (chave anon). Edite pelo painel do Supabase (Table Editor).

create table if not exists public.services (
  slug text primary key,
  kind text not null default 'servico' check (kind in ('servico', 'produto')),
  number text,
  title text not null,
  short_title text not null,
  tagline text,
  summary text not null,
  intro text[],
  image_url text,
  image_alt text,
  accent text,
  included text[],
  ideal_for text[],
  steps jsonb,        -- [{ "title": "...", "text": "..." }]
  gallery jsonb,      -- [{ "src": "https://...", "alt": "..." }]
  faq jsonb,          -- [{ "q": "...", "a": "..." }]
  products jsonb,     -- [{ "name": "...", "description": "...", "catalogCategory": "cactos", "image": "https://..." }]
  whatsapp_message text,
  position int not null default 0,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.catalog_categories (
  id text primary key,            -- vira o endereço /catalogo/<id>
  label text not null,
  icon text,
  position int not null default 0,
  active boolean not null default true
);

create table if not exists public.catalog_items (
  id text primary key,
  name text not null,
  scientific text,
  category_id text not null references public.catalog_categories (id) on update cascade,
  light text check (light in ('sol', 'meia-sombra', 'interior')),
  care text check (care in ('Fácil', 'Moderado')),
  description text,
  image_url text,
  instagram boolean not null default false,
  position int not null default 0,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id bigint generated always as identity primary key,
  name text not null,
  service text,
  city text,
  rating smallint not null check (rating between 1 and 5),
  text text not null,
  approved boolean not null default false,  -- só aparece no site depois de aprovada
  created_at timestamptz not null default now()
);

create table if not exists public.faq_items (
  id bigint generated always as identity primary key,
  question text not null unique,
  answer text not null,
  position int not null default 0,
  active boolean not null default true
);

-- Segurança: leitura pública só do que pode aparecer no site; nenhuma escrita pela chave anon
alter table public.services enable row level security;
alter table public.catalog_categories enable row level security;
alter table public.catalog_items enable row level security;
alter table public.testimonials enable row level security;
alter table public.faq_items enable row level security;

drop policy if exists "leitura publica" on public.services;
drop policy if exists "leitura publica" on public.catalog_categories;
drop policy if exists "leitura publica" on public.catalog_items;
drop policy if exists "leitura publica aprovadas" on public.testimonials;
drop policy if exists "leitura publica" on public.faq_items;

create policy "leitura publica" on public.services for select to anon using (true);
create policy "leitura publica" on public.catalog_categories for select to anon using (true);
create policy "leitura publica" on public.catalog_items for select to anon using (true);
create policy "leitura publica aprovadas" on public.testimonials for select to anon using (approved);
create policy "leitura publica" on public.faq_items for select to anon using (true);
