-- PostgreSQL feasibility draft. Apply only in a disposable database for review.
begin;

create schema mi_iglesia_research;
revoke all on schema mi_iglesia_research from public;
set local search_path = mi_iglesia_research, pg_catalog;

create table congregations (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    name text not null,
    locality text not null,
    region text,
    country_code text not null check (country_code ~ '^[A-Z]{2}$'),
    time_zone text,
    review_state text not null default 'candidate'
        check (review_state in ('candidate', 'verified', 'retired')),
    verified_at timestamptz,
    check (review_state <> 'verified' or (verified_at is not null and time_zone is not null))
);

create table locations (
    id uuid primary key default gen_random_uuid(),
    congregation_id uuid not null references congregations,
    address text,
    latitude double precision check (latitude between -90 and 90),
    longitude double precision check (longitude between -180 and 180),
    coordinate_precision text check (coordinate_precision in ('building', 'parcel', 'street', 'locality')),
    verified_at timestamptz,
    superseded_at timestamptz,
    unique (congregation_id, id),
    check ((latitude is null) = (longitude is null)),
    check ((latitude is null) = (coordinate_precision is null)),
    check (address is not null or latitude is not null)
);
create unique index locations_one_current on locations (congregation_id) where superseded_at is null;

-- Organization-wide media belongs to a separately verified publisher.
create table publishers (
    id uuid primary key default gen_random_uuid(),
    name text not null
);

-- This table is for public destinations. Private invitations belong outside the directory.
create table public_destinations (
    id uuid primary key default gen_random_uuid(),
    congregation_id uuid references congregations,
    publisher_id uuid references publishers,
    provider text not null check (provider in ('youtube', 'facebook', 'website', 'zoom')),
    kind text not null check (kind in ('official_site', 'channel', 'broadcast_page', 'watch', 'join')),
    url text not null check (url ~ '^https://[^/[:space:]]'),
    provider_resource_id text,
    verified_at timestamptz,
    public_approved_at timestamptz,
    retired_at timestamptz,
    check (num_nonnulls(congregation_id, publisher_id) = 1),
    check (kind <> 'join' or provider = 'zoom'),
    check (provider <> 'zoom' or kind = 'join'),
    check (kind <> 'official_site' or provider = 'website'),
    check (public_approved_at is null or verified_at is not null)
);

-- Weekly local wall times; individual occurrences and cancellations can be added as exceptions.
create table schedule_rules (
    id uuid primary key default gen_random_uuid(),
    congregation_id uuid not null references congregations,
    service_name text not null,
    is_broadcast_schedule boolean not null default false,
    iso_weekday smallint not null check (iso_weekday between 1 and 7),
    local_start time without time zone not null check (local_start < time '24:00'),
    time_zone text not null,
    effective_from date not null,
    effective_until date,
    verified_at timestamptz,
    check (effective_until is null or effective_until >= effective_from)
);
create table schedule_exceptions (
    schedule_id uuid not null references schedule_rules,
    local_service_date date not null,
    cancelled boolean not null,
    replacement_local_start time without time zone check (replacement_local_start < time '24:00'),
    verified_at timestamptz,
    primary key (schedule_id, local_service_date),
    check (cancelled = (replacement_local_start is null))
);

create table sources (
    id uuid primary key default gen_random_uuid(),
    source_type text not null check (source_type in (
        'organization', 'congregation', 'publisher', 'public_registry', 'map', 'host_confirmation', 'archive'
    )),
    attribution text not null,
    public_url text check (public_url ~ '^https://[^/[:space:]]'),
    reuse_terms text
);

-- Attach normalized claims to exactly one record. Failed fetches belong in the research log.
create table evidence (
    id uuid primary key default gen_random_uuid(),
    source_id uuid not null references sources,
    congregation_id uuid references congregations,
    location_id uuid references locations,
    publisher_id uuid references publishers,
    destination_id uuid references public_destinations,
    schedule_id uuid references schedule_rules,
    field_name text not null,
    asserted_value jsonb not null,
    retrieved_at timestamptz not null,
    source_date date,
    verified_at timestamptz,
    disposition text not null default 'unreviewed'
        check (disposition in ('unreviewed', 'accepted', 'contradicted', 'outdated')),
    check (num_nonnulls(congregation_id, location_id, publisher_id, destination_id, schedule_id) = 1),
    check (verified_at is null or verified_at >= retrieved_at),
    check (disposition <> 'accepted' or verified_at is not null)
);

-- Observations are for verified PUBLIC destinations. Each record describes a particular event.
-- Internal webhook payloads and private Zoom meeting identifiers belong outside this schema.
create table status_observations (
    id bigint generated always as identity primary key,
    destination_id uuid not null references public_destinations,
    broadcast_key text not null,
    adapter_event_key text not null,
    state text not null check (state in ('live', 'upcoming', 'ended', 'unknown')),
    signal text not null check (signal in ('provider_api', 'host_webhook', 'first_party_feed', 'check_failed')),
    effective_at timestamptz not null,
    checked_at timestamptz not null,
    expires_at timestamptz not null,
    unique (destination_id, adapter_event_key),
    check (effective_at <= checked_at and checked_at < expires_at),
    check ((signal = 'check_failed') = (state = 'unknown'))
);
create index observations_latest_per_broadcast on status_observations
    (destination_id, broadcast_key, effective_at desc, checked_at desc, id desc);

-- No grants are made here. The eventual server role can read this bounded projection.
-- A terminal observation supersedes a prior live observation for the same event.
-- Expiry returns unknown and does not resurrect an older observation.
create view public_destination_status as
with newest as (
    select distinct on (destination_id, broadcast_key)
        destination_id, state, checked_at, expires_at
    from status_observations
    where checked_at <= current_timestamp
    order by destination_id, broadcast_key, effective_at desc, checked_at desc, id desc
), summary as (
    select destination_id,
        bool_or(state = 'live' and expires_at > current_timestamp) as is_live,
        bool_or(state = 'upcoming' and expires_at > current_timestamp) as is_upcoming,
        max(checked_at) as last_checked_at
    from newest
    group by destination_id
)
select d.id, d.congregation_id, d.publisher_id, d.provider, d.kind, d.url,
    case
        when d.kind in ('watch', 'broadcast_page', 'join') and s.is_live then 'live'
        when d.kind in ('watch', 'broadcast_page', 'join') and s.is_upcoming then 'upcoming'
        else 'unknown'
    end as state,
    s.last_checked_at
from public_destinations d
left join congregations c on c.id = d.congregation_id
left join summary s on s.destination_id = d.id
where d.public_approved_at <= current_timestamp
    and d.retired_at is null
    and (d.publisher_id is not null or c.review_state = 'verified');

commit;
