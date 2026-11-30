const reviewedOn = '2026-11-30'
const barberenaChoir = 'https://www.facebook.com/reel/673976547501355/'
const barberenaPage = 'https://www.facebook.com/p/Iglesia-La-Luz-Del-MundoBarberenaGuatemala-100069342881611/'
const xelaPage = 'https://www.facebook.com/p/La-Luz-Del-Mundo-En-Xela-Guatemala-100077655475015/'

const laEsperanza = {
  slug: 'gt-la-esperanza-quetzaltenango',
  name: 'La Esperanza · Quetzaltenango',
  locality: 'La Esperanza',
  region: 'Quetzaltenango, Guatemala',
  country_code: 'GT',
  time_zone: 'America/Guatemala',
  address: '4a Calle 6-48, Zona 1, La Esperanza, Quetzaltenango, Guatemala',
  latitude: 14.8713161,
  longitude: -91.5609422,
  precision: 'street',
  position_attribution: 'osm',
  reviewed_on: reviewedOn,
  sources: [
    { name: 'Dirección de la congregación', url: 'https://www.facebook.com/reel/289209123986989/' },
    { name: 'Página de la congregación', url: 'https://www.facebook.com/100077655475015/about/' },
    { name: 'OpenStreetMap · 4a Calle Zona 1', url: 'https://www.openstreetmap.org/way/173385881' },
    { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Quetzaltenango+Guatemala' },
  ],
  schedules: [],
  destinations: [{
    id: 'gt-la-esperanza-quetzaltenango-facebook',
    provider: 'facebook',
    kind: 'channel',
    url: xelaPage,
    state: 'unknown',
  }],
}

const barberena = {
  slug: 'gt-barberena',
  name: 'Barberena',
  locality: 'Barberena',
  region: 'Santa Rosa, Guatemala',
  country_code: 'GT',
  time_zone: 'America/Guatemala',
  latitude: 14.30739,
  longitude: -90.36156,
  precision: 'locality',
  position_attribution: 'geonames',
  reviewed_on: reviewedOn,
  sources: [
    { name: 'Página de la congregación', url: barberenaPage },
    { name: 'GeoNames · Punto de la localidad', url: 'https://www.geonames.org/3599582/' },
    { name: 'Grabación de la congregación', url: barberenaChoir },
  ],
  schedules: [],
  destinations: [{
    id: 'gt-barberena-choir-recording',
    provider: 'facebook',
    kind: 'watch',
    url: barberenaChoir,
    label: 'Grabación · Coro de Barberena',
    state: 'ended',
    reviewed_on: reviewedOn,
  }, {
    id: 'gt-barberena-facebook',
    provider: 'facebook',
    kind: 'channel',
    url: barberenaPage,
    state: 'unknown',
  }],
}

const sites = [
  ["gt-amatitlan", "Amatitlán", "Amatitlán", "Guatemala", [3599735, 14.4774, -90.63489], [
    ["La Luz del Mundo Guatemala · Publicación de la congregación", "https://www.facebook.com/reel/844605561694049/"],
  ], "Grabación · Aniversario"],
  ["gt-alta-verapaz-coban", "Cobán", "Cobán", "Alta Verapaz", ["way/1102459510", 15.46504509, -90.38432674, "street", "FJ88+27F, Cobán, Guatemala"], [
    ["Google Maps · Ficha de culto y letrero de la iglesia", "https://www.google.com/maps/search/?api=1&query=Iglesia+la+luz+del+mundo+Cob%C3%A1n+Guatemala&query_place_id=ChIJx674EI9HioURgvok57wjjno"],
  ]],
  ["gt-chimaltenango", "Chimaltenango", "Chimaltenango", "Chimaltenango", [3598572, 14.65881, -90.8216], [
    ["Google Maps · Ficha de culto y letrero del callejón", "https://www.google.com/maps/search/?api=1&query=Iglesia+la+Luz+del+Mundo+Chimaltenango+Guatemala&query_place_id=ChIJ61haARVriYUR-rsFpOf3vyM"],
  ]],
  ["gt-guatemala-ciudad-peronia", "Ciudad Peronia", "Ciudad Peronia", "Guatemala", ["way/1315254032", 14.57697811, -90.61139956, "street", "H9GQ+RFC, Villa Nueva, Guatemala"], [
    ["Google Maps · Ficha de culto con sitio denominacional", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ciudad+Peronia+Guatemala&query_place_id=ChIJHW8VU4oLiYURTJOqhdo0vR4"],
  ]],
  ["gt-escuintla-el-carmen", "Escuintla · El Carmen", "El Carmen", "Escuintla", [12131730, 14.32071, -90.76413], [
    ["La Luz del Mundo Guatemala · Publicación de la congregación", "https://www.facebook.com/reel/1301167908693502/"],
  ], "Grabación · Aniversario"],
  ["gt-guatemala-zona-21", "Ciudad de Guatemala · Zona 21", "Zona 21", "Guatemala", ["relation/9721162", 14.5445021, -90.5505174], [
    ["Página de la congregación", "https://www.facebook.com/100095393770867/about/"],
    ["Fuente local · Congregación", "https://www.findglocal.com/GT/Guatemala-City/114582178388640/La-Luz-del-Mundo-en-Zona-21-Guatemala"],
  ]],
  ["gt-jalapa", "Jalapa", "Jalapa", "Jalapa", [3595237, 14.63542, -89.99112], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Jalapa+Guatemala+LLDM"],
    ["Página de la congregación", "https://www.facebook.com/61552168461751/"],
  ]],
  ["gt-jutiapa", "Jutiapa", "Jutiapa", "Jutiapa", ["way/190633959", 14.29596764, -89.89532378, "street", "74W3+9V2, Jutiapa, Guatemala"], [
    ["Grabación de la congregación", "https://www.facebook.com/reel/410066938212316/"],
    ["Página de la congregación", "https://www.facebook.com/lldmjutiapagt/"],
    ["Videos de la congregación", "https://www.facebook.com/lldmjutiapagt/reels/"],
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Jutiapa&query_place_id=ChIJq_eCRXp9Yo8RzcvICxHiGFo"],
    ["LLDM News · Reportaje de la congregación", "https://lldmnews.com/guatemala-en-constante-crecimiento-se-realizan-bautismos-en-jutiapa-y-lo-presencian-visitas/"],
  ], "Grabación · Reflexión doctrinal"],
  ["gt-peten-san-benito", "San Benito", "San Benito", "Petén", [3590389, 16.91675, -89.91898], [
    ["Google Maps · Ficha de culto y fachada de la iglesia", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Columna+y+Apoyo+de+la+Verdad+San+Benito+Pet%C3%A9n+Guatemala&query_place_id=ChIJw0L36maNX48R35ruQIJO4S4"],
  ]],
  ["gt-quiche-chicua-primero", "Chicuá Primero", "Chicuá", "Quiché", [3598619, 14.8824, -91.12825], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Chicua+Primero&query_place_id=ChIJcaJnqU5RiYURWlDvP0jWeVg"],
  ]],
  ["gt-retalhuleu-brasilia", "San Andrés Villa Seca · Brasilia", "San Andrés Villa Seca", "Retalhuleu", [3590522, 14.57801, -91.58539], [
    ["La Luz del Mundo Guatemala · Publicación de la congregación", "https://www.facebook.com/reel/848381431250367/"],
  ]],
  ["gt-solola-godinez", "Godínez", "Godínez", "Sololá", [3595662, 14.7042, -91.09938], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo&query_place_id=ChIJr0GcgEtJiYURWlsQFQtuW4s"],
  ]],
  ["gt-villa-nueva", "Villa Nueva", "Villa Nueva", "Guatemala", [3587902, 14.52512, -90.58544], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=La+Luz+Del+Mundo+Villa+Nueva+Guatemala&query_place_id=ChIJr2lZrKiniYURipvn3mmaZ6g"],
    ["LLDM News · Reportaje de la congregación", "https://lldmnews.com/2158-2/"],
  ]],
  ["gt-zacapa-teculutan", "Teculután", "Teculután", "Zacapa", [3588469, 14.98901, -89.71936], [
    ["La Luz del Mundo Guatemala · Publicación de la congregación", "https://www.facebook.com/reel/4138760099604194/"],
  ]],
]

