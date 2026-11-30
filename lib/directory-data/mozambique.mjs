const reviewedOn = '2026-11-30'

export const mozambiqueCongregations = [
  {
    slug: 'mz-maputo', name: 'Maputo', locality: 'Maputo', region: 'Maputo, Mozambique',
    latitude: -25.96553, longitude: 32.58322, precision: 'locality', position_attribution: 'geonames',
    country_code: 'MZ', time_zone: 'Africa/Maputo', reviewed_on: reviewedOn, schedules: [],
    sources: [
      { name: 'GeoNames · Maputo', url: 'https://www.geonames.org/1040652/' },
      { name: 'La Luz del Mundo · Jurisdicción de África', url: 'https://www.facebook.com/100094155125118/posts/644848968663602/' },
      { name: 'LLDM News · Reportaje de Mozambique', url: 'https://lldmnews.com/nacen-nuevos-hijos-de-dios-en-africa-la-luz-del-mundo-llega-a-mozambique-y-almas-se-bautizan/' },
    ],
    destinations: [],
  },
]

export const mozambiqueBroadcasts = [
  {
    id: 'lldm-mozambique-baptism-recording',
    publisher: 'Lectura Semanal Biblia', label: 'Grabación · Bautismos en Mozambique',
    url: 'https://www.facebook.com/61554408388503/videos/899844652818844/',
    kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
  },
]
