import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'

const migrations = new URL('../supabase/migrations/', import.meta.url)

test('public directory requires field evidence, restricts worker access, and clears live state', async () => {
  const db = new PGlite()
  try {
    await db.exec('create role anon; create role authenticated;')
    for (const migration of (await readdir(migrations)).filter(name => name.endsWith('.sql')).sort()) {
      await db.exec(await readFile(new URL(migration, migrations), 'utf8'))
    }
    await db.exec(`
      set search_path = mi_iglesia_research, pg_catalog;
      insert into congregations (slug, name, locality, country_code, time_zone, review_state, verified_at)
      values ('example', 'Example', 'Example City', 'US', 'America/Los_Angeles', 'verified', now()),
             ('lead', 'Candidate Lead', 'Example City', 'US', null, 'candidate', null);
      insert into locations (congregation_id, address, latitude, longitude, coordinate_precision, verified_at)
      select id, 'Example address', 32.678, -117.099, 'locality', now() from congregations;
      insert into sources (source_type, attribution) values ('host_confirmation', 'Synthetic test');
      insert into evidence (source_id, congregation_id, field_name, asserted_value, retrieved_at, verified_at, disposition)
      select s.id, c.id, 'identity', jsonb_build_object('name', c.name, 'locality', c.locality, 'region', c.region,
          'country_code', c.country_code, 'time_zone', c.time_zone), now(), now(), 'accepted'
      from sources s cross join congregations c;
      insert into evidence (source_id, location_id, field_name, asserted_value, retrieved_at, verified_at, disposition)
      select s.id, l.id, 'address', to_jsonb(l.address), now(), now(), 'accepted'
      from sources s cross join locations l;
      insert into public_destinations (congregation_id, provider, kind, url, provider_resource_id, provider_account_id, verified_at, public_approved_at)
      select id, 'youtube', 'watch', 'https://www.youtube.com/watch?v=a1b2c3d4e5f', 'a1b2c3d4e5f',
          'UC1234567890123456789012', now(), now() from congregations;
    `)
    const publicDirectory = async () => (await db.query('select public.mi_iglesia_directory() as directory')).rows[0].directory
    await db.exec('set role anon')
    let directory = await publicDirectory()
    assert.equal(directory.churches.length, 1)
    assert.equal(directory.churches[0].latitude, null)
    assert.equal(directory.churches[0].destinations.length, 0)
    await assert.rejects(() => db.query('select * from mi_iglesia_research.evidence'), {code:'42501'})
    await db.exec(`
      reset role;
      insert into evidence (source_id, destination_id, field_name, asserted_value, retrieved_at, verified_at, disposition)
      select s.id, d.id, 'url', to_jsonb(d.url), now(), now(), 'accepted'
      from sources s cross join public_destinations d;
      set role mi_iglesia_monitor;
    `)
    const targets = (await db.query('select * from mi_iglesia_research.youtube_monitor_targets')).rows
    assert.equal(targets.length, 1)
    await assert.rejects(() => db.query('delete from mi_iglesia_research.congregations'), {code:'42501'})
    await db.exec(`
      select defer_youtube_checks('2030-01-01Z');
      select defer_youtube_checks('2029-01-01Z');
    `)
    const cooldown = await db.query('select retry_at from youtube_cooldown')
    assert.equal(cooldown.rows[0].retry_at.toISOString(), '2030-01-01T00:00:00.000Z')
    await assert.rejects(() => db.query('delete from youtube_cooldown'), {code:'42501'})
    const observe = (key, state, ago) => db.query(`
      select mi_iglesia_research.record_youtube_observation($1, $2, $3, $4, now() - $5::int * interval '1 second')
    `, [targets[0].id, targets[0].video_id, key, state, ago])
    await observe('stale', 'live', 300)
    const publicState = async () => {
      await db.exec('reset role; set role anon;')
      const data = await publicDirectory()
      await db.exec('reset role; set role mi_iglesia_monitor;')
      return data.churches[0].destinations[0].state
    }
    assert.equal(await publicState(), 'unknown')
    await observe('scheduled', 'upcoming', 130)
    assert.equal(await publicState(), 'upcoming')
    await observe('start', 'live', 120)
    assert.equal(await publicState(), 'live')
    await observe('end', 'ended', 100)
    await observe('late', 'live', 110)
    assert.equal(await publicState(), 'ended')
    await observe('end', 'live', 80)
    assert.equal(await publicState(), 'ended')
    assert.equal((await db.query('select * from youtube_monitor_targets')).rows.length, 0)

    await db.exec(`
      reset role;
      update status_observations
      set checked_at = now() - interval '10 minutes', effective_at = now() - interval '10 minutes',
          expires_at = now() - interval '7 minutes'
      where adapter_event_key = 'end';
      set role mi_iglesia_monitor;
    `)
    assert.equal(await publicState(), 'ended')

    await db.exec('reset role')
    await db.query(`
      update public_destinations
      set provider_resource_id = 'x1y2z3a4b5c', url = 'https://www.youtube.com/watch?v=x1y2z3a4b5c'
      where id = $1
    `, [targets[0].id])
    await db.query(`
      insert into evidence (source_id, destination_id, field_name, asserted_value, retrieved_at, verified_at, disposition)
      select s.id, d.id, 'url', to_jsonb(d.url), now(), now(), 'accepted'
      from sources s cross join public_destinations d where d.id = $1
    `, [targets[0].id])
    await db.exec('set role mi_iglesia_monitor')
    assert.equal(await publicState(), 'unknown')
    assert.equal((await db.query('select video_id from youtube_monitor_targets')).rows[0].video_id, 'x1y2z3a4b5c')
  } finally {
    await db.close()
  }
})
