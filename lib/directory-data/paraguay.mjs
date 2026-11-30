const reviewedOn = '2026-11-30'
const central = 'Central, Paraguay'
const publisher = 'La Luz del Mundo · Paraguay'
const archive = 'https://www.facebook.com/LldmParaguayOficial/reels/'

function locality(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function recording(id, videoId, label) {
  return { id, label, url: `https://www.facebook.com/reel/${videoId}/`, provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: reviewedOn }
}

const lambareGreeting = recording('py-lambare-greeting-recording', '2506430273031632', 'Grabación · Saludo de Lambaré')
const lomitaGreeting = recording('py-la-lomita-greeting-recording', '680522781531116', 'Grabación · Saludo de La Lomita')
const lomitaAnniversary = recording('py-la-lomita-anniversary-recording', '534922781354676', 'Grabación · Aniversario en La Lomita')
const luqueGreeting = recording('py-luque-greeting-recording', '937895410484059', 'Grabación · Saludo de Luque')
const nationalGreeting = recording('lldm-paraguay-greeting-recording', '819720960085371', 'Grabación · 7 may. 2024')

export const paraguayCongregations = [
  {
    slug: 'py-central-lambare', name: 'Lambaré', locality: 'Lambaré', region: central,
    address: 'J9HW+F88, Lambaré, Paraguay',
    point: {
      latitude: -25.3713439, longitude: -57.6041098, precision: 'street', position_attribution: 'osm',
      source: { name: 'OpenStreetMap · Avenida Defensores del Chaco', url: 'https://www.openstreetmap.org/way/300731508' },
    },
    sources: [
      { name: 'La Luz del Mundo Paraguay · Saludo de Lambaré', url: lambareGreeting.url },
      { name: 'Ficha local · Avenida Defensores del Chaco', url: 'https://es.cybo.com/PY-biz/iglesia-la-luz-del-mundo' },
      { name: 'Google Maps · Ficha pública de Lambaré', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Lambar%C3%A9+Paraguay' },
    ],
    destinations: [lambareGreeting],
  },
  {
    slug: 'py-central-luque', name: 'Luque', locality: 'Luque', region: central,
    point: locality(3437809, -25.26703, -57.49107),
    sources: [
      { name: 'La Luz del Mundo Paraguay · Saludo de Luque', url: luqueGreeting.url },
      { name: 'LLDM News · Primera piedra del templo en Luque', url: 'https://lldmnews.com/2291-2/' },
    ],
    destinations: [luqueGreeting],
  },
  {
    slug: 'py-nemby-la-lomita', name: 'Ñemby · La Lomita', locality: 'Ñemby', region: central,
    address: 'HFWQ+JC, Ñemby, Paraguay',
    point: {
      latitude: -25.40347704, longitude: -57.51144386, precision: 'street', position_attribution: 'osm',
      source: { name: 'OpenStreetMap · Calle de La Lomita', url: 'https://www.openstreetmap.org/way/374340185' },
    },
    sources: [
      { name: 'LLDM News · Escuela dominical en La Lomita', url: 'https://lldmnews.com/2196-2/' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Lomita+Paraguay' },
      { name: 'Congregación de La Lomita · Página pública', url: 'https://www.facebook.com/61589222456146/live/' },
      { name: 'La Luz del Mundo Paraguay · Saludo de La Lomita', url: lomitaGreeting.url },
      { name: 'La Luz del Mundo Paraguay · Aniversario en La Lomita', url: lomitaAnniversary.url },
    ],
    destinations: [lomitaGreeting, lomitaAnniversary],
  },
].map(({ point: { source, ...position }, sources, destinations, ...church }) => ({
  ...church, ...position, country_code: 'PY', time_zone: 'America/Asuncion', reviewed_on: reviewedOn,
  sources: [source, ...sources], schedules: [], destinations,
}))

export const paraguayBroadcasts = [
  { publisher, ...nationalGreeting },
  { publisher, ...recording('lldm-paraguay-villarrica-greeting-recording', '737496487612428', 'Grabación · Saludo de Villarrica') },
  {
    id: 'lldm-paraguay-reels', publisher, label: 'Archivo de videos',
    url: archive, provider: 'facebook', kind: 'channel', state: 'unknown', reviewed_on: reviewedOn,
  },
]
