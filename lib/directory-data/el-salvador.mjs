const reviewedOn = '2026-11-30'

const sites = [
  ["sv-candelaria-cuscatlan", "Candelaria · Cuscatlán", "Candelaria", "Cuscatlán", ["node/6927810350", 13.7063155, -88.8842945, "street", "765HP448+G7F"], [
    ["Página de la congregación", "https://www.facebook.com/people/Lldm-candelaria-El-Salvador/100068579673687/"],
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Candelaria+Cuscatlan+El+Carmen+El+Salvador"],
  ]],
  ["sv-colon-hermosa-provincia", "Lourdes · Hermosa Provincia", "Lourdes", "La Libertad", ["way/398196631", 13.73609685, -89.3770351, "street"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo%2C+Col+Hermosa+Provincia&query_place_id=ChIJcRKaTdwnY48RuCPiZJRidJo"],
  ]],
  ["sv-ciudad-barrios", "Ciudad Barrios", "Ciudad Barrios", "San Miguel", ["node/3987114007", 13.7636328, -88.2711205, "street"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ciudad+Barrios+El+Salvador"],
  ]],
  ["sv-el-transito", "El Tránsito", "El Tránsito", "San Miguel", ["node/3982897918", 13.3564922, -88.3488493, "street"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+El+Transito&query_place_id=ChIJV0wZiHYwe48RZd3dUBvRoU4"],
  ]],
  ["sv-el-transito-la-pradera", "El Tránsito · La Pradera", "La Pradera", "San Miguel", ["node/4698364496", 13.3450389, -88.3480306, "street"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Colonia+La+Pradera+Transito&query_place_id=ChIJoYHJfZk6e48R5ZBBeM88Piw"],
  ]],
  ["sv-el-transito-primavera", "El Tránsito · Primavera", "Primavera", "San Miguel", [3584013, 13.35, -88.33333, "locality"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=IGLESIA+LA+LUZ+DEL+MUNDO+PRIMAVERA&query_place_id=ChIJeTtY76w7e48Revw1wE338Lw"],
  ]],
  ["sv-jiquilisco", "Jiquilisco", "Jiquilisco", "Usulután", ["node/3974076473", 13.3279856, -88.5681625, "street", "8CHJ+5P7, Jiquilisco, El Salvador"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Jiquilisco&query_place_id=ChIJaywTD8NFe48R0OCqsPyLUxQ"],
  ]],
  ["sv-mejicanos-montreal", "Mejicanos · Montreal", "Montreal", "San Salvador", ["node/12800588203", 13.7429103, -89.1859748, "street"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Montreal+Mejicanos+El+Salvador"],
  ]],
  ["sv-torola", "Torola", "Torola", "Morazán", ["node/3971704869", 13.9140425, -88.2339088, "street"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+la+luz+del+mundo+Torola&query_place_id=ChIJzSghgqThZI8RqUudEprlx8w"],
  ]],
  ["sv-usulutan", "Usulután", "Usulután", "Usulután", [3582883, 13.34467, -88.43994, "locality"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Usulutan&query_place_id=ChIJNeTLvS04e48R32qY1dXqtEw"],
  ]],
  ["sv-la-arenera", "San Vicente · La Arenera", "La Arenera", "San Vicente", ["way/358902410", 13.60331, -88.5806, "locality"], [
    ["Página de la congregación", "https://www.findglocal.com/SV/San-Vicente/105773488933772/La-Luz-Del-Mundo-La-Arenera%2C-San-Vicente%2C-El-Salvador"],
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+Luz+del+Mundo+La+Arenera&query_place_id=ChIJHwFnhb6zZI8RXwXS6MasEYI"],
  ]],
  ["sv-san-miguel-palanca", "Uluazapa · La Palanca", "Uluazapa", "San Miguel", [3582888, 13.5, -88.06667, "locality"], [
    ["Página de la congregación", "https://www.findglocal.com/SV/San-Miguel/108683201667939/La-Luz-del-Mundo-Palanca"],
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Palanca+Uluazapa+San+Miguel+El+Salvador"],
  ]],
  ["sv-sonsonate-san-genaro", "Sonsonate · San Genaro", "San Genaro", "Sonsonate", ["way/1167873399", 13.7322016, -89.7306556, "locality"], [
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo%2C+San+Genaro%2C+Sonsonate&query_place_id=ChIJ1TbK0Ci4Yo8R7SnNJCwUqXs"],
  ]],
  ["sv-chirilagua", "Chirilagua", "Chirilagua", "San Miguel", [3587018, 13.22028, -88.13861, "locality"], [
    ["La Luz del Mundo El Salvador · Grabación de la congregación", "https://www.facebook.com/reel/2729729030510274/"],
  ], "Grabación · Inauguración del templo"],
  ["sv-yayantique-la-joya", "Yayantique · La Joya", "La Joya", "La Unión", ["node/6024131275", 13.4672629, -88.0338746, "locality"], [
    ["La Luz del Mundo · Inauguración de la sede", "https://tlotw.org/new-house-of-worship-opens-in-yayantique-la-union-el-salvador/"],
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Joya+de+Yayantique+El+Salvador"],
  ]],
  ["sv-tonacatepeque-san-jose-las-flores", "Tonacatepeque · San José Las Flores", "Tonacatepeque", "San Salvador", [3582918, 13.78111, -89.11861, "locality"], [
    ["La Luz del Mundo El Salvador · Grabación de la congregación", "https://www.facebook.com/reel/2242221546612643/"],
    ["Google Maps · Ficha pública de culto", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+San+Jos%C3%A9+Las+Flores+San+Salvador+El+Salvador"],
  ], "Grabación · Consagración del templo"],
]

export const elSalvadorCongregations = sites.map(([slug, name, locality, department, point, evidence, recordingLabel]) => {
  const [mapId, latitude, longitude, precision, address] = point
  const geoNames = typeof mapId === 'number'
  return {
    slug,
    name,
    locality,
    region: `${department}, El Salvador`,
    country_code: 'SV',
    time_zone: 'America/El_Salvador',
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

export const elSalvadorBaptismRecording = {
  id: 'lldm-el-salvador-national-baptism-replay',
  publisher: 'El Salvador · Bautismos nacionales',
  provider: 'facebook',
  kind: 'watch',
  url: 'https://www.facebook.com/reel/741216672386546/',
  label: 'Grabación · Bautismos',
  state: 'ended',
  reviewed_on: reviewedOn,
}
