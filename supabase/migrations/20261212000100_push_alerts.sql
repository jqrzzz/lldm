-- Private browser credentials. Keep this schema out of the public directory and PostgREST.
begin;
create schema mi_iglesia_alerts;
revoke all on schema mi_iglesia_alerts from public;
create role mi_iglesia_push nologin;

create table mi_iglesia_alerts.subscriptions (
    id uuid primary key default gen_random_uuid(),
    endpoint text unique not null check (length(endpoint) between 1 and 2048),
    p256dh text not null,
    auth text not null,
    church text check (church ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    expires_at timestamptz
);

-- A lease prevents concurrent runs from sending the same alert. The workers can
-- retry an unfinished delivery after the lease expires, even after a crash.
create table mi_iglesia_alerts.deliveries (
    subscription_id uuid references mi_iglesia_alerts.subscriptions on delete cascade,
    event_key text not null,
    live_until timestamptz not null,
    retry_at timestamptz not null default now() + interval '50 seconds',
    sent boolean not null default false,
    primary key (subscription_id, event_key)
);

grant usage on schema mi_iglesia_alerts to mi_iglesia_push;
grant select, insert, update, delete on all tables in schema mi_iglesia_alerts to mi_iglesia_push;
commit;
