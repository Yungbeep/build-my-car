-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- Enum for part categories
create type part_category as enum (
  'TURBO', 'EXHAUST', 'SUSPENSION', 'BRAKES',
  'WHEELS', 'INTERCOOLER', 'ECU_TUNE'
);

create table cars (
  id          uuid primary key default uuid_generate_v4(),
  make        text not null,
  model       text not null,
  generation  text not null,
  year        int not null,
  base_power  int not null,
  image_url   text not null,
  created_at  timestamptz default now()
);

create table parts (
  id            uuid primary key default uuid_generate_v4(),
  name          text not null,
  brand         text not null,
  category      part_category not null,
  price         numeric(10,2) not null,
  hp_gain       int not null default 0,
  weight_delta  numeric(6,2),
  image_url     text,
  affiliate_url text,
  created_at    timestamptz default now()
);

create table part_compatibility (
  id       uuid primary key default uuid_generate_v4(),
  car_id   uuid not null references cars(id) on delete cascade,
  part_id  uuid not null references parts(id) on delete cascade,
  unique(car_id, part_id)
);

create table builds (
  id             uuid primary key default uuid_generate_v4(),
  name           text not null,
  builder_id     text not null,
  car_id         uuid not null references cars(id),
  featured       boolean default false,
  cloned_from_id uuid references builds(id) on delete set null,
  created_at     timestamptz default now(),
  updated_at     timestamptz default now()
);

create table build_parts (
  id        uuid primary key default uuid_generate_v4(),
  build_id  uuid not null references builds(id) on delete cascade,
  part_id   uuid not null references parts(id),
  unique(build_id, part_id)
);

-- Indexes for common queries
create index idx_builds_builder_id on builds(builder_id);
create index idx_builds_car_id on builds(car_id);
create index idx_builds_featured on builds(featured) where featured = true;
create index idx_part_compat_car on part_compatibility(car_id);
create index idx_build_parts_build on build_parts(build_id);

-- Auto-update updated_at on builds
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger builds_updated_at
  before update on builds
  for each row execute function update_updated_at();

-- Enable RLS with permissive policies for MVP
alter table cars enable row level security;
alter table parts enable row level security;
alter table part_compatibility enable row level security;
alter table builds enable row level security;
alter table build_parts enable row level security;

create policy "Public read/write cars" on cars for all using (true) with check (true);
create policy "Public read/write parts" on parts for all using (true) with check (true);
create policy "Public read/write part_compatibility" on part_compatibility for all using (true) with check (true);
create policy "Public read/write builds" on builds for all using (true) with check (true);
create policy "Public read/write build_parts" on build_parts for all using (true) with check (true);
