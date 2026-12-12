// Only rebuild attendee links. A copied invitation can contain a host token,
// tracking parameters, dial-in instructions and a separate, plain-text password.
const joinLink = /^https:\/\/((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)?(?:zoom\.us|zoomgov\.com))\/(j\/\d{9,11}|my\/[a-z][a-z0-9.]{4,39})\/?(?:\?([^#\s]*))?(?:#\S*)?$/i

function attendeeUrl(value) {
  const match = joinLink.exec(value)
  if (!match) return null
  const url = new URL(`https://${match[1]}/${match[2]}`)
  const passwords = new URLSearchParams(match[3]).getAll('pwd')
  if (passwords.length > 1) return null
  if (passwords.length) {
    if (!/^[a-z0-9._~+/=-]{1,256}$/i.test(passwords[0])) return null
    url.searchParams.set('pwd', passwords[0])
  }
  return url.href
}

export function zoomInvite(text) {
  if (typeof text !== 'string' || text.length > 12000) return null
  if (!text.includes('://')) {
    // Some invitations only include a labeled ID and a separate passcode.
    const labels = [...text.matchAll(/^[ \t]*(?:id de (?:la )?reuni[oó]n|meeting id)[ \t]*:?[ \t]*(.+)$/gim)]
    const id = (labels.length === 1 ? labels[0][1] : text).trim().replace(/[ \u00a0\u202f-]/g, '')
    return /^\d{9,11}$/.test(id) ? `https://zoom.us/j/${id}` : null
  }

  const urls = new Set()
  for (const [, link] of text.matchAll(/(?:^|[\s(<"'“])(https:\/\/[^\s<>"'”]+)/gi)) {
    const url = attendeeUrl(link.replace(/[.,;)\]]+$/, ''))
    if (url) urls.add(url)
  }
  return urls.size === 1 ? [...urls][0] : null
}

// Treat persisted values like fresh input, including updates from another tab.
export function readMeetings(raw) {
  let items
  try { items = JSON.parse(raw) } catch { return [] }
  if (!Array.isArray(items)) return []
  const meetings = []
  for (const item of items) {
    if (typeof item?.url !== 'string' || typeof item.name !== 'string' || typeof item.id !== 'string') continue
    const url = attendeeUrl(item.url)
    const name = item.name.trim()
    if (!url || !name || name.length > 100 || !/^[a-z0-9-]{1,64}$/i.test(item.id)) continue
    if (meetings.some(meeting => meeting.id === item.id)) continue
    const slug = typeof item.slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug) ? item.slug : null
    meetings.push({ id: item.id, name, slug, url })
  }
  return meetings
}

// Calendar entries can sync to shared accounts. Never pass the meeting itself.
// A floating DTSTART keeps weekly reminders at the chosen local wall time.
export function zoomCalendar(start, weekly, origin, now = new Date()) {
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(start)) return null
  const date = new Date(start)
  if (!Number.isFinite(date.getTime()) || date - now <= 10 * 60000) return null
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
  if (local.toISOString().slice(0, 16) !== start) return null

  const site = new URL(origin)
  if (!['https:', 'http:'].includes(site.protocol)) return null
  const view = `${site.origin}/?vista=ver`
  const uid = crypto.getRandomValues(new Uint32Array(4)).join('-')
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mi Iglesia//Calendario//ES',
    'BEGIN:VEVENT', `UID:${uid}`,
    `DTSTAMP:${now.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART:${start.replace(/[-:]/g, '')}00`,
    ...(weekly ? ['RRULE:FREQ=WEEKLY'] : []),
    'SUMMARY:Reunión de Zoom', `URL:${view}`, `DESCRIPTION:Abre Mi Iglesia.\\n${view}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT10M', 'DESCRIPTION:Reunión de Zoom', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].map(line => line.replace(/.{74}(?=.)/g, '$&\r\n ')).join('\r\n')
}
