const reviewedOn = '2026-11-30'
const siquirresPage = 'https://www.facebook.com/lldmsiquirres/'
const siquirresRecording = 'https://www.facebook.com/reel/646491614472094/'

const sites = [
  ["cr-alajuela-llano", "Alajuela · El Llano", "Alajuela", "Alajuela", [3624955, 10.01723, -84.21275], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Alajuela+Costa+Rica"],
    ["LLDM News · Actividad en Alajuela", "https://lldmnews.com/5207-2/"],
  ]],
  ["cr-alajuela-grecia-cataluna", "Grecia · Cataluña", "Cataluña", "Alajuela", [3624343, 10.02673, -84.30763], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Grecia+Alajuela+Costa+Rica"],
  ]],
  ["cr-alajuela-ciudad-quesada", "Ciudad Quesada", "Ciudad Quesada", "Alajuela", [3622190, 10.3266, -84.432], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ciudad+Quesada+San+Carlos+Costa+Rica"],
  ]],
  ["cr-cartago-tres-rios", "Tres Ríos", "Tres Ríos", "Cartago", [3621224, 9.90692, -83.98789], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo&query_place_id=ChIJL0G0eQrhoI8RpCxckIHW-XQ"],
    ["Google Maps · Comparación de sedes en Cartago", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Occidental+Cartago+Costa+Rica+templo"],
  ]],
  ["cr-limon-guapiles", "Guápiles", "Guápiles", "Limón", ["way/172665664", 10.21280236, -83.8068911, "657V+46X, Guápiles, Limón, Costa Rica"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Gu%C3%A1piles+Pococ%C3%AD+Lim%C3%B3n+Costa+Rica+culto"],
    ["Centenario · Concierto de Guápiles", "https://www.facebook.com/122129853470955253/videos/1617458167061062/"],
  ]],
  ["cr-limon-valle-la-estrella", "Valle La Estrella", "Valle La Estrella", "Limón", ["node/5173514873", 9.7509555, -83.3889556], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo&query_place_id=ChIJ-Vp-qHnZpo8REhqHfDth-CE"],
  ]],
  ["cr-puntarenas-parrita-sitradique", "Parrita · Sitradique", "Sitradique", "Puntarenas", ["way/368546585", 9.52535503, -84.32719303, "GMGF+553, Parrita, Puntarenas, Costa Rica"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Parrita+Puntarenas+Costa+Rica"],
  ]],
  ["cr-san-jose-barrio-cuba", "San José · Barrio Cuba", "Barrio Cuba", "San José", ["way/263157517", 9.92404824, -84.09376441, "WWF4+JC, San José, Costa Rica"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo%2C+Barrio+Cuba&query_place_id=ChIJK8eV507joI8RdM7QVt3Pf8o"],
    ["Google Maps · Comparación de sedes en San José", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+San+Sebasti%C3%A1n+San+Jos%C3%A9+Costa+Rica"],
  ]],
  ["cr-san-jose-granadilla", "Curridabat · Granadilla", "Granadilla", "San José", [3623643, 9.93203, -84.01964], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo&query_place_id=ChIJ07Q_aADkoI8RhIdYAradT3U"],
  ]],
  ["cr-san-jose-san-isidro-general", "San Isidro de El General", "San Isidro de El General", "San José", [3621889, 9.3674, -83.69713], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo&query_place_id=ChIJbTZ0iJFOoY8RubWqLqjS0Fw"],
    ["Google Maps · Comparación de sedes en Pérez Zeledón", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+P%C3%A9rez+Zeled%C3%B3n+San+Isidro+El+General+Costa+Rica"],
  ]],
  ["cr-perez-zeledon-san-cristobal", "Pérez Zeledón · San Cristóbal", "Tinamaste", "San José", [3621275, 9.30102, -83.78146], [
    ["Google Maps · Ficha pública del templo", "https://www.google.com/maps/search/?api=1&query=Templo+de+San+Crist%C3%B3bal+Iglesia+La+Luz+del+Mundo&query_place_id=ChIJn7qTP7haoY8RX2aKOx2ZxyM"],
    ["Google Maps · Comparación de sedes en Pérez Zeledón", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+P%C3%A9rez+Zeled%C3%B3n+San+Isidro+El+General+Costa+Rica"],
  ]],
  ["cr-san-jose-alajuelita", "Alajuelita", "Alajuelita", "San José", ["way/61321721", 9.89677395, -84.09565775, "VWW3+PPC, Alajuelita, San José, Costa Rica"], [
    ["Google Maps · Ficha de culto con sitio denominacional", "https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Alajuelita+San+Jos%C3%A9+Costa+Rica&query_place_id=ChIJ_ySziCnjoI8R2rx-mT6ouVU"],
  ]],
  ["cr-cartago-turrialba-pavones", "Turrialba · Pavones", "Pavones", "Cartago", [3622489, 9.90087, -83.62713], [
    ["LLDM News · Bautismos en Turrialba", "https://lldmnews.com/1585-2/"],
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo&query_place_id=ChIJF2FTeIvVoI8RUJDfxuVBAvY"],
    ["OpenStreetMap · Calle Las Brisas", "https://www.openstreetmap.org/way/957665184"],
  ]],
]

