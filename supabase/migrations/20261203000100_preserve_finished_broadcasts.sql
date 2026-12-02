begin;

set local search_path = mi_iglesia_research, pg_catalog;

create or replace view public_destination_status as
with newest as (
    select distinct on (o.destination_id, o.broadcast_key)
        o.destination_id, o.state, o.expires_at,
        bool_or(o.state = 'ended') over (partition by o.destination_id, o.broadcast_key) as has_ended
    from status_observations o
    join public_destinations d on d.id = o.destination_id
    where o.checked_at <= current_timestamp
        and (d.provider <> 'youtube' or d.kind <> 'watch' or (
            o.broadcast_key = d.provider_resource_id
            and d.url = 'https://www.youtube.com/watch?v=' || d.provider_resource_id
        ))
    order by o.destination_id, o.broadcast_key, o.effective_at desc, o.checked_at desc, o.id desc
), summary as (
    select destination_id,
        max(expires_at) filter (where state = 'live' and not has_ended and expires_at > current_timestamp) as live_until,
        bool_or(state = 'upcoming' and not has_ended and expires_at > current_timestamp) as is_upcoming,
        bool_or(has_ended) as has_ended
    from newest
    group by destination_id
)
select d.id, d.congregation_id, d.publisher_id, d.provider, d.kind, d.url,
    case
        when d.kind in ('watch', 'broadcast_page', 'join') and s.live_until is not null then 'live'
        when d.kind in ('watch', 'broadcast_page', 'join') and s.is_upcoming then 'upcoming'
        when d.kind = 'watch' and s.has_ended then 'ended'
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

create or replace view youtube_monitor_targets as
select d.id, d.provider_resource_id as video_id, d.provider_account_id as channel_id
from public_destinations d
join public_destination_status v on v.id = d.id
where d.provider = 'youtube' and d.kind = 'watch' and v.state <> 'ended'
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

commit;
