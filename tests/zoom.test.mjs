import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readMeetings, zoomCalendar, zoomInvite } from '../lib/zoom.mjs'

test('Zoom accepts plain IDs, meeting links and personal rooms', () => {
  assert.equal(zoomInvite('123 456 789'), 'https://zoom.us/j/123456789')
  assert.equal(zoomInvite(' 123-456-7890 '), 'https://zoom.us/j/1234567890')
  assert.equal(zoomInvite('123\u00a04567\u202f8901'), 'https://zoom.us/j/12345678901')
  assert.equal(zoomInvite('ID de reunión: 123 4567 8901\nCódigo de acceso: 123456'), 'https://zoom.us/j/12345678901')
  assert.equal(zoomInvite('https://us02web.zoom.us/j/12345678901?pwd=ABC123xyz.1'), 'https://us02web.zoom.us/j/12345678901?pwd=ABC123xyz.1')
  assert.equal(zoomInvite('https://iglesia-ejemplo.zoom.us/my/oracion'), 'https://iglesia-ejemplo.zoom.us/my/oracion')
})

test('Zoom extracts only the attendee link and its embedded key from a full invitation', () => {
  const invitation = `Unirse a la reunión Zoom
    <https://us04web.zoom.us/j/12345678901?omn=23456&pwd=abc%2Bdef%3D&zak=test#success>
    ID de reunión: 123 4567 8901
    Código de acceso: 123456
    Números de teléfono https://us04web.zoom.us/u/dialin`
  assert.equal(zoomInvite(invitation), 'https://us04web.zoom.us/j/12345678901?pwd=abc%2Bdef%3D')
  assert.equal(zoomInvite('Enlace (https://zoom.us/j/123456789).\nClave: 123456'), 'https://zoom.us/j/123456789')
})

test('Zoom rejects ambiguous, untrusted, malformed and host-only URLs', () => {
  for (const value of [
    null, {}, '1234', '123456789012', '123456789\nClave: 9876', 'zoommtg://zoom.us/j/123456789',
    'http://zoom.us/j/123456789', 'javascript:https://zoom.us/j/123456789',
    'https://evil.example?target=https://zoom.us/j/123456789',
    'https://example.org\nID de reunión: 123456789', 'Meeting ID: 123456789\nMeeting ID: 987654321',
    'https://zoom.us.evil.test/j/123456789', 'https://fakezoom.us/j/123456789',
    'https://zoom.us@evil.test/j/123456789', 'https://admin@zoom.us/j/123456789',
    'https://zoom.us:8443/j/123456789', 'https://zoom.us/j/123456789/../malformed',
    'https://zoom.us/s/123456789', 'https://zoom.us/j/123456789?pwd=one&pwd=two',
    'https://zoom.us/j/123456789?pwd=%0a', 'https://zoom.us/j/123456789 https://zoom.us/j/987654321',
  ]) assert.equal(zoomInvite(value), null, String(value))
})

test('Zoom validates device storage before showing any links', () => {
  const meeting = { id: 'a1', url: 'https://zoom.us/j/123456789?pwd=abc', name: 'Oración', slug: 'national-city' }
  const stored = JSON.stringify([
    { ...meeting, url: meeting.url + '&recipient=person', password: 'not retained' },
    { ...meeting, id: 'a2', url: 'javascript:alert(1)' },
    { ...meeting, id: 'a3', url: 'https://example.org' },
    { ...meeting, id: 'a4', name: '   ' },
    meeting, null, 1,
  ])
  assert.deepEqual(readMeetings(stored), [meeting])
  assert.deepEqual(readMeetings(null), [])
  assert.deepEqual(readMeetings('{error'), [])
  assert.deepEqual(readMeetings('{}'), [])
})

test('calendar reminders are local, private and optionally weekly', () => {
  const now = new Date('2026-12-12T17:46:00.000Z')
  const origin = 'https://user:password@lldm.vercel.app/private?iglesia=national-city&pwd=secret#123456789'
  const weekly = zoomCalendar('2026-12-20T09:30', true, origin, now)
  const once = zoomCalendar('2026-12-20T09:30', false, origin, now)
  assert.ok(weekly.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n'))
  assert.ok(weekly.endsWith('END:VEVENT\r\nEND:VCALENDAR\r\n'))
  assert.ok(weekly.split('\r\n').every(line => Buffer.byteLength(line) <= 75))
  assert.match(weekly, /DTSTAMP:20261212T174600Z\r\nDTSTART:20261220T093000\r\nRRULE:FREQ=WEEKLY\r\n/)
  assert.match(weekly, /SUMMARY:Reunión de Zoom\r\nURL:https:\/\/lldm\.vercel\.app\/\?vista=ver\r\n/)
  assert.match(weekly, /BEGIN:VALARM\r\nACTION:DISPLAY\r\nTRIGGER:-PT10M\r\nDESCRIPTION:Reunión de Zoom\r\nEND:VALARM/)
  assert.doesNotMatch(weekly, /private|national-city|password|secret|#123456789|pwd=|zoom\.us|en vivo/i)
  assert.doesNotMatch(once, /RRULE/)
  assert.notEqual(weekly.match(/UID:.+/)[0], once.match(/UID:.+/)[0])
})

test('calendar reminders reject missing, past, too-soon and malformed times', () => {
  const now = new Date('2026-12-12T09:00')
  for (const start of ['', '2026-12-01T09:00', '2026-12-12T09:10', '2027-02-30T09:00', '2026-12-20T09:30\r\nSUMMARY:test']) {
    assert.equal(zoomCalendar(start, true, 'https://lldm.vercel.app', now), null)
  }
})
