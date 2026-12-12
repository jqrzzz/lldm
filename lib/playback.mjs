// Build embed URLs exclusively from vetted provider routes, never from copied
// invitations, arbitrary websites or a URL supplied in a query parameter.
export function embeddedVideo(link) {
  if (link?.kind !== 'watch') return null
  if (link.provider === 'youtube') {
    const id = /^https:\/\/www\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})$/.exec(link.url)?.[1]
    return id ? 'https://www.youtube-nocookie.com/embed/' + id + '?playsinline=1&autoplay=1&rel=0' : null
  }
  if (link.provider === 'facebook' && /^https:\/\/www\.facebook\.com\/[\w.\-]+\/videos\/(?:[\w-]+\/)?\d+\/?$/.test(link.url)) {
    return 'https://www.facebook.com/plugins/video.php?' + new URLSearchParams({
      href: link.url, show_text: 'false', autoplay: 'true', allowfullscreen: 'true',
    })
  }
  return null
}

// YouTube resolves the /live route itself. It is a shortcut, never evidence
// of a live broadcast. When inactive the provider may return its channel page.
export function channelShortcut(link) {
  if (link?.kind === 'channel' && link.provider === 'youtube' &&
      /^https:\/\/www\.youtube\.com\/(?:@[\w.-]+|channel\/UC[\w-]{22})\/?$/.test(link.url)) {
    return link.url.replace(/\/$/, '') + '/live'
  }
  return link?.url
}
