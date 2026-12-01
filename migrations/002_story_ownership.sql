alter table community_stories
  add column if not exists owner_sub text;

create index if not exists community_stories_owner_sub_idx
  on community_stories (owner_sub);

create table if not exists atlas_moderators (
  sub text primary key,
  created_at timestamptz not null default now()
);
