create table if not exists public.events (
    id bigint primary key,
    title text not null,
    date date,
    time text,
    description text
);

create table if not exists public.sermons (
    id bigint primary key,
    title text not null,
    preacher text,
    date date,
    "youtubeId" text,
    description text
);

create table if not exists public.gallery (
    id bigint primary key,
    title text not null,
    date timestamptz,
    "imageUrl" text not null,
    description text,
    category text
);

create table if not exists public.prayer_requests (
    id bigint primary key,
    name text not null,
    request text not null,
    anonymous boolean not null default false,
    date timestamptz not null default now(),
    prayed integer not null default 0,
    status text not null default 'new',
    "updatedAt" timestamptz
);

create table if not exists public.messages (
    id bigint primary key,
    name text not null,
    email text not null,
    phone text,
    message text not null,
    type text not null default 'contact',
    date timestamptz not null default now()
);

create table if not exists public.users (
    id bigint primary key,
    username text not null unique,
    password text not null,
    role text not null default 'admin'
);

alter table public.events enable row level security;
alter table public.sermons enable row level security;
alter table public.gallery enable row level security;
alter table public.prayer_requests enable row level security;
alter table public.messages enable row level security;
alter table public.users enable row level security;

grant all on public.events, public.sermons, public.gallery,
    public.prayer_requests, public.messages, public.users to service_role;

insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do update set public = excluded.public;
