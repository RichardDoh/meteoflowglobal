-- MeteoFlow corporate website — lead management schema
-- Apply with: npm run db:migrate   (requires DATABASE_URL)

create table if not exists schema_migrations (
  version text primary key,
  applied_at timestamptz not null default now()
);

do $$ begin
  create type lead_status as enum ('new', 'in_review', 'responded', 'closed', 'spam');
exception when duplicate_object then null; end $$;

create table if not exists contact_submissions (
  id            uuid primary key,
  name          text not null check (char_length(name) between 1 and 120),
  email         text not null check (char_length(email) between 3 and 254 and position('@' in email) > 1),
  organisation  text check (organisation is null or char_length(organisation) <= 160),
  country       text not null check (char_length(country) between 1 and 80),
  category      text not null check (char_length(category) <= 80),
  subject       text not null check (char_length(subject) between 1 and 160),
  message       text not null check (char_length(message) between 10 and 5000),
  consent_at    timestamptz not null,
  submitted_at  timestamptz not null default now(),
  status        lead_status not null default 'new'
);

create table if not exists partnership_enquiries (
  id                       uuid primary key,
  enquiry_type             text not null check (enquiry_type in ('Strategic partnership', 'Investment')),
  name                     text not null check (char_length(name) between 1 and 120),
  work_email               text not null check (char_length(work_email) between 3 and 254 and position('@' in work_email) > 1),
  organisation             text not null check (char_length(organisation) between 1 and 160),
  role                     text check (role is null or char_length(role) <= 120),
  country                  text not null check (char_length(country) between 1 and 80),
  organisation_type        text not null check (char_length(organisation_type) <= 80),
  partnership_interest     text not null check (char_length(partnership_interest) <= 80),
  service_interest         text not null check (char_length(service_interest) <= 80),
  proposed_collaboration   text not null check (char_length(proposed_collaboration) between 10 and 5000),
  requirements             text check (requirements is null or char_length(requirements) <= 5000),
  preferred_contact_method text not null check (char_length(preferred_contact_method) <= 40),
  consent_at               timestamptz not null,
  submitted_at             timestamptz not null default now(),
  status                   lead_status not null default 'new'
);

create index if not exists contact_submissions_submitted_idx on contact_submissions (submitted_at desc);
create index if not exists partnership_enquiries_submitted_idx on partnership_enquiries (submitted_at desc);

-- Personal data is never exposed through a public API. If you use Supabase,
-- enable Row Level Security with NO policies so the anon/public roles cannot
-- read or write these tables; the website connects with a dedicated role.
alter table contact_submissions enable row level security;
alter table partnership_enquiries enable row level security;
