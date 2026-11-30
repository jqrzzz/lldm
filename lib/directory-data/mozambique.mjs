const reviewedOn = '2026-11-30'

const dondoSundaySchool = {
  id: 'mz-dondo-sunday-school-recording', label: 'Grabación · Escuela dominical',
  url: 'https://www.facebook.com/reel/2265891887304596/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

const dondoChoirRehearsal = {
  id: 'mz-dondo-choir-rehearsal-recording', label: 'Grabación · Ensayo coral en Dondo',
  url: 'https://www.facebook.com/reel/2135281583621205/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

const dondoFellowship = {
  id: 'mz-dondo-fellowship-recording', label: 'Grabación · Convivio en Dondo',
  url: 'https://www.facebook.com/100080351985310/videos/1070508448576598/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

const dondoNinthAnniversary = {
  id: 'mz-dondo-ninth-anniversary-recording', label: 'Grabación · 9.º aniversario apostólico',
  url: 'https://www.facebook.com/100080351985310/videos/301303362268246/',
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
}

export const mozambiqueCongregations = [
  {
    slug: 'mz-maputo', name: 'Maputo', locality: 'Maputo', region: 'Maputo, Mozambique',
    address: '3H4W+C3V, Maputo, Moçambique',
    latitude: -25.94384792, longitude: 32.59518543, precision: 'street', position_attribution: 'osm',
    country_code: 'MZ', time_zone: 'Africa/Maputo', reviewed_on: reviewedOn, schedules: [],
    sources: [
      { name: 'OpenStreetMap · Rua José Carlos Lobo', url: 'https://www.openstreetmap.org/way/255783928' },
      { name: 'Google Maps · Ficha pública de la congregación', url: 'https://www.google.com/maps/search/?api=1&query=Igreja+Coluna+e+Baluarte+da+Verdade+Luz+do+Mundo+3H4W%2BC3V+Maputo+Mo%C3%A7ambique' },
      { name: 'La Luz del Mundo · Jurisdicción de África', url: 'https://www.facebook.com/100094155125118/posts/644848968663602/' },
      { name: 'LLDM News · Reportaje de Mozambique', url: 'https://lldmnews.com/nacen-nuevos-hijos-de-dios-en-africa-la-luz-del-mundo-llega-a-mozambique-y-almas-se-bautizan/' },
    ],
    destinations: [],
  },
  {
    slug: 'mz-dondo', name: 'Dondo', locality: 'Dondo', region: 'Sofala, Mozambique',
    latitude: -19.60944, longitude: 34.74306, precision: 'locality', position_attribution: 'geonames',
    country_code: 'MZ', time_zone: 'Africa/Maputo', reviewed_on: reviewedOn, schedules: [],
    sources: [
      { name: 'GeoNames · Dondo', url: 'https://www.geonames.org/1024696/' },
      { name: 'La Luz del Mundo · Congregación de Dondo', url: 'https://www.facebook.com/profile.php?id=100080351985310&sk=videos' },
      { name: dondoSundaySchool.label, url: dondoSundaySchool.url },
      { name: 'La Luz del Mundo · Jurisdicción de África', url: dondoChoirRehearsal.url },
      { name: dondoFellowship.label, url: dondoFellowship.url },
      { name: dondoNinthAnniversary.label, url: dondoNinthAnniversary.url },
    ],
    destinations: [dondoSundaySchool, dondoChoirRehearsal, dondoFellowship, dondoNinthAnniversary],
  },
]

export const mozambiqueBroadcasts = [
  {
    id: 'lldm-mozambique-baptism-recording',
    publisher: 'Lectura Semanal Biblia', label: 'Grabación · Bautismos en Mozambique',
    url: 'https://www.facebook.com/61554408388503/videos/899844652818844/',
    kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
  },
  {
    id: 'lldm-mozambique-beira-outreach-recording',
    publisher: 'La Luz del Mundo · Beira, Mozambique', label: 'Grabación · Inicio de la obra en Beira',
    url: 'https://www.facebook.com/reel/1979881455989992/',
    kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
  },
  {
    id: 'lldm-mozambique-sofala-outreach-recording',
    publisher: 'La Luz del Mundo · Jurisdicción de África',
    label: 'Grabación · Jornada de evangelización en Sofala',
    url: 'https://www.facebook.com/100094155125118/videos/1654636065202901/',
    kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
  },
]
