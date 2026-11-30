const reviewedOn = '2026-11-30'
const metro = 'Región Metropolitana, Chile'
const nationalReels = 'https://www.facebook.com/LaLuzdelMundoChile/reels/'

function osm(feature, latitude, longitude, precision = 'street') {
  return {
    latitude, longitude, precision, position_attribution: 'osm',
    source: { name: 'OpenStreetMap · Referencia del mapa', url: `https://www.openstreetmap.org/${feature}` },
  }
}

function locality(id, latitude, longitude) {
  return {
    latitude, longitude, precision: 'locality', position_attribution: 'geonames',
    source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
  }
}

function mapProfile(url) {
  return { name: 'Google Maps · Ficha pública del templo', url }
}

function local(url) {
  return { name: 'Página de la congregación', url }
}

function centenario(article) {
  return { name: 'Centenario · Reportaje', url: `https://www.lldmcentenario.org/${article}/` }
}

function replay(id, videoId, label) {
  return {
    id, provider: 'facebook', kind: 'watch', state: 'ended', label, reviewed_on: reviewedOn,
    url: `https://www.facebook.com/reel/${videoId}/`,
  }
}

const aricaMap = 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Arica+Chile'
const valdiviaChoir = replay('cl-valdivia-choir-recording', '1239774644320229', 'Grabación · Coro de Talca en Valdivia')
const quintaRecording = replay('cl-quinta-normal-recording', '1916671942441870', 'Grabación · 7 may. 2025')
const colinaRecording = replay('cl-colina-recording', '668274712831877', 'Grabación · 7 may. 2025')
const mauleRecording = replay('cl-maule-recording', '1259113379216447', 'Grabación · 7 may. 2025')
const hurtadoRecording = replay('cl-villa-hurtado-recording', '2252996078469134', 'Grabación · 7 may. 2025')
const imperialPraise = replay('cl-nueva-imperial-praise-recording', '560442606405655', 'Grabación · Servicio de alabanzas')
const osornoSantaCena = replay('cl-osorno-santa-cena-recording', '630716881238048', 'Grabación · Santa Cena 2021')
const puertoMonttRecording = replay('cl-puerto-montt-recording', '2606040416258096', 'Grabación · 7 may. 2025')

