const minute = 60_000
const day = 1440 * minute

// Represent the church's clock readings as UTC fields for calendar arithmetic.
// These values are local wall times, not the actual instants of the services.
function wallTime(format, instant) {
  const fields = {}
  for (const { type, value } of format.formatToParts(instant)) {
    if (type !== 'literal') fields[type] = Number(value)
  }
  return Date.UTC(fields.year, fields.month - 1, fields.day, fields.hour, fields.minute, fields.second)
}

function sundayInZone(zone, cutoff) {
  try {
    const format = new Intl.DateTimeFormat('en-GB', {
      timeZone: zone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
    })
    const local = new Date(wallTime(format, cutoff))
    const daysAhead = (7 - local.getUTCDay()) % 7
    const sunday = local.setUTCHours(0, 0, 0, 0) + daysAhead * day
    return { format, sunday, starts: new Map() }
  } catch {
    // Never silently interpret an unknown church zone in the phone's zone.
    return null
  }
}

function resolveStart(format, wall) {
  // Try the offsets on both sides of a possible transition. Round-tripping
  // skips nonexistent times and picks the first occurrence of a repeated hour.
  for (const sample of [wall - day, wall + day]) {
    const offset = wallTime(format, sample) - sample
    const instant = wall - offset
    if (wallTime(format, instant) === wall) return instant
  }
  return null
}

function nextStart({ format, sunday }, time, cutoff) {
  const [hour, minutes] = time.split(':').map(Number)
  const target = sunday + (hour * 60 + minutes) * minute
  // This Sunday may have passed and next Sunday's time may fall in a DST gap.
  for (const daysAhead of [0, 7, 14]) {
    const start = resolveStart(format, target + daysAhead * day)
    if (start !== null && start >= cutoff) return start
  }
  return null
}

export function upcomingServices(churches, now = Date.now()) {
  if (!Array.isArray(churches) || !Number.isFinite(now) || !Number.isFinite(new Date(now).getTime())) return []
  const zones = new Map()
  const services = []
  // A late Sunday service can still be near its start on Monday morning.
  const cutoff = now - 75 * minute
  for (const church of churches) {
    const zone = church?.time_zone
    if (typeof zone !== 'string' || !zone || !Array.isArray(church.schedules)) continue
    for (const rule of church.schedules) {
      if (rule?.weekday !== 7 || typeof rule.time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(rule.time)) continue
      if (!zones.has(zone)) zones.set(zone, sundayInZone(zone, cutoff))
      const clock = zones.get(zone)
      if (!clock) continue
      if (!clock.starts.has(rule.time)) clock.starts.set(rule.time, nextStart(clock, rule.time, cutoff))
      const startsAt = clock.starts.get(rule.time)
      if (startsAt === null) continue
      services.push({ church, rule, startsAt, isNear: startsAt <= now + 15 * minute })
    }
  }
  return services.sort((a, b) => a.startsAt - b.startsAt)
}

function utcStamp(instant) {
  return new Date(instant).toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'
}

// A single absolute occurrence travels across time zones. Keep the calendar
// independent of the viewer's saved invitations and the church's destinations.
export function serviceCalendar(service, origin, now = Date.now()) {
  const slug = service?.church?.slug
  const start = service?.startsAt
  if (typeof slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null
  if (![start, now].every(t => Number.isFinite(t) && Number.isFinite(new Date(t).getTime())) || start <= now) return null
  let site
  try { site = new URL(origin) } catch { return null }
  if (!['https:', 'http:'].includes(site.protocol)) return null
  const url = `${site.origin}/?iglesia=${slug}`
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mi Iglesia//Calendario//ES',
    'BEGIN:VEVENT', `UID:${slug}-${start}@${site.hostname}`,
    `DTSTAMP:${utcStamp(now)}`, `DTSTART:${utcStamp(start)}`,
    'SUMMARY:Servicio dominical', `URL:${url}`, `DESCRIPTION:Abre Mi Iglesia.\\n${url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT10M',
    'DESCRIPTION:Servicio dominical en 10 minutos', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].map(line => line.replace(/.{74}(?=.)/g, '$&\r\n ')).join('\r\n')
}