const reviewedCongregations = sites.map(([slug, name, locality, province, [mapId, latitude, longitude, address], evidence]) => {
  const geoNames = typeof mapId === 'number'
  return {
    slug,
    name,
    locality,
    region: `${province}, Costa Rica`,
    country_code: 'CR',
    time_zone: 'America/Costa_Rica',
    latitude,
    longitude,
    ...(address ? { address } : {}),
    precision: address ? 'street' : 'locality',
    position_attribution: geoNames ? 'geonames' : 'osm',
    reviewed_on: reviewedOn,
    sources: [
      ...evidence.map(([name, url]) => ({ name, url })),
      geoNames
        ? { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${mapId}/` }
        : { name: address ? 'OpenStreetMap · Referencia de la calle' : 'OpenStreetMap · Localidad', url: `https://www.openstreetmap.org/${mapId}` },
    ],
    schedules: [],
    destinations: [],
  }
})

export const costaRicaCongregations = [...reviewedCongregations, {
  slug: 'cr-san-jose-general-viejo', name: 'Pérez Zeledón · General Viejo', locality: 'General Viejo',
  region: 'San José, Costa Rica', country_code: 'CR', time_zone: 'America/Costa_Rica',
  address: '98FQ+P4, General Viejo, Pérez Zeledón, Costa Rica',
  latitude: 9.3742522, longitude: -83.6616973, precision: 'street', position_attribution: 'osm', reviewed_on: reviewedOn,
  sources: [
    { name: 'Google Maps · Ficha de culto y referencias de llegada', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+General+Viejo+Costa+Rica&query_place_id=ChIJw-D6MTxMoY8RXBuAz9ypgBw' },
    { name: 'OpenStreetMap · Vía 322', url: 'https://www.openstreetmap.org/way/579004066' },
    { name: 'OpenStreetMap · EBAIS General Viejo', url: 'https://www.openstreetmap.org/way/504641888' },
    { name: 'OpenStreetMap · Escuela Fernando Valverde Vega', url: 'https://www.openstreetmap.org/way/504641887' },
  ],
  schedules: [],
  destinations: [],
}, {
  slug: 'cr-siquirres', name: 'Siquirres', locality: 'Siquirres', region: 'Limón, Costa Rica',
  country_code: 'CR', time_zone: 'America/Costa_Rica', latitude: 10.09748, longitude: -83.50659,
  precision: 'locality', position_attribution: 'geonames', reviewed_on: reviewedOn,
  sources: [
    { name: 'Página pública de la congregación', url: siquirresPage },
    { name: 'GeoNames · Punto de la localidad', url: 'https://www.geonames.org/3621440/' },
    { name: 'Grabación de la congregación', url: siquirresRecording },
  ],
  schedules: [],
  destinations: [{
    id: 'cr-siquirres-meeting-recording', provider: 'facebook', kind: 'watch', url: siquirresRecording,
    label: 'Grabación · Reunión en Siquirres', state: 'ended', reviewed_on: reviewedOn,
  }, {
    id: 'cr-siquirres-facebook', provider: 'facebook', kind: 'channel', url: siquirresPage, state: 'unknown',
  }],
}]

export const costaRicaBroadcasts = [
  {
    id: 'lldm-costa-rica-caribbean-choir',
    publisher: 'Costa Rica · Coro de la Zona Caribe',
    label: 'Grabación · Yo te seguiré',
    provider: 'facebook',
    kind: 'watch',
    url: 'https://www.facebook.com/reel/925587803271713/',
    state: 'ended',
    reviewed_on: reviewedOn,
  },
  {
    id: 'lldm-costa-rica-southern-choir',
    publisher: 'Costa Rica · Coro de la Zona Sur',
    label: 'Grabación · Aleluya al Rey',
    provider: 'facebook',
    kind: 'watch',
    url: 'https://www.facebook.com/reel/2145079646323187/',
    state: 'ended',
    reviewed_on: reviewedOn,
  },
  {
    id: 'lldm-costa-rica-reels',
    publisher: 'La Luz del Mundo · Costa Rica',
    provider: 'facebook',
    kind: 'channel',
    url: 'https://www.facebook.com/LaLuzdelMundoCR/reels/',
    state: 'unknown',
    reviewed_on: reviewedOn,
  },
]
