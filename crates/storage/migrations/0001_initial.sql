-- One person's data is always read by (user_id, date), so that is the primary key order.
-- To grow past one large table, partition days and sessions by hash of user_id: no query changes needed.
create table profiles (
    user_id    text primary key,
    data       jsonb       not null,
    updated_at timestamptz not null default now()
);

create table days (
    user_id    text        not null,
    date       date        not null,
    data       jsonb       not null,
    updated_at timestamptz not null default now(),
    primary key (user_id, date)
);

create table sessions (
    user_id     text        not null,
    id          uuid        not null,
    date        date        not null,
    external_id text,
    data        jsonb       not null,
    updated_at  timestamptz not null default now(),
    primary key (user_id, id),
    unique (user_id, external_id)
);
create index sessions_by_date on sessions (user_id, date);
