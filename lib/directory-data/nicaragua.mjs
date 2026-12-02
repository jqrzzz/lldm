const reviewedOn = '2026-11-30'
const jurisdictionVideos = 'https://www.facebook.com/laluzdelmundonicaragua/videos/'
const managuaPublisher = 'https://www.facebook.com/people/La-Luz-del-Mundo-en-Managua-Nicaragua/100064394270671/'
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

const streetReviews = {
  esteli: { point: ['way/335986617', 13.09410917, -86.35056229], address: '3JVX+JPV, Estelí, Nicaragua' },
  juigalpa: { point: ['way/252840660', 12.09266855, -85.36660628], address: '3JVM+39, Juigalpa, Nicaragua' },
  'la-dalia': { point: ['way/400886336', 13.13855582, -85.73703311], address: '47Q7+95G, La Dalia, Nicaragua' },
  leon: { point: ['way/161303101', 12.43253285, -86.85773887], address: 'C4JR+XWR, León, Nicaragua' },
  managua: { point: ['node/6185115304', 12.1505182, -86.2196103], address: '5Q2J+553, Managua, Nicaragua' },
  masaya: { point: ['way/77888922', 11.97740836, -86.08588389], address: 'XWG7+WM4, Masaya, Nicaragua' },
  matagalpa: { point: ['way/109653422', 12.93245401, -85.91568203], address: 'W3MM+2PJ, Matagalpa, Nicaragua' },
  nandaime: { point: ['way/537772302', 11.75650434, -86.05043415], address: 'QW4X+JR5, Nandaime, Nicaragua' },
  nandasmo: { point: ['way/202360443', 11.91277111, -86.12604447], address: 'WV7F+4J2, Nandasmo, Nicaragua' },
  posintepe: { point: ['way/284848725', 11.90579828, -85.94461557], address: 'W344+74F, Granada, Nicaragua' },
  'puerto-cabezas': { point: ['way/869946800', 14.04819887, -83.41591912], address: '2HXM+7JW, Bilwi, Nicaragua' },
}

function recording(id, url, label, reviewed_on = reviewedOn) {
  return { id, url, label, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on }
}

const elFortin = jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-el-fort%C3%ADn-en-la-jurisdicci%C3%B3n-de-', '3011357105725796')
const districtVisit = {
  name: 'La Luz del Mundo Nicaragua · Visita a las congregaciones',
  url: 'https://www.facebook.com/laluzdelmundonicaragua/posts/442214195120433/',
}

