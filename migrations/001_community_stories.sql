create table if not exists community_stories (
  id text primary key,
  name text not null,
  place text not null,
  country text not null,
  lat double precision not null,
  lng double precision not null,
  background text not null,
  traditions text not null default '',
  missing_from_history text not null default '',
  takeaway text not null default '',
  is_anonymous boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists community_stories_created_at_idx
  on community_stories (created_at desc);
