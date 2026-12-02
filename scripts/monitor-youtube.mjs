import { randomUUID } from 'node:crypto'
import { setTimeout as wait } from 'node:timers/promises'
import pg from 'pg'
import { checkYouTube, retryDeadline, youtubeState } from '../lib/youtube.mjs'

async function poll(client, key) {
  const lock = await client.query('select pg_try_advisory_lock(914822007) as locked')
  if (!lock.rows[0].locked) {
    console.log('A YouTube check is already running')
    return
  }

  const cooldown = await client.query('select retry_at from mi_iglesia_research.youtube_cooldown where retry_at > now()')
  if (cooldown.rowCount) {
    console.log(`YouTube checks deferred until ${cooldown.rows[0].retry_at.toISOString()}.`)
    return
  }

  const { rows: targets } = await client.query('select * from mi_iglesia_research.youtube_monitor_targets order by id')
  // Request each verified video once, with at most 50 unique IDs per request.
  const ids = [...new Set(targets.map(target => target.video_id))]
  let failure
  for (let offset = 0; offset < ids.length; offset += 50) {
    const batch = ids.slice(offset, offset + 50)
    const inBatch = new Set(batch)
    const result = failure ?? await checkYouTube(batch, key)
    if (result.error && !failure) {
      const retryAt = retryDeadline(result.status, result.retryAfter)
      await client.query('select mi_iglesia_research.defer_youtube_checks($1)', [retryAt])
      failure = { ...result, retryAt }
    }
    const run = randomUUID()
    const observed = new Date()
    for (const target of targets.filter(item => inBatch.has(item.video_id))) {
      const state = youtubeState(result.videos?.get(target.video_id), target)
      await client.query(
        'select mi_iglesia_research.record_youtube_observation($1,$2,$3,$4,$5)',
        [target.id, target.video_id, run, state, observed],
      )
    }
  }
  if (failure) {
    throw new Error(`${failure.error}. Checks deferred until ${failure.retryAt.toISOString()}. Affected targets now have unknown status.`)
  }
  console.log(`Checked ${ids.length} public YouTube video(s).`)
}

async function runCheck() {
  const client = new pg.Client({ connectionString: process.env.MONITOR_DATABASE_URL, connectionTimeoutMillis: 5000, statement_timeout: 8000 })
  try {
    await client.connect()
    await poll(client, process.env.YOUTUBE_API_KEY)
    return true
  } catch (error) {
    // Connection errors may contain deployment details. Only echo our provider diagnostic.
    console.error(error.message.startsWith('YouTube') ? error.message : 'YouTube monitor could not complete its database operations.')
    return false
  } finally {
    await client.end()
  }
}

if (!process.env.MONITOR_DATABASE_URL || !process.env.YOUTUBE_API_KEY) {
  console.error('Set MONITOR_DATABASE_URL and YOUTUBE_API_KEY for the monitoring worker.')
  process.exitCode = 1
} else if (process.argv.includes('--watch')) {
  const stop = new AbortController()
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => stop.abort())
  while (!stop.signal.aborted) {
    await runCheck()
    await wait(60000, undefined, { signal: stop.signal }).catch(error => {
      if (error.name !== 'AbortError') throw error
    })
  }
} else if (!await runCheck()) {
  process.exitCode = 1
}