const congregations = [
  ['esteli', 'Estelí', 'Estelí', [3619194, 13.09291, -86.35589], [
    congregationPage('https://www.facebook.com/lldmestelnic/'),
    worshipMap('Iglesia La Luz del Mundo columna y apoyo Estelí Nicaragua'),
  ]],
  ['juigalpa', 'Juigalpa', 'Chontales', [3618908, 12.10591, -85.36549], [
    jurisdictionReport('la-iglesia-de-juigalpa-en-la-jurisdicci%C3%B3n-de-nicaragua-saluda-al-ap%C3%B3stol-de-jesu', '2716418905374077'),
    worshipMap('Iglesia La Luz del Mundo Juigalpa Nicaragua'),
  ], 'Grabación · Saludo en Juigalpa'],
  ['las-carolinas', 'Las Carolinas', 'Carazo', ['relation/18910424', 11.9012308, -86.2245762], [
    news(5088),
    worshipMap('La Luz del Mundo Las Carolinas Carazo Nicaragua', 'ChIJOSwjVyQDdI8R_EVXXGtZ-jw'),
  ]],
  ['la-dalia', 'La Dalia', 'Matagalpa', [11911831, 13.13652, -85.73738], [
    districtVisit,
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps?cid=10479392759382361876' },
  ], null, '2026-12-03'],
  ['la-empresa', 'El Tuma–La Dalia · La Empresa', 'Matagalpa', ['node/13807285343', 13.1161725, -85.7497877], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-la-empresa-en-la-jurisdicci%C3%B3n-de', '4268717466772395'),
    { name: 'La Luz del Mundo Nicaragua · Congregación en La Empresa', url: 'https://www.facebook.com/laluzdelmundonicaragua/posts/255266727148515/' },
    districtVisit,
    congregationPage('https://www.facebook.com/100093402287445/about/'),
  ], 'Grabación · Saludo en La Empresa', '2026-12-03'],
  ['leon', 'León', 'León', [3618030, 12.43527, -86.87862], [
    congregationPage('https://www.facebook.com/laluzdelmundoleonnicaragua/'),
    worshipMap('Iglesia La Luz Del Mundo LLDM León Nicaragua', 'ChIJe4R0fwAfcY8R8XiELqaFrCQ'),
    { name: 'OpenStreetMap · Barrio Rubén Darío', url: 'https://www.openstreetmap.org/node/12358214166' },
  ]],
  ['managua', 'Managua', 'Managua', [3617763, 12.13282, -86.2504], [
    congregationPage(managuaPublisher),
    { name: 'Congregación de Managua · Información pública', url: 'https://www.facebook.com/100064394270671/about_contact_and_basic_info/' },
    worshipMap('Iglesia La Luz del Mundo Managua Nicaragua', 'ChIJM70ilc39c48R3kErv_fazIs'),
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
  ], 'Grabación · Remodelación del templo'],
  ['posintepe', 'Posintepe', 'Granada', [8016306, 11.90811, -85.94809], [
    news(4469),
    worshipMap('Iglesia La Luz del Mundo LLDM Posintepe Nicaragua'),
  ]],
  ['posoltega', 'Posoltega', 'Chinandega', [3617191, 12.54422, -86.97982], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-posoltega-en-la-jurisdicci%C3%B3n-de-', '835165226314716'),
  ], 'Grabación · Saludo en Posoltega'],
  ['puerto-cabezas', 'Puerto Cabezas', 'Costa Caribe Norte', [3617154, 14.03507, -83.38882], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-puerto-cabezas-en-la-jurisdicci%C3%B3', '847616911104270'),
    worshipMap('Iglesia La Luz del Mundo Puerto Cabezas Bilwi Nicaragua LLDM'),
  ]],
  ['rivas', 'Rivas', 'Rivas', ['node/175896610', 11.4389392, -85.8287394], [
    { name: 'La Luz del Mundo Nicaragua · Publicación de la congregación en Rivas', url: 'https://www.facebook.com/share/198L8NRzz6/' },
    worshipMap('La Luz Del Mundo iglesia Rivas Nicaragua'),
  ], null, '2026-12-03'],
  ['sebaco', 'Sébaco', 'Matagalpa', [3616311, 12.85321, -86.09630], [
    districtVisit,
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps?cid=11264236452662650276' },
  ], null, '2026-12-03'],
  ['siuna', 'Siuna', 'Costa Caribe Norte', [3616253, 13.73321, -84.77725], [
    districtVisit,
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps?cid=12354358609413330542' },
  ], null, '2026-12-03'],
  ['ometepe-san-marcos', 'Ometepe · San Marcos', 'Rivas', [3616684, 11.58185, -85.64825], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-san-marcos-isla-de-ometepe-en-la', '1503240248108853'),
  ], 'Grabación · Saludo en San Marcos'],
  ['ometepe-tichana', 'Ometepe · Tichaná', 'Rivas', [3616067, 11.40496, -85.48934], [
    jurisdictionReport('alegr%C3%ADa-y-grande-felicidad-hay-en-la-iglesia-de-tichana-isla-de-ometepe-en-la-ju', '948856641387416'),
  ], 'Grabación · Saludo en Tichaná'],
]

export const nicaraguaCongregations = congregations.map(([id, name, region, point, evidence, recordingLabel, reviewed_on = reviewedOn]) => {
  const street = streetReviews[id]
  const [mapId, latitude, longitude] = street?.point ?? point
  const locality = typeof mapId === 'number'
    ? { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${mapId}/` }
    : { name: street ? 'OpenStreetMap · Referencia de la calle' : 'OpenStreetMap · Localidad', url: `https://www.openstreetmap.org/${mapId}` }
  const destinations = recordingLabel ? [recording(`ni-${id}-recording`, evidence[0].url, recordingLabel, reviewed_on)] : []
  if (id === 'managua') {
    destinations.push({ id: 'ni-managua-facebook', provider: 'facebook', kind: 'channel', url: managuaPublisher, state: 'unknown' })
  }

  return {
    slug: `ni-${id}`,
    name,
    locality: name.split(' · ').at(-1),
    region: `${region}, Nicaragua`,
    country_code: 'NI',
    time_zone: 'America/Managua',
    reviewed_on,
    latitude,
    longitude,
    precision: street ? 'street' : 'locality',
    ...(street ? { address: street.address } : {}),
    position_attribution: typeof mapId === 'number' ? 'geonames' : 'osm',
    sources: [...evidence, locality],
    schedules: [],
    destinations,
  }
})

export const nicaraguaBroadcasts = [
  {
    ...recording('lldm-nicaragua-el-fortin-recording', elFortin.url, 'Grabación · Saludo en El Fortín'),
    publisher: 'Nicaragua · El Fortín',
  },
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