const reviewedCongregations = sites.map(([slug, name, locality, department, point, evidence, recordingLabel]) => {
  const [mapId, latitude, longitude, precision = 'locality', address] = point
  const geoNames = typeof mapId === 'number'
  return {
    slug,
    name,
    locality,
    region: `${department}, Guatemala`,
    country_code: 'GT',
    time_zone: 'America/Guatemala',
    ...(address ? { address } : {}),
    latitude,
    longitude,
    precision,
    position_attribution: geoNames ? 'geonames' : 'osm',
    reviewed_on: reviewedOn,
    sources: [
      ...evidence.map(([name, url]) => ({ name, url })),
      geoNames
        ? { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${mapId}/` }
        : { name: 'OpenStreetMap · Referencia del mapa', url: `https://www.openstreetmap.org/${mapId}` },
    ],
    schedules: [],
    destinations: recordingLabel ? [{
      id: `${slug}-recording`,
      provider: 'facebook',
      kind: 'watch',
      url: evidence[0][1],
      label: recordingLabel,
      state: 'ended',
      reviewed_on: reviewedOn,
    }] : [],
  }
})

export const guatemalaCongregations = [laEsperanza, barberena, ...reviewedCongregations]

export const guatemalaBroadcasts = [{
  id: 'lldm-guatemala-reels',
  publisher: 'La Luz del Mundo · Guatemala',
  provider: 'facebook',
  kind: 'channel',
  url: 'https://www.facebook.com/lldmgt/reels/',
  state: 'unknown',
  reviewed_on: reviewedOn,
}, {
  id: 'lldm-guatemala-las-pozas-anniversary',
  publisher: 'La Luz del Mundo · Guatemala',
  provider: 'facebook',
  kind: 'watch',
  label: 'Grabación · Aniversario en Las Pozas',
  url: 'https://www.facebook.com/reel/694467377077337/',
  state: 'ended',
  reviewed_on: reviewedOn,
}, {
  id: 'gt-huehuetenango-la-laguna-greeting',
  publisher: 'La Luz del Mundo · La Laguna, Huehuetenango',
  provider: 'facebook',
  kind: 'watch',
  label: 'Grabación · Saludo de La Laguna',
  url: 'https://www.facebook.com/122141103146779066/videos/651195481229037/',
  state: 'ended',
  reviewed_on: reviewedOn,
}]