const venues = [
  {
    slug: 'cl-arica', name: 'Arica', locality: 'Arica', region: 'Arica y Parinacota, Chile',
    point: osm('way/344395721', -18.4999177, -70.2974955),
    address: 'Alfonso Néspolo 432, Arica, Chile',
    sources: [local('https://www.facebook.com/100585342615137/about/'), mapProfile(aricaMap)],
  },
  {
    slug: 'cl-alto-hospicio', name: 'Iquique · Alto Hospicio', locality: 'Alto Hospicio', region: 'Tarapacá, Chile',
    point: osm('way/1283051454', -20.3237488, -70.1130148),
    address: 'MVGP+FR, Alto Hospicio, Chile',
    sources: [
      local('https://www.facebook.com/lldmIquique/live/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Iquique+Chile'),
    ],
  },
  {
    slug: 'cl-antofagasta', name: 'Antofagasta', locality: 'Antofagasta', region: 'Antofagasta, Chile',
    point: osm('way/30637061', -23.6309440, -70.3836806),
    address: 'Paraguay 1091, Antofagasta, Chile',
    sources: [
      local('https://www.facebook.com/lldmantofagasta/about/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Antofagasta+Chile'),
    ],
  },
  {
    slug: 'cl-copiapo', name: 'Copiapó', locality: 'Copiapó', region: 'Atacama, Chile',
    point: osm('way/156492450', -27.3638715, -70.3195784),
    address: 'Calle Concepción 1230, Copiapó, Chile',
    sources: [
      local('https://www.facebook.com/lldmcopiapo/about/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Copiap%C3%B3+Chile'),
    ],
  },
  {
    slug: 'cl-la-serena', name: 'La Serena', locality: 'La Serena', region: 'Coquimbo, Chile',
    point: locality(3884373, -29.90591, -71.25014),
    sources: [
      local('https://www.facebook.com/100069656714122/about/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Serena&query_place_id=ChIJGTjVqte1kZYRYU-h7YuqWNA'),
    ],
  },
  {
    slug: 'cl-rm-colina', name: 'Colina', locality: 'Colina', region: metro,
    point: osm('way/86155708', -33.2044077, -70.6701969),
    address: 'Veintiuno de Mayo 107, Colina, Chile',
    sources: [
      local('https://www.facebook.com/100077416548710/live/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Veintiuno+de+Mayo+107+Colina+Chile'),
      { name: 'La Luz del Mundo Chile · Congregación de Colina', url: colinaRecording.url },
    ],
    destinations: [colinaRecording],
  },
  {
    slug: 'cl-santiago-quinta-normal', name: 'Santiago · Quinta Normal', locality: 'Quinta Normal', region: metro,
    point: osm('way/25403477', -33.4133938, -70.7033981),
    address: 'Meza Bell 2757, Quinta Normal, Santiago, Chile',
    sources: [
      local('https://www.facebook.com/LldmQuintaNormal/about/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Meza+Bell+2757+Quinta+Normal+Chile&query_place_id=ChIJUUHqGB3EYpYR9xPizANsrhc'),
      centenario('la-luz-del-mundo-en-chile-se-prepara-para-recibir-a-delegaciones-nacionales-en-su-centenario'),
      { name: 'La Luz del Mundo Chile · Congregación de Quinta Normal', url: quintaRecording.url },
    ],
    destinations: [quintaRecording],
  },
  {
    slug: 'cl-santiago-pudahuel', name: 'Santiago · Pudahuel', locality: 'Pudahuel', region: metro,
    point: osm('way/627303838', -33.4360181, -70.7584112),
    address: 'Santa Victoria 1184, Pudahuel, Santiago, Chile',
    sources: [
      { name: 'Ficha pública · Congregación de Pudahuel', url: 'https://www.findglocal.com/CL/Santiago/512446925587912/Iglesia-La-Luz-del-Mundo---Pudahuel%2C-Chile' },
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Santa+Victoria+1184+Pudahuel+Chile'),
      local('https://www.facebook.com/LLDMPudahuel/reels/'),
    ],
  },
  {
    slug: 'cl-santiago-renca', name: 'Santiago · Renca', locality: 'Renca', region: metro,
    point: osm('way/25291413', -33.3949869, -70.7275611),
    address: 'Rafael Negrete 5095, Renca, Santiago, Chile',
    sources: [
      local('https://www.facebook.com/100080662360223/live/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Rafael+Negrete+Renca+Santiago+Chile'),
      centenario('la-luz-del-mundo-celebro-su-concierto-de-centenario-en-renca-chile'),
    ],
  },
  {
    slug: 'cl-paine-hospital', name: 'Paine · El Porvenir', locality: 'Hospital', region: metro,
    point: osm('way/584421984', -33.8780459, -70.7418103),
    address: '47C5+Q8, Paine, Chile',
    sources: [
      { name: 'Ficha pública · Congregación de Hospital', url: 'https://www.findglocal.com/CL/Hospital/210233365681816/Iglesia-La-Luz-del-Mundo---Hospital%2C-Chile' },
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+El+Porvenir+Paine+Chile&query_place_id=ChIJpbHWJu08Y5YR555UOAbdUsQ'),
    ],
  },
  {
    slug: 'cl-maule-puipuyen', name: 'Puipuyén', locality: 'Yerbas Buenas', region: 'Maule, Chile',
    point: osm('node/5383361278', -35.7490792, -71.5343305, 'locality'),
    sources: [
      centenario('inauguran-casa-de-oracion-en-puipuyen-chile-un-refugio-para-el-alma'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Puipuy%C3%A9n+Yerbas+Buenas+Maule+Chile'),
    ],
  },
  {
    slug: 'cl-curico', name: 'Curicó', locality: 'Curicó', region: 'Maule, Chile',
    point: osm('way/99814742', -34.9881081, -71.2532286),
    address: 'San Agustín 1143, Curicó, Chile',
    sources: [
      { name: 'Ficha pública · Congregación de Curicó', url: 'https://www.findglocal.com/CL/Curic%C3%B3/102042215907077/Iglesia-La-Luz-del-Mundo---Curic%C3%B3%2C-Chile' },
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Curic%C3%B3+Maule+Chile'),
    ],
  },
  {
    slug: 'cl-talca-centro', name: 'Talca · 3½ Sur', locality: 'Talca', region: 'Maule, Chile',
    point: osm('way/924062675', -35.4321463, -71.6411931),
    address: 'Calle 3½ Sur 2485, Talca, Chile',
    sources: [
      { name: 'Ficha pública · Congregación de Talca', url: 'https://www.findglocal.com/CL/Talca/1279449922150246/LLDM-TALCA-CHILE' },
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+3+1%2F2+Sur+2485+Talca+Chile'),
    ],
  },
  {
    slug: 'cl-talca-villa-hurtado', name: 'Talca · Villa Hurtado', locality: 'Talca', region: 'Maule, Chile',
    point: osm('way/54670050', -35.4012404, -71.6555673),
    address: 'Calle 3 Oriente 3009, Talca, Chile',
    sources: [
      local('https://www.facebook.com/LldmVillaHurtado/reels/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Villa+Hurtado+Talca+Chile'),
      { name: 'La Luz del Mundo Chile · Congregación de Villa Hurtado', url: hurtadoRecording.url },
    ],
    destinations: [hurtadoRecording],
  },
  {
    slug: 'cl-talca-los-paltos', name: 'Talca · Los Paltos', locality: 'Talca', region: 'Maule, Chile',
    point: osm('way/924116201', -35.4197433, -71.6383273, 'locality'),
    sources: [
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Los+Paltos+Talca&query_place_id=ChIJMw6mfADHZZYRsj6HT0xBROk'),
    ],
  },
  {
    slug: 'cl-maule-maule', name: 'Maule', locality: 'Maule', region: 'Maule, Chile',
    point: osm('way/784660961', -35.5173443, -71.6855336),
    address: 'F8M7+4Q, Maule, Chile',
    sources: [
      { name: 'La Luz del Mundo Chile · Congregación de Maule', url: mauleRecording.url },
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Los+Tulipanes+Maule&query_place_id=ChIJx7oxuwTDZZYRAjNQwFmoErk'),
    ],
    destinations: [mauleRecording],
  },
  {
    slug: 'cl-linares', name: 'Linares', locality: 'Linares', region: 'Maule, Chile',
    point: osm('way/93284640', -35.8535656, -71.6008042),
    address: 'Aurelio Meza Rivera 131, Linares, Chile',
    sources: [
      { name: 'Ficha pública · Congregación de Linares', url: 'https://www.findglocal.com/CL/Linares/103915065869935/Iglesia-La-Luz-del-Mundo---Linares%2C-Chile' },
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Linares+Maule+Chile'),
    ],
  },
  {
    slug: 'cl-biobio-coronel', name: 'Concepción · Coronel', locality: 'Coronel', region: 'Biobío, Chile',
    point: osm('way/343817599', -37.0124936, -73.1436767),
    address: 'XVQ4+2F, Coronel, Biobío, Chile',
    sources: [
      local('https://www.facebook.com/100068304134360/live/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Coronel+Concepci%C3%B3n+Chile'),
    ],
  },
  {
    slug: 'cl-los-angeles', name: 'Los Ángeles', locality: 'Los Ángeles', region: 'Biobío, Chile',
    point: osm('way/1237119054', -37.4664080, -72.3745487),
    address: 'GJMG+F5, Los Ángeles, Biobío, Chile',
    sources: [
      local('https://www.facebook.com/100088343220057/live/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Los+%C3%81ngeles+Biob%C3%ADo+Chile'),
      { name: 'La Luz del Mundo Chile · Reportaje de Los Ángeles', url: 'https://www.facebook.com/LaLuzdelMundoChile/posts/1254489740113093/' },
    ],
  },
  {
    slug: 'cl-temuco', name: 'Temuco', locality: 'Temuco', region: 'Araucanía, Chile',
    point: osm('node/12123158419', -38.7240637, -72.6149510, 'locality'),
    sources: [
      local('https://www.facebook.com/berea.temuco/about/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Temuco+Chile'),
      { name: 'LLDM News · Coro en Temuco', url: 'https://lldmnews.com/4918-2/' },
    ],
  },
  {
    slug: 'cl-nueva-imperial', name: 'Nueva Imperial', locality: 'Nueva Imperial', region: 'Araucanía, Chile',
    point: osm('way/396899487', -38.7414352, -72.9469069),
    address: 'Avenida República 05, Nueva Imperial, Chile',
    sources: [
      local('https://www.facebook.com/Lldmnuevaimperial/reels/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Avenida+Rep%C3%BAblica+05+Nueva+Imperial+Chile'),
      { name: 'Congregación de Nueva Imperial · Servicio de alabanzas', url: imperialPraise.url },
    ],
    destinations: [imperialPraise],
  },
  {
    slug: 'cl-valdivia', name: 'Valdivia', locality: 'Valdivia', region: 'Los Ríos, Chile',
    point: osm('way/103453949', -39.8454728, -73.2304313),
    address: 'Raúl Toro Dos 2645, Valdivia, Chile',
    sources: [
      local('https://www.facebook.com/berea.valdivia/reels/'),
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Valdivia+Chile'),
      { name: 'Congregación de Valdivia · Coro visitante', url: valdiviaChoir.url },
    ],
    destinations: [valdiviaChoir],
  },
  {
    slug: 'cl-osorno', name: 'Osorno', locality: 'Osorno', region: 'Los Lagos, Chile',
    point: locality(3877949, -40.57395, -73.13348),
    sources: [
      local('https://www.facebook.com/lldmosorno/reels/'),
      { name: 'Congregación de Osorno · Santa Cena 2021', url: osornoSantaCena.url },
    ],
    destinations: [osornoSantaCena],
  },
  {
    slug: 'cl-puerto-montt', name: 'Puerto Montt', locality: 'Puerto Montt', region: 'Los Lagos, Chile',
    point: osm('way/266639591', -41.3828180, -72.8616858),
    address: 'J48Q+V8, Arrayán, Puerto Montt, Chile',
    sources: [
      local('https://www.facebook.com/61559158750555/live/'),
      { name: 'La Luz del Mundo Chile · Congregación de Puerto Montt', url: puertoMonttRecording.url },
      mapProfile('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Puerto+Montt+Chile'),
    ],
    destinations: [puertoMonttRecording],
  },
  {
    slug: 'cl-punta-arenas', name: 'Punta Arenas', locality: 'Punta Arenas', region: 'Magallanes, Chile',
    time_zone: 'America/Punta_Arenas',
    point: osm('node/8406031243', -53.1620190, -70.9232727),
    address: 'Avenida Independencia 21, Punta Arenas, Chile',
    sources: [
      local('https://www.facebook.com/107813852150336/about/'),
      { name: 'Ficha pública · Congregación de Punta Arenas', url: 'https://www.findglocal.com/CL/Punta-Arenas/107813852150336/Iglesia-La-Luz-del-Mundo---Punta-Arenas%2C-Chile' },
    ],
  },
]

export const chileCongregations = venues.map(({ point: { source, ...position }, sources, destinations = [], ...church }) => ({
  country_code: 'CL', time_zone: 'America/Santiago', reviewed_on: reviewedOn,
  ...church, ...position, sources: [source, ...sources], schedules: [], destinations,
}))

export const chilePublisher = {
  id: 'lldm-chile', publisher: 'La Luz del Mundo · Chile', label: 'Archivo de videos',
  url: nationalReels, provider: 'facebook', kind: 'channel', state: 'unknown', reviewed_on: reviewedOn,
}
