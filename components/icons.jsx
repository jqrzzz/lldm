const icons = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 14h2m3 0h2m-7 3h2"/></>,
  refresh: <path d="M20 8A9 9 0 1 0 21 14M20 3v5h-5"/>,
  pause: <path fill="currentColor" stroke="none" d="M6 4h4v16H6zm8 0h4v16h-4z"/>,
  info: <><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/></>,
  external: <path d="M14 4h6v6M20 4 9.5 14.5M10 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-4"/>,
  share: <path d="M12 15V3m-4 4 4-4 4 4M6 10H4v11h16V10h-2"/>,
  addCalendar: <><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5"/></>,
  bell: <><path d="M18 9a6 6 0 0 0-12 0c0 5-2 5-2 8h16c0-3-2-3-2-8ZM10 20a2.5 2.5 0 0 0 4 0"/></>,
  close: <path d="m6 6 12 12M6 18 18 6"/>,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6"/>,
  locate: <><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></>,
  map: <path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16"/>,
  broadcast: <><path d="M8 7a7 7 0 0 0 0 10M5 4a11 11 0 0 0 0 16M16 7a7 7 0 0 1 0 10M19 4a11 11 0 0 1 0 16"/><circle cx="12" cy="12" r="2" fill="currentColor"/></>,
  facebook: <path fill="currentColor" stroke="none" d="M21 12a9 9 0 1 0-10.6 8.86v-6.27h-2.3v-2.6h2.3V10c0-2.26 1.35-3.54 3.43-3.54 1 0 2.04.18 2.04.18v2.23h-1.15c-1.12 0-1.47.7-1.47 1.4V12h2.5l-.4 2.59h-2.1v6.32A9 9 0 0 0 21 12Z"/>,
  youtube: <path fillRule="evenodd" fill="currentColor" stroke="none" d="M2.4 7q.4-2 2.6-2.3Q12 4 19 4.7q2.2.3 2.6 2.3a30 30 0 0 1 0 10q-.4 2-2.6 2.3-7 .7-14 0Q2.8 19 2.4 17a30 30 0 0 1 0-10Zm7.7 1.5v7l6-3.5Z"/>,
  church: <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-5a3 3 0 0 1 6 0v5M12 8v2" />,
  home: <path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z" />,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18"/></>,
  play: <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>,
  star: <path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 16.6l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z"/>,
  back: <path d="m14 5-7 7 7 7M7 12h14"/>,
  next: <path d="m9 5 6 7-6 7"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  pin: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  list: <path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
  video: <><rect x="3" y="6" width="12" height="12" rx="3"/><path d="m15 10 6-3v10l-6-3"/></>,
}

export function Icon({ name }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}
