export function youtubeState(video, target, now = Date.now()) {
  if (video?.id !== target.video_id ||
      video.snippet?.channelId !== target.channel_id ||
      video.status?.privacyStatus !== 'public') return 'unknown'

  const details = video.liveStreamingDetails
  const startedAt = Date.parse(details?.actualStartTime)
  if (details?.actualEndTime) {
    const endedAt = Date.parse(details.actualEndTime)
    return startedAt <= endedAt && endedAt <= now ? 'ended' : 'unknown'
  }
  if (video.snippet.liveBroadcastContent === 'live' && startedAt <= now) return 'live'
  if (video.snippet.liveBroadcastContent === 'upcoming' && !details?.actualStartTime &&
      Number.isFinite(Date.parse(details?.scheduledStartTime))) return 'upcoming'
  return 'unknown'
}

export function retryDeadline(status, retryAfter, now = Date.now()) {
  const fallback = status === 403 ? 3600000 : status === 429 ? 600000 : 120000
  const serverDeadline = /^\d+$/.test(retryAfter ?? '')
    ? now + Number(retryAfter) * 1000
    : Date.parse(retryAfter)
  const validDeadline = Number.isFinite(new Date(serverDeadline).getTime()) ? serverDeadline : now
  return new Date(Math.max(now + fallback, validDeadline))
}

export async function checkYouTube(ids, key, request = fetch) {
  const url = new URL('https://www.googleapis.com/youtube/v3/videos')
  url.search = new URLSearchParams({
    part: 'snippet,status,liveStreamingDetails',
    fields: 'items(id,snippet(channelId,liveBroadcastContent),status(privacyStatus),liveStreamingDetails(actualStartTime,actualEndTime,scheduledStartTime))',
    id: ids.join(','),
  })
  try {
    const reply = await request(url, {
      headers: { 'X-Goog-Api-Key': key },
      signal: AbortSignal.timeout(9000),
    })
    if (reply.ok) {
      const payload = await reply.json()
      if (!Array.isArray(payload.items)) return { error: 'Invalid YouTube response' }
      return { videos: new Map(payload.items.map(video => [video.id, video])) }
    }
    return {
      error: `YouTube HTTP ${reply.status}`,
      status: reply.status,
      retryAfter: reply.headers.get('retry-after'),
    }
  } catch {
    return { error: 'YouTube check failed' }
  }
}
