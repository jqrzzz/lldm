-- Private editorial and monitoring records with one public, read-only directory RPC.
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
    url text not null check (url ~ '^https://[a-zA-Z0-9][a-zA-Z0-9.-]*(:443)?([/?#]|$)'
        and url !~ '[[:space:][:cntrl:]]' and position(chr(92) in url) = 0
        and url !~* '[?&](pwd|passcode|password|token|signature|zak)='),
    provider_resource_id text,
    provider_account_id text,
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

-- The public RPC exposes only records from this bounded projection.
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
        max(expires_at) filter (where state = 'live' and expires_at > current_timestamp) as live_until,
        bool_or(state = 'upcoming' and expires_at > current_timestamp) as is_upcoming
    from newest
    group by destination_id
)
select d.id, d.congregation_id, d.publisher_id, d.provider, d.kind, d.url,
    case
        when d.kind in ('watch', 'broadcast_page', 'join') and s.live_until is not null then 'live'
        when d.kind in ('watch', 'broadcast_page', 'join') and s.is_upcoming then 'upcoming'
        else 'unknown'
    end as state,
    case when d.kind in ('watch', 'broadcast_page', 'join') then s.live_until end as live_until
from public_destinations d
left join congregations c on c.id = d.congregation_id
left join summary s on s.destination_id = d.id
where d.public_approved_at <= current_timestamp
    and d.retired_at is null
    and (d.publisher_id is not null or c.review_state = 'verified')
    and exists (
      select 1 from evidence e
      where e.destination_id = d.id and e.field_name = 'url'
          and e.asserted_value = to_jsonb(d.url) and e.disposition = 'accepted'
    );

create view reviewed_churches as
select c.id, c.slug, c.name, c.locality, c.region, c.time_zone,
    l.address,
    case when verified_point.ok then l.latitude end as latitude,
    case when verified_point.ok then l.longitude end as longitude,
    case when verified_point.ok then l.coordinate_precision end as precision
from congregations c
join locations l on l.congregation_id = c.id and l.superseded_at is null and l.verified_at is not null
cross join lateral (
    select exists (
        select 1 from evidence e
        where e.location_id = l.id and e.field_name = 'coordinates' and e.disposition = 'accepted'
            and e.asserted_value = jsonb_build_object('latitude', l.latitude, 'longitude', l.longitude, 'precision', l.coordinate_precision)
    ) as ok
) verified_point
where c.review_state = 'verified' and c.verified_at <= current_timestamp
    and c.time_zone in (select name from pg_timezone_names)
    and exists (
        select 1 from evidence e
        where e.congregation_id = c.id and e.field_name = 'identity' and e.disposition = 'accepted'
            and e.asserted_value = jsonb_build_object('name', c.name, 'locality', c.locality,
                'region', c.region, 'country_code', c.country_code, 'time_zone', c.time_zone)
    )
    and l.address is not null and exists (
        select 1 from evidence e
        where e.location_id = l.id and e.field_name = 'address' and e.disposition = 'accepted'
            and e.asserted_value = to_jsonb(l.address)
    );

