import { test } from 'node:test'
import assert from 'node:assert/strict'
import { embeddedVideo, channelShortcut } from '../lib/playback.mjs'
import { viewerHref, viewerRoute } from '../lib/viewer.mjs'

test('only supported public videos can open inside the viewer', () => {
  const video = { kind: 'watch', provider: 'youtube', url: 'https://www.youtube.com/watch?v=ABCdefG_h-1' }
  assert.equal(new URL(embeddedVideo(video)).origin, 'https://www.youtube-nocookie.com')
  assert.equal(embeddedVideo({ ...video, url: video.url + '&secret=123' }), null)
  assert.equal(embeddedVideo({ ...video, kind: 'join' }), null)
  assert.equal(embeddedVideo({ kind: 'join', provider: 'zoom', url: 'https://zoom.us/j/123456789' }), null)
  const fb = { kind: 'watch', provider: 'facebook', url: 'https://www.facebook.com/church/videos/123/' }
  assert.equal(new URL(embeddedVideo(fb)).searchParams.get('href'), fb.url)
  assert.equal(embeddedVideo({ ...fb, url: 'https://www.facebook.com.evil.example/a/videos/123/' }), null)
})

test('a public channel shortcut has no effect on live state or meeting URLs', () => {
  const channel = { provider: 'youtube', kind: 'channel', url: 'https://www.youtube.com/@IglesiaLaLuzdelMundo', state: 'unknown' }
  assert.equal(channelShortcut(channel), channel.url + '/live')
  assert.equal(channel.state, 'unknown')
  assert.equal(channelShortcut({ ...channel, kind: 'join' }), channel.url)
  assert.equal(channelShortcut({ ...channel, url: 'https://www.youtube.com/@a?key=1' }), 'https://www.youtube.com/@a?key=1')
})

test('a shared schedule link opens the Sunday guide', () => {
  const href = viewerHref('https://mi-iglesia.example/?iglesia=national-city', { view: 'schedule' })
  assert.equal(href, '/?vista=horarios')
  assert.equal(viewerRoute(new URLSearchParams(href.slice(2))).view, 'schedule')
})
