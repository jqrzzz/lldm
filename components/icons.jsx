const icons = {
  church: <path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-5a3 3 0 0 1 6 0v5M12 8v2" />,
  home: <path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z" />,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18"/></>,
  play: <path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>,
  star: <path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 16.6l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z"/>,
  back: <path d="m14 5-7 7 7 7M7 12h14"/>,
  next: <path d="m9 5 6 7-6 7"/>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
  video: <><rect x="3" y="6" width="12" height="12" rx="3"/><path d="m15 10 6-3v10l-6-3"/></>,
}

export function Icon({ name }) {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}