create function public.mi_iglesia_directory()
returns jsonb
language sql
stable
security definer
set search_path = pg_catalog, mi_iglesia_research
as $$
    select jsonb_build_object(
        'churches', coalesce((
            select jsonb_agg(
                (to_jsonb(c) - 'id') || jsonb_build_object(
                    'destinations', coalesce((
                        select jsonb_agg(to_jsonb(d) - 'congregation_id' - 'publisher_id' order by d.kind, d.id)
                        from public_destination_status d where d.congregation_id = c.id
                    ), '[]'::jsonb),
                    'schedules', coalesce((
                        select jsonb_agg(jsonb_build_object(
                            'id', r.id, 'weekday', r.iso_weekday, 'time', to_char(r.local_start, 'HH24:MI'),
                            'name', r.service_name
                        ) order by r.iso_weekday, r.local_start, r.id)
                        from schedule_rules r
                        where r.congregation_id = c.id and not r.is_broadcast_schedule
                            and r.verified_at <= current_timestamp and r.time_zone = c.time_zone
                            and (current_timestamp at time zone c.time_zone)::date
                                between r.effective_from and coalesce(r.effective_until, 'infinity'::date)
                            and exists (
                                select 1 from evidence e
                                where e.schedule_id = r.id and e.field_name = 'schedule' and e.disposition = 'accepted'
                                    and e.asserted_value = jsonb_build_object(
                                        'name', r.service_name, 'weekday', r.iso_weekday, 'time', to_char(r.local_start, 'HH24:MI'),
                                        'time_zone', r.time_zone, 'effective_from', r.effective_from,
                                        'effective_until', r.effective_until
                                    )
                            )
                    ), '[]'::jsonb)
                ) order by c.name, c.slug
            ) from reviewed_churches c
        ), '[]'::jsonb),
        'broadcasts', coalesce((
            select jsonb_agg((to_jsonb(d) - 'congregation_id' - 'publisher_id') ||
                jsonb_build_object('publisher', p.name) order by p.name, d.kind, d.id)
            from public_destination_status d join publishers p on p.id = d.publisher_id
            where d.kind <> 'official_site' and exists (
                select 1 from evidence e
                where e.publisher_id = p.id and e.field_name = 'name' and e.disposition = 'accepted'
                    and e.asserted_value = to_jsonb(p.name)
            )
        ), '[]'::jsonb)
    )
$$;

revoke all on function public.mi_iglesia_directory() from public;
grant execute on function public.mi_iglesia_directory() to anon, authenticated;

-- Run the limited monitor login through this group role. The viewer never uses it.
create role mi_iglesia_monitor nologin;
grant usage on schema mi_iglesia_research to mi_iglesia_monitor;

create table youtube_cooldown (
    singleton boolean primary key default true check (singleton),
    retry_at timestamptz not null
);
grant select on youtube_cooldown to mi_iglesia_monitor;

create function defer_youtube_checks(deadline timestamptz)
returns void
language sql
security definer
set search_path = pg_catalog, mi_iglesia_research
as $$
    insert into youtube_cooldown as current_cooldown (retry_at) values (deadline)
    on conflict (singleton) do update
    set retry_at = greatest(current_cooldown.retry_at, excluded.retry_at)
$$;
revoke all on function defer_youtube_checks(timestamptz) from public;
grant execute on function defer_youtube_checks(timestamptz) to mi_iglesia_monitor;

create view youtube_monitor_targets as
select d.id, d.provider_resource_id as video_id, d.provider_account_id as channel_id
from public_destinations d
join public_destination_status v on v.id = d.id
where d.provider = 'youtube' and d.kind = 'watch'
    and d.provider_resource_id ~ '^[A-Za-z0-9_-]{11}$'
    and d.provider_account_id ~ '^UC[A-Za-z0-9_-]{22}$'
    and d.url = 'https://www.youtube.com/watch?v=' || d.provider_resource_id
    and (
        exists (select 1 from reviewed_churches c where c.id = d.congregation_id)
        or exists (
            select 1 from publishers p join evidence e on e.publisher_id = p.id
            where p.id = d.publisher_id and e.field_name = 'name' and e.disposition = 'accepted'
                and e.asserted_value = to_jsonb(p.name)
        )
    );
grant select on youtube_monitor_targets to mi_iglesia_monitor;

create function record_youtube_observation(
    target uuid, video text, event_key text, observed_state text, observed_at timestamptz
)
returns void
language sql
security definer
set search_path = pg_catalog, mi_iglesia_research
as $$
    insert into status_observations (
        destination_id, broadcast_key, adapter_event_key, state, signal, effective_at, checked_at, expires_at
    )
    select id, video_id, event_key, observed_state,
        case when observed_state = 'unknown' then 'check_failed' else 'provider_api' end,
        observed_at, observed_at, observed_at + interval '3 minutes'
    from youtube_monitor_targets
    where id = target and video_id = video and observed_at <= clock_timestamp() + interval '5 seconds'
    on conflict (destination_id, adapter_event_key) do nothing
$$;
revoke all on function record_youtube_observation(uuid, text, text, text, timestamptz) from public;
grant execute on function record_youtube_observation(uuid, text, text, text, timestamptz) to mi_iglesia_monitor;

commit;
