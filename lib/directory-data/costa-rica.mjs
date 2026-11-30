const reviewedOn = '2026-11-30'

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
  ["cr-limon-guapiles", "Guápiles", "Guápiles", "Limón", [3623580, 10.21682, -83.78483], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Gu%C3%A1piles+Pococ%C3%AD+Lim%C3%B3n+Costa+Rica+culto"],
    ["Centenario · Concierto de Guápiles", "https://www.facebook.com/122129853470955253/videos/1617458167061062/"],
  ]],
  ["cr-limon-valle-la-estrella", "Valle La Estrella", "Valle La Estrella", "Limón", ["node/5173514873", 9.7509555, -83.3889556], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo&query_place_id=ChIJ-Vp-qHnZpo8REhqHfDth-CE"],
  ]],
  ["cr-puntarenas-parrita-sitradique", "Parrita · Sitradique", "Sitradique", "Puntarenas", ["node/2774270944", 9.5257015, -84.3254765], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Parrita+Puntarenas+Costa+Rica"],
  ]],
  ["cr-san-jose-barrio-cuba", "San José · Barrio Cuba", "Barrio Cuba", "San José", ["relation/5410125", 9.9238359, -84.0902566], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo%2C+Barrio+Cuba&query_place_id=ChIJK8eV507joI8RdM7QVt3Pf8o"],
    ["Google Maps · Comparación de sedes en San José", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+San+Sebasti%C3%A1n+San+Jos%C3%A9+Costa+Rica"],
  ]],
  ["cr-san-jose-granadilla", "Curridabat · Granadilla", "Granadilla", "San José", [3623643, 9.93203, -84.01964], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo&query_place_id=ChIJ07Q_aADkoI8RhIdYAradT3U"],
  ]],
  ["cr-san-jose-general-viejo", "Pérez Zeledón · General Viejo", "General Viejo", "San José", [3623673, 9.3671, -83.66793], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+General+Viejo+Costa+Rica&query_place_id=ChIJw-D6MTxMoY8RXBuAz9ypgBw"],
  ]],
  ["cr-san-jose-san-isidro-general", "San Isidro de El General", "San Isidro de El General", "San José", [3621889, 9.3674, -83.69713], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo&query_place_id=ChIJbTZ0iJFOoY8RubWqLqjS0Fw"],
    ["Google Maps · Comparación de sedes en Pérez Zeledón", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+P%C3%A9rez+Zeled%C3%B3n+San+Isidro+El+General+Costa+Rica"],
  ]],
  ["cr-perez-zeledon-san-cristobal", "Pérez Zeledón · San Cristóbal", "Tinamaste", "San José", [3621275, 9.30102, -83.78146], [
    ["Google Maps · Ficha pública del templo", "https://www.google.com/maps/search/?api=1&query=Templo+de+San+Crist%C3%B3bal+Iglesia+La+Luz+del+Mundo&query_place_id=ChIJn7qTP7haoY8RX2aKOx2ZxyM"],
    ["Google Maps · Comparación de sedes en Pérez Zeledón", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+P%C3%A9rez+Zeled%C3%B3n+San+Isidro+El+General+Costa+Rica"],
  ]],
]

export const costaRicaCongregations = sites.map(([slug, name, locality, province, [mapId, latitude, longitude], evidence]) => {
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
    precision: 'locality',
    position_attribution: geoNames ? 'geonames' : 'osm',
    reviewed_on: reviewedOn,
    sources: [
      ...evidence.map(([name, url]) => ({ name, url })),
      geoNames
        ? { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${mapId}/` }
        : { name: 'OpenStreetMap · Localidad', url: `https://www.openstreetmap.org/${mapId}` },
    ],
    schedules: [],
    destinations: [],
  }
})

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
