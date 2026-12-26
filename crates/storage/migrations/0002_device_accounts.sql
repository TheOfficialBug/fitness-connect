-- The person's account on the device hub, and when their data was last brought in.
create table device_accounts (
    user_id   text primary key,
    account   uuid not null,
    synced_at timestamptz
);
