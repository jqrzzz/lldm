import assert from 'node:assert/strict'
import { test } from 'node:test'
import { serviceCalendar, upcomingServices } from '../lib/service-times.mjs'

const saturday = Date.parse('2026-12-12T00:00:00Z')
const sunday = Date.parse('2026-12-13T10:00:00Z')
const week = 7 * 86400000
const minute = 60000

function church(zone, ...times) {
  return {
    slug: 'san-antonio', time_zone: zone,
    schedules: times.map((time, id) => ({ id, weekday: 7, time, name: 'Servicio' })),
  }
}

test('Sunday services are sorted by actual instant across the date line and fractional offsets', () => {
  const chicago = church('America/Chicago', '17:00', '10:00')
  const melbourne = church('Australia/Melbourne', '10:00')
  const nepal = church('Asia/Kathmandu', '10:00')
  const kiribati = church('Pacific/Kiritimati', '00:10')
  const services = upcomingServices([chicago, melbourne, nepal, kiribati], saturday)
  assert.deepEqual(services.map(item => new Date(item.startsAt).toISOString()), [
    '2026-12-12T10:10:00.000Z', '2026-12-12T23:00:00.000Z', '2026-12-13T04:15:00.000Z',
    '2026-12-13T16:00:00.000Z', '2026-12-13T23:00:00.000Z',
  ])
  assert.equal(services[3].church, chicago)
  assert.equal(services[3].rule, chicago.schedules[1])
  assert.equal(services[4].isNear, false)
})

test('the inclusive time window spans 15 minutes before to 75 minutes after, including midnight', () => {
  const at = now => upcomingServices([church('UTC', '10:00')], now)[0]
  assert.equal(at(sunday - 15 * minute - 1).isNear, false)
  assert.equal(at(sunday - 15 * minute).isNear, true)
  assert.equal(at(sunday + 75 * minute).isNear, true)
  assert.equal(at(sunday + 75 * minute + 1).startsAt, sunday + week)
  assert.equal(at(sunday + 75 * minute + 1).isNear, false)

  const tokyo = church('Asia/Tokyo', '00:05', '23:50')
  const [early] = upcomingServices([tokyo], Date.parse('2026-12-12T14:55:00Z'))
  const [late] = upcomingServices([tokyo], Date.parse('2026-12-13T15:10:00Z'))
  assert.equal(early.startsAt, Date.parse('2026-12-12T15:05:00Z'))
  assert.equal(late.startsAt, Date.parse('2026-12-13T14:50:00Z'))
  assert.ok(early.isNear && late.isNear)
})

test('spring-forward changes the offset and skips a nonexistent service instead of shifting it', () => {
  const ny = church('America/New_York', '02:30', '10:00')
  const times = now => upcomingServices([ny], Date.parse(now)).map(item => new Date(item.startsAt).toISOString())
  assert.deepEqual(times('2026-03-01T10:00:00Z'), ['2026-03-01T15:00:00.000Z', '2026-03-15T06:30:00.000Z'])
  assert.deepEqual(times('2026-03-07T10:00:00Z'), ['2026-03-08T14:00:00.000Z', '2026-03-15T06:30:00.000Z'])
})

test('a repeated hour on fall-back Sunday produces just the first occurrence', () => {
  const ny = church('America/New_York', '01:30')
  const services = upcomingServices([ny], Date.parse('2026-11-01T06:30:00Z'))
  assert.equal(services.length, 1)
  assert.equal(services[0].startsAt, Date.parse('2026-11-01T05:30:00Z'))
  assert.equal(services[0].isNear, true)
  assert.equal(upcomingServices([ny], Date.parse('2026-11-01T07:00:00Z'))[0].startsAt, Date.parse('2026-11-08T06:30:00Z'))
})

test('invalid records and non-Sunday rules are skipped without using the device zone', () => {
  const invalid = church('UTC', '24:00', '9:00', '09:60', '00:00:00', '', null, ['10:00'])
  invalid.schedules.push(null, {}, { weekday: 1, time: '10:00' })
  assert.deepEqual(upcomingServices([
    null, {}, invalid, church(undefined, '10:00'), church('Unknown/Zone', '10:00'),
    { time_zone: 'UTC', schedules: {} },
  ], saturday), [])
  assert.deepEqual(upcomingServices([church('UTC', '10:00')], null), [])
  assert.deepEqual(upcomingServices([], NaN), [])
})

test('a single service exports an absolute UTC alarm with only the public church link', () => {
  const place = { ...church('America/Chicago', '10:00'), address: 'private address', destinations: [{ url: 'https://zoom.us/j/123456789' }] }
  const [service] = upcomingServices([place], saturday)
  const calendar = serviceCalendar(service, 'https://user:password@lldm.vercel.app/?demo=1&pwd=secret#test', saturday)
  assert.ok(calendar.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n'))
  assert.ok(calendar.endsWith('END:VEVENT\r\nEND:VCALENDAR\r\n'))
  assert.ok(calendar.split('\r\n').every(line => Buffer.byteLength(line) <= 75))
  assert.match(calendar, /DTSTAMP:20261212T000000Z\r\nDTSTART:20261213T160000Z\r\n/)
  assert.match(calendar, /URL:https:\/\/lldm\.vercel\.app\/\?iglesia=san-antonio\r\n/)
  assert.match(calendar, /BEGIN:VALARM\r\nACTION:DISPLAY\r\nTRIGGER:-PT10M\r\n/)
  assert.doesNotMatch(calendar, /private|address|zoom\.us|123456789|pwd=|secret|password|#test|demo=|RRULE|en vivo/i)
  assert.equal(serviceCalendar(service, 'https://lldm.vercel.app', service.startsAt), null)
  assert.equal(serviceCalendar(service, 'javascript:alert(1)', saturday), null)
  assert.equal(serviceCalendar({ ...service, church: { slug: 'x\r\nSUMMARY:unsafe' } }, 'https://lldm.vercel.app', saturday), null)
})
