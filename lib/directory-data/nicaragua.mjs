const reviewedOn = '2026-11-30'
const jurisdictionVideos = 'https://www.facebook.com/laluzdelmundonicaragua/videos/'
const jurisdictionReport = (title, id) => ({
  name: 'La Luz del Mundo Nicaragua · Publicación de la congregación',
  url: `${jurisdictionVideos}${title}/${id}/`,
})
const worshipMap = (query, placeId) => ({
  name: 'Google Maps · Ficha pública de culto',
  url: `https://www.google.com/maps/search/?api=1&${new URLSearchParams({
    query,
    ...(placeId ? { query_place_id: placeId } : {}),
  })}`,
})
const congregationPage = url => ({ name: 'Página de la congregación', url })
const news = id => ({ name: 'LLDM News · Reportaje de la congregación', url: `https://lldmnews.com/${id}-2/` })

const congregations = [
  ['esteli', 'Estelí', 'Estelí', [3619194, 13.09291, -86.35589], [
    congregationPage('https://www.facebook.com/lldmestelnic/'),
    worshipMap('Iglesia La Luz del Mundo columna y apoyo Estelí Nicaragua'),
  ]],
  ['juigalpa', 'Juigalpa', 'Chontales', [3618908, 12.10591, -85.36549], [
    jurisdictionReport('la-iglesia-de-juigalpa-en-la-jurisdicci%C3%B3n-de-nicaragua-saluda-al-ap%C3%B3stol-de-jesu', '2716418905374077'),
    worshipMap('Iglesia La Luz del Mundo Juigalpa Nicaragua'),
  ]],
  ['las-carolinas', 'Las Carolinas', 'Carazo', ['relation/18910424', 11.9012308, -86.2245762], [
    news(5088),
    worshipMap('La Luz del Mundo Las Carolinas Carazo Nicaragua', 'ChIJOSwjVyQDdI8R_EVXXGtZ-jw'),
  ]],
  ['leon', 'León', 'León', [3618030, 12.43527, -86.87862], [
    congregationPage('https://www.facebook.com/laluzdelmundoleonnicaragua/'),
    worshipMap('Iglesia La Luz Del Mundo LLDM León Nicaragua', 'ChIJe4R0fwAfcY8R8XiELqaFrCQ'),
  ]],
  ['masaya', 'Masaya', 'Masaya', [3617723, 11.97316, -86.09587], [
    news(2770),
    worshipMap('Iglesia La Luz del Mundo Masaya Nicaragua'),
  ]],
  ['matagalpa', 'Matagalpa', 'Matagalpa', [3617708, 12.92795, -85.91906], [
    congregationPage('https://www.facebook.com/p/La-Luz-del-Mundo-Matagalpa-61551811660397/'),
    worshipMap('Iglesia La Luz del Mundo Matagalpa Nicaragua'),
  ]],
  ['nandaime', 'Nandaime', 'Granada', [3617513, 11.75696, -86.05286], [
    worshipMap('Iglesia La Luz del Mundo Nandaime lldm', 'ChIJlfVedgAXdI8R4NdTuXDaxbM'),
  ]],
  ['nandasmo', 'Nandasmo', 'Masaya', [3617510, 11.92411, -86.12072], [
    jurisdictionReport('trabajos-de-remodelaci%C3%B3n-del-templo-de-la-iglesia-del-se%C3%B1or-en-nandasmo-masaya-n', '3113067282221511'),
    news(2234),
    worshipMap('Iglesia La Luz del Mundo Nandasmo Nicaragua', 'ChIJiQXaw6gFdI8RwEp1W2P7Nk0'),
  ]],
  ['posintepe', 'Posintepe', 'Granada', [8016306, 11.90811, -85.94809], [
    news(4469),
    worshipMap('Iglesia La Luz del Mundo LLDM Posintepe Nicaragua'),
  ]],
  ['posoltega', 'Posoltega', 'Chinandega', [3617191, 12.54422, -86.97982], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-posoltega-en-la-jurisdicci%C3%B3n-de-', '835165226314716'),
  ]],
  ['puerto-cabezas', 'Puerto Cabezas', 'Costa Caribe Norte', [3617154, 14.03507, -83.38882], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-puerto-cabezas-en-la-jurisdicci%C3%B3', '847616911104270'),
  ]],
  ['ometepe-san-marcos', 'Ometepe · San Marcos', 'Rivas', [3616684, 11.58185, -85.64825], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-san-marcos-isla-de-ometepe-en-la', '1503240248108853'),
  ]],
  ['ometepe-tichana', 'Ometepe · Tichaná', 'Rivas', [3616067, 11.40496, -85.48934], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-tichana-isla-de-ometepe-en-la-ju', '948856641387416'),
  ]],
]

export const nicaraguaCongregations = congregations.map(([id, name, region, [mapId, latitude, longitude], evidence]) => {
  const locality = typeof mapId === 'number'
    ? { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${mapId}/` }
    : { name: 'OpenStreetMap · Localidad', url: `https://www.openstreetmap.org/${mapId}` }

  return {
    slug: `ni-${id}`,
    name,
    locality: name.split(' · ').at(-1),
    region: `${region}, Nicaragua`,
    country_code: 'NI',
    time_zone: 'America/Managua',
    reviewed_on: reviewedOn,
    latitude,
    longitude,
    precision: 'locality',
    position_attribution: typeof mapId === 'number' ? 'geonames' : 'osm',
    sources: [...evidence, locality],
    schedules: [],
    destinations: [],
  }
})

export const nicaraguaBroadcasts = [
  {
    id: 'lldm-nicaragua-choir-replay',
    publisher: 'Coro de Nicaragua · Santa Cena en Guadalajara',
    label: 'Grabación · Santa Cena 2026',
    provider: 'facebook',
    kind: 'watch',
    url: jurisdictionReport('el-coro-de-la-jurisdicci%C3%B3n-de-nicaragua-presente-en-la-santa-cena-2026hermosa-pr', '1050251064387547').url,
    state: 'ended',
    reviewed_on: reviewedOn,
  },
  {
    id: 'lldm-nicaragua-videos',
    publisher: 'La Luz del Mundo · Nicaragua',
    provider: 'facebook',
    kind: 'channel',
    url: jurisdictionVideos,
    state: 'unknown',
    reviewed_on: reviewedOn,
  },
]
