const reviewedOn = '2026-11-30'
const geonames = (id, latitude, longitude) => ({
  latitude, longitude, precision: 'locality', position_attribution: 'geonames',
  source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` },
})
const osm = (id, latitude, longitude, precision = 'street') => ({
  latitude, longitude, precision, position_attribution: 'osm',
  source: { name: 'OpenStreetMap · Referencia del mapa', url: `https://www.openstreetmap.org/${id}` },
})
const local = url => ({ name: 'Fuente local · Congregación', url })
const colombiaRecording = (id, videoId, label) => ({
  id, label, url: `https://www.facebook.com/reel/${videoId}/`,
  kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
})
const report = url => ({ name: 'LLDM News · Reportaje de la congregación', url })
const mapView = id => ({ name: 'Mapcarta · Vista de OpenStreetMap', url: `https://mapcarta.com/W${id}` })
const localitySource = id => ({ name: 'GeoNames · Localidad', url: `https://www.geonames.org/${id}/` })
const herediaAnniversary = 'https://www.facebook.com/reel/460407959219069/'
const liberiaCentenary = 'https://www.facebook.com/reel/3269912939845497/'
const escuintlaChoir = 'https://www.facebook.com/reel/1145043187754678/'
const jumaytepequeAnniversary = 'https://www.facebook.com/reel/1389734312736778/'
const chichicastenangoAnniversary = 'https://www.facebook.com/reel/849069704658147/'
const chipacaAnniversary = 'https://www.facebook.com/reel/1370703037768757/'
const granizalGreeting = 'https://www.facebook.com/LldmDistrito1Col/videos/1080355426156545/'
const melaraAnniversary = 'https://www.facebook.com/reel/1928370037712128/'
const urenaChoir = 'https://www.facebook.com/LaLuzDelMundoenVenezuela/videos/santa-cena-7-de-mayo-de-2025-ure%C3%B1a-venezuela-coro-de-venezuela-la-fiesta-m%C3%A1s-gra/1018485750400237/'
const caracasGreeting = 'https://www.facebook.com/reel/217600825835796/'
const laVictoriaTestimony = 'https://www.facebook.com/LaLuzDelMundoenVenezuela/videos/la-fe-de-la-luz-del-mundo-reluce-en-la-adversidadtestimonio-de-la-hermana-mariso/1395476302448069/'
const sanFernandoConvocation = 'https://www.facebook.com/LaLuzDelMundoenVenezuela/videos/en-la-santa-convocaci%C3%B3n-2025-sede-san-fernando-venezuela-se-impartieron-consejos/1213710680508067/'
const sanFernandoWelcome = 'https://www.facebook.com/LaLuzDelMundoenVenezuela/videos/ceremonia-de-bienvenida-santa-cena-2025-en-san-fernando-venezuela-santacena2025-/2971387749687474/'
const guatemalaReports = {
  name: 'La Luz del Mundo Guatemala · Publicaciones de congregaciones',
  url: 'https://www.findglocal.com/GT/Guatemala-City/114034992130605/La-Luz-del-Mundo-en-Guatemala',
}

const colombiaDistrictOneLocalities = [
  ['bolombolo', 'Bolomboló', [3780440, 5.97167, -75.83806],
    'https://www.facebook.com/LldmDistrito1Col/posts/construcci%C3%B3n-del-templo-en-bolombolo-antioquiala-luz-del-mundo-distrito-1-colomb/658692129638106/'],
  ['caucasia', 'Caucasia', [3687025, 7.98654, -75.19349],
    'https://www.facebook.com/LldmDistrito1Col/videos/la-iglesia-del-se%C3%B1or-en-el-municipio-de-caucasia-antioquia-felicita-al-ap%C3%B3stol-d/721850947174182/', '721850947174182'],
  ['san-carlos', 'San Carlos', [3670000, 6.18789, -74.99315],
    'https://www.facebook.com/LldmDistrito1Col/reels/', '762194685190576'],
  ['santa-fe-de-antioquia', 'Santa Fe de Antioquia', [3689816, 6.55687, -75.82806],
    'https://www.facebook.com/LldmDistrito1Col/reels/', '1205481866858242'],
  ['sopetran', 'Sopetrán', [11885795, 6.5018, -75.74309],
    'https://www.facebook.com/LldmDistrito1Col/videos/la-iglesia-de-sopetr%C3%A1n-antioquia-saluda-al-ap%C3%B3stol-del-jesucristo/315718954043761/', '315718954043761'],
  ['taraza', 'Tarazá', [3667402, 7.58358, -75.40068],
    'https://www.facebook.com/LldmDistrito1Col/videos/saludo-de-la-iglesia-de-taraz%C3%A1-antioquia/530824908399808/', '530824908399808'],
  ['vegachi', 'Vegachí', [3792377, 6.76141, -74.79473],
    'https://www.facebook.com/LldmDistrito1Col/videos/la-iglesia-de-vegach%C3%AD-antioquia-saluda-al-ap%C3%B3stol-de-jesucristo/1643902809329661/', '1643902809329661'],
  ['yarumal', 'Yarumal', [3665741, 6.96321, -75.41738],
    'https://www.facebook.com/LldmDistrito1Col/videos/saludo-de-la-iglesia-de-yarumal-antioquia/1042004390087561/', '1042004390087561'],
]

const alfonsoLopezAnniversary = colombiaRecording('co-pereira-alfonso-lopez-anniversary-recording', '2240803889739459', 'Grabación · Aniversario')
const sevenMayGreeting = colombiaRecording('lldm-colombia-medellin-7-de-mayo-recording', '1074360033663152', 'Grabación · Saludo de 7 de Mayo')
const belloChoirRehearsal = colombiaRecording('co-bello-metropolitan-choir-rehearsal-recording', '1310604994612852', 'Grabación · Ensayo del Coro Metropolitano')
const villaSantanaService = colombiaRecording('co-pereira-villa-santana-worship-recording', '799466813728504', 'Extracto · Servicio de adoración')
const villaSantanaAnniversary = colombiaRecording('co-pereira-villa-santana-anniversary-recording', '1604172476858703', 'Grabación · Aniversario en Villa Santana')
const elRemansoGreeting = colombiaRecording('co-pereira-el-remanso-greeting-recording', '408872137447867', 'Grabación · Saludo del 7 may. 2022')
const guayacanesGreeting = colombiaRecording('co-pereira-guayacanes-greeting-recording', '552597942928558', 'Grabación · Saludo del 7 may. 2022')

const venues = [
  {
    slug: 'co-apartado', name: 'Apartadó', locality: 'Apartadó',
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    point: osm('way/454562893', 7.88507, -76.621887975),
    evidence: [
      local('https://www.facebook.com/lldmApartado/about/'),
      local('https://encuentraiglesias.com/kirche/iglesia-la-luz-del-mundo-colombia-2635'),
    ],
  },
  {
    slug: 'co-armenia-florida-norte', name: 'Armenia · Florida Norte', locality: 'Armenia',
    country_code: 'CO', region: 'Quindío, Colombia', time_zone: 'America/Bogota',
    point: geonames(3689560, 4.53656, -75.67263),
    evidence: [local('https://www.findglocal.com/CO/Armenia/244342412086977/Iglesia-La-Luz-Del-Mundo---Armenia%2C-Quind%C3%ADo')],
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-Del-Mundo-Armenia-Quind%C3%ADo/61556112478405/',
  },
  {
    slug: 'co-bello-hermosa-provincia', name: 'Bello · Hermosa Provincia', locality: 'Hermosa Provincia',
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    address: '8FW4+54, Bello, Antioquia, Colombia',
    point: osm('way/273116743', 6.34554431, -75.54489576),
    evidence: [
      local('https://www.facebook.com/HermosaprovinciaBello/about/'),
      local('https://colombiabz.com/antioquia/la-luz-del-mundo-89235'),
      { name: 'Google Maps · Ficha pública en Hermosa Provincia', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Hermosa+Provincia+Bello+Antioquia+Colombia&query_place_id=ChIJ1UyRSZEvRI4R_xs7gLkIXMA' },
      { name: 'Congregación de Bello · Ensayo del Coro Metropolitano', url: belloChoirRehearsal.url },
    ],
    recordings: [belloChoirRehearsal],
  },
  {
    slug: 'co-barranquilla', name: 'Barranquilla', locality: 'Barranquilla',
    country_code: 'CO', region: 'Atlántico, Colombia', time_zone: 'America/Bogota',
    point: geonames(3689147, 10.96854, -74.78132),
    evidence: [local('https://www.facebook.com/people/La-Luz-del-Mundo-Barranquilla-Atl%C3%A1ntico/61556007723262/')],
  },
  ...colombiaDistrictOneLocalities.map(([id, name, [geoId, latitude, longitude], url, videoId]) => {
    const recording = videoId ? colombiaRecording(`co-antioquia-${id}-greeting-recording`, videoId, 'Grabación · Saludo de la congregación') : null
    return {
      slug: `co-antioquia-${id}`, name, locality: name,
      country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
      point: geonames(geoId, latitude, longitude),
      evidence: [
        { name: 'La Luz del Mundo · Distrito 1 Colombia', url },
        ...(recording ? [{ name: 'La Luz del Mundo · Grabación del Distrito 1', url: recording.url }] : []),
      ],
      recordings: recording ? [recording] : [],
    }
  }),
  {
    slug: 'co-bogota-caracoli', name: 'Bogotá · Caracolí', locality: 'Caracolí',
    country_code: 'CO', region: 'Bogotá D. C., Colombia', time_zone: 'America/Bogota',
    point: osm('way/694423558', 4.57302075, -74.1716095191),
    facebook: 'https://www.facebook.com/people/LLDM-Caracol%C3%8D-Bogot%C3%A1/100069006142646/',
  },
  {
    slug: 'co-bogota-quiroga-sur', name: 'Bogotá · Quiroga Sur', locality: 'Bogotá',
    country_code: 'CO', region: 'Bogotá D. C., Colombia', time_zone: 'America/Bogota',
    point: osm('way/539099174', 4.57646475, -74.11482495, 'locality'),
    evidence: [local('https://direccion.com.co/lugar/bogota/iglesia-la-luz-del-mundo/')],
  },
  {
    slug: 'co-bogota-socorro', name: 'Bogotá · Socorro', locality: 'Bogotá',
    country_code: 'CO', region: 'Bogotá D. C., Colombia', time_zone: 'America/Bogota',
    point: geonames(3688689, 4.60971, -74.08175),
    facebook: 'https://www.facebook.com/people/La-Luz-del-Mundo-Socorro/61555968190531/',
  },
  {
    slug: 'co-bucaramanga', name: 'Bucaramanga', locality: 'Bucaramanga',
    country_code: 'CO', region: 'Santander, Colombia', time_zone: 'America/Bogota',
    point: geonames(3688465, 7.125, -73.11895),
    evidence: [
      local('https://co.near-place.com/iglesia-la-luz-del-mundo-calle-30-22-34-bucaramanga-bucaramanga'),
      local('https://co.todosnegocios.com/iglesia-la-luz-del-mundo_1i-7-6452675'),
    ],
  },
  {
    slug: 'co-cali-marroquin', name: 'Cali · Marroquín', locality: 'Cali',
    country_code: 'CO', region: 'Valle del Cauca, Colombia', time_zone: 'America/Bogota',
    point: geonames(3687925, 3.43054, -76.5199),
    evidence: [
      { name: 'Yandex Maps · Sede Marroquín', url: 'https://yandex.com/maps/org/la_luz_del_mundo_sede_marroquin_church/64229885128/' },
      { name: 'Google Maps · Ficha pública de Marroquín', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Sede+Marroqu%C3%ADn+Cali+Colombia&query_place_id=ChIJJ7WtFgCnMI4RQmo7H8SggAU' },
    ],
  },
  {
    slug: 'co-cali-laureano-gomez', name: 'Cali · Laureano Gómez', locality: 'Laureano Gómez',
    country_code: 'CO', region: 'Valle del Cauca, Colombia', time_zone: 'America/Bogota',
    point: osm('relation/9135024', 3.411801, -76.4956248, 'locality'),
    evidence: [local('https://www.facebook.com/100085547774833/posts/817461907782061/')],
    facebook: 'https://www.facebook.com/people/La-Luz-Del-Mundo-Laureano-Gomez-Cali-Colombia/100085547774833/',
  },
  {
    slug: 'co-cartagena-el-pozon', name: 'Cartagena · El Pozón', locality: 'El Pozón',
    country_code: 'CO', region: 'Bolívar, Colombia', time_zone: 'America/Bogota',
    point: geonames(9179929, 10.41531, -75.46067),
    evidence: [
      local('https://www.findglocal.com/CO/Cartagena/481507965378065/La-Luz-Del-Mundo-Cartagena-El-Pozon'),
      local('https://www.facebook.com/ElPozonCartagenaLLDM/posts/641050128591109/'),
    ],
  },
  {
    slug: 'co-cucuta-centro', name: 'Cúcuta · Centro', locality: 'Cúcuta',
    country_code: 'CO', region: 'Norte de Santander, Colombia', time_zone: 'America/Bogota',
    point: geonames(3685533, 7.90745, -72.5049),
    facebook: 'https://www.facebook.com/cucutacentroCOLOMBIA/videos/',
  },
  {
    slug: 'co-dosquebradas', name: 'Dosquebradas', locality: 'Dosquebradas',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    point: geonames(3685095, 4.83659, -75.66926),
    evidence: [
      local('https://co.todosnegocios.com/iglesia-la-luz-del-mundo-dosquebradas-6-3158047'),
      report('https://lldmnews.com/bendicion-se-derrama-en-colombia-se-realizan-bautismos-en-dosquebradas-risaralda/'),
    ],
  },
  {
    slug: 'co-ibague-la-gaviota', name: 'Ibagué · La Gaviota', locality: 'La Gaviota',
    country_code: 'CO', region: 'Tolima, Colombia', time_zone: 'America/Bogota',
    point: osm('node/11764772950', 4.4506692, -75.1792928, 'locality'),
    evidence: [
      local('https://www.findglocal.com/CO/Ibagu%C3%A9/261815810341471/LLDM-Ibagu%C3%A9-Colombia'),
      local('https://co.near-place.com/iglesia-la-luz-del-mundo-calle-5-2-42-barrio-la-gaviota-ibague'),
    ],
  },
  {
    slug: 'co-medellin-7-de-mayo', name: 'Medellín · 7 de Mayo', locality: 'Medellín',
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    address: '797M+MJ, Medellín, Antioquia, Colombia',
    point: osm('way/279258702', 6.26427576, -75.61580766),
    evidence: [
      { name: 'Google Maps · Ficha pública de 7 de Mayo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+7+de+Mayo+Medell%C3%ADn+Antioquia&query_place_id=ChIJx8_n7WMpRI4RkJZNC8F8GG8' },
      { name: 'La Luz del Mundo · Distrito 1 Colombia · Saludo de 7 de Mayo', url: sevenMayGreeting.url },
    ],
    recordings: [sevenMayGreeting],
  },
  {
    slug: 'co-medellin-granizal', name: 'Medellín · Granizal', locality: 'Medellín',
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    address: 'Calle 104 #39B-21, Medellín',
    point: osm('way/785232393', 6.29269095, -75.5482927),
    evidence: [
      local('https://co.todosnegocios.com/la-luz-del-mundo_7f-4-5293568'),
      { name: 'La Luz del Mundo · Saludo de Granizal', url: granizalGreeting },
    ],
    recordings: [{
      id: 'co-medellin-granizal-greeting-recording',
      provider: 'facebook',
      kind: 'watch',
      url: granizalGreeting,
      label: 'Grabación · Saludo de Granizal',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'co-medellin-moravia', name: 'Medellín · Moravia', locality: 'Medellín',
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    address: '7CHM+C5, Medellín, Antioquia, Colombia',
    point: osm('way/174389079', 6.27855788, -75.56704672),
    evidence: [
      local('https://www.findglocal.com/CO/Medell%C3%ADn/626074147247537/La-luz-del-Mundo-Moravia-Colombia'),
      { name: 'Google Maps · Ficha pública en Moravia', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Moravia+Medell%C3%ADn+Antioquia' },
    ],
  },
  {
    slug: 'co-neiva', name: 'Neiva', locality: 'Neiva',
    country_code: 'CO', region: 'Huila, Colombia', time_zone: 'America/Bogota',
    point: geonames(3673899, 2.93001, -75.27973),
    evidence: [
      local('https://www.findglocal.com/CO/Neiva/126822407172372/Lldm-Palabras-de-Vida'),
      local('https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Neiva+Huila+Colombia'),
    ],
  },
  {
    slug: 'co-popayan', name: 'Popayán', locality: 'Popayán',
    country_code: 'CO', region: 'Cauca, Colombia', time_zone: 'America/Bogota',
    address: 'FCQF+JF, Popayán, Cauca, Colombia',
    point: osm('way/65478745', 2.48903946, -76.57627294),
    evidence: [
      local('https://www.facebook.com/lldmpopayan/posts/apertura-del-templo-en-popayan/636406847036230/'),
      local('https://co.near-place.com/iglesia-del-dios-vivo-columna-y-apoyo-de-la-verdad-la-luz-del-mundo-popayan-calle-60-norte-35-popayan'),
      { name: 'Google Maps · Ficha pública en El Uvo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Calle+60+Norte+17-87+El+Uvo+Popay%C3%A1n' },
    ],
  },
  {
    slug: 'co-pereira-alfonso-lopez', name: 'Pereira · Alfonso López', locality: 'Alfonso López',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    point: osm('relation/7757023', 4.8108376, -75.6777555, 'locality'),
    evidence: [
      local('https://www.findglocal.com/CO/Pereira/101689392708491/La-Luz-del-Mundo-Alfonso-Lopez-Pereira'),
      { name: 'La Luz del Mundo Colombia · Aniversario de Alfonso López', url: alfonsoLopezAnniversary.url },
    ],
    recordings: [alfonsoLopezAnniversary],
  },
  {
    slug: 'co-pereira-el-remanso', name: 'Pereira · El Remanso', locality: 'El Remanso',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    address: 'Q8QH+3J, Pereira, Risaralda, Colombia',
    point: osm('way/817584879', 4.78755684, -75.67119833),
    evidence: [
      { name: 'OpenStreetMap · Barrio El Remanso', url: 'https://www.openstreetmap.org/relation/7754887' },
      { name: 'Google Maps · Ficha pública en El Remanso', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+El+Remanso+Pereira&query_place_id=ChIJ9fPs0AOHOI4RbgzxF8A7RLU' },
      { name: 'La Luz del Mundo Colombia · Saludo de El Remanso', url: elRemansoGreeting.url },
    ],
    recordings: [elRemansoGreeting],
  },
  {
    slug: 'co-pereira-guayacanes', name: 'Pereira · Guayacanes', locality: 'Guayacanes',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    address: 'Q7V7+RJ, Pereira, Risaralda, Colombia',
    point: osm('way/697003415', 4.79463622, -75.73598594),
    evidence: [
      { name: 'Google Maps · Ficha pública en Guayacanes', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Guayacanes+Pereira+Risaralda+Colombia' },
      { name: 'La Luz del Mundo Colombia · Saludo de Guayacanes', url: guayacanesGreeting.url },
    ],
    recordings: [guayacanesGreeting],
  },
  {
    slug: 'co-pereira-villa-navarra', name: 'Pereira · Villa Navarra', locality: 'Villa Navarra',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    point: osm('relation/7641618', 4.7908389, -75.7308229, 'locality'),
    evidence: [
      { name: 'Alcaldía de Pereira · Centros religiosos · CC BY-SA 4.0', url: 'https://www.datos.gov.co/d/m7ny-e6v7' },
      { name: 'LLDM Colombia · Congregación de Villa Navarra', url: 'https://www.facebook.com/LLDMDistrito5/posts/1162538100542012/' },
    ],
  },
  {
    slug: 'co-pereira-villa-santana', name: 'Pereira · Villa Santana', locality: 'Villa Santana',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    address: 'Q8XM+C5, Pereira, Risaralda, Colombia',
    point: osm('way/75566717', 4.79862693, -75.66703892),
    facebook: 'https://www.facebook.com/VILLASANTANAPEREIRACOLOMBIA/',
    evidence: [
      { name: 'Google Maps · Ficha pública en Villa Santana', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Villasantana+Pereira+Risaralda+Colombia&query_place_id=ChIJJd-a3eGGOI4RlQZxpg_sc30' },
      { name: 'Congregación de Villa Santana · Servicio de adoración', url: villaSantanaService.url },
      { name: 'Congregación de Villa Santana · Aniversario', url: villaSantanaAnniversary.url },
    ],
    recordings: [villaSantanaService, villaSantanaAnniversary],
  },
  {
    slug: 'co-rionegro', name: 'Rionegro', locality: 'Rionegro',
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    address: 'Calle 50 #55-36, Rionegro',
    point: osm('way/571159744', 6.1552625, -75.3766699),
    evidence: [local('https://co.near-place.com/la-luz-del-mundo-calle-50-55-36-rionegro')],
  },
  {
    slug: 'co-san-jose-de-pare', name: 'San José de Pare', locality: 'San José de Pare',
    country_code: 'CO', region: 'Boyacá, Colombia', time_zone: 'America/Bogota',
    address: 'XC7M+VH, San José de Pare, Boyacá, Colombia',
    point: osm('way/799358163', 5.96478160, -73.56586521),
    evidence: [
      report('https://lldmnews.com/predican-el-evangelio-en-san-jose-de-pare-iglesia-en-boyaca-colombia-se-une-al-trabajo-apostolico/'),
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+San+Jos%C3%A9+de+Pare+Boyac%C3%A1+Colombia' },
    ],
  },
  {
    slug: 'co-santa-rosa-de-cabal', name: 'Santa Rosa de Cabal', locality: 'Santa Rosa de Cabal',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    point: geonames(3668454, 4.86889, -75.62195),
    evidence: [
      report('https://lldmnews.com/colombia-sigue-siendo-prosperada-por-dios-jornada-de-oficios-sagrados-en-ciudad-santa-rosa-de-cabal/'),
      local('https://citymaps.com.co/iglesia/risaralda/la-luz-del-mundo-santa-rosa-risaralda/'),
    ],
  },
  {
    slug: 'co-atlantico-soledad', name: 'Soledad', locality: 'Soledad',
    country_code: 'CO', region: 'Atlántico, Colombia', time_zone: 'America/Bogota',
    point: geonames(3667849, 10.91843, -74.76459),
    facebook: 'https://www.facebook.com/p/Iglesia-la-luz-del-mundo-en-barranquilla-Y-soledad-100080523845786/',
  },
  {
    slug: 'cr-cartago', name: 'Cartago · Occidental', locality: 'Cartago',
    country_code: 'CR', region: 'Cartago, Costa Rica', time_zone: 'America/Costa_Rica',
    address: 'V398+6RR, Cartago, Costa Rica',
    point: osm('way/1185621034', 9.86805301, -83.93302151),
    evidence: [
      { name: 'OpenStreetMap · Edificio de culto cercano', url: 'https://www.openstreetmap.org/way/217908823' },
      local('https://poidata.io/brand-report/iglesia-la-luz-del-mundo/costa-rica/cartago-province'),
      { name: 'Google Maps · Ficha pública en Cartago', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Cartago&query_place_id=ChIJfbmKlgrgoI8RI1CL_85RidM' },
    ],
  },
  {
    slug: 'cr-heredia-san-rafael', name: 'Heredia · San Rafael', locality: 'San Rafael',
    country_code: 'CR', region: 'Heredia, Costa Rica', time_zone: 'America/Costa_Rica',
    address: '2V5M+R6Q, San Rafael, Heredia, Costa Rica',
    point: osm('way/389222270', 10.00953674, -84.11689141),
    facebook: 'https://www.facebook.com/lldmherediacr/',
    evidence: [
      { name: 'Grabación de la congregación', url: herediaAnniversary },
      { name: 'Google Maps · Ficha de culto y código de ubicación', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+la+Luz+del+Mundo+San+Rafael+Heredia+Costa+Rica' },
    ],
    recordings: [{
      id: 'cr-heredia-anniversary-recording',
      provider: 'facebook',
      kind: 'watch',
      url: herediaAnniversary,
      label: 'Grabación · Aniversario',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'cr-liberia', name: 'Liberia', locality: 'Liberia',
    country_code: 'CR', region: 'Guanacaste, Costa Rica', time_zone: 'America/Costa_Rica',
    address: 'JHR8+C4P, Liberia, Guanacaste, Costa Rica',
    point: osm('way/365435376', 10.6408345, -85.4345199),
    evidence: [
      report('https://lldmnews.com/con-amor-predican-el-evangelio-en-liberia-costa-rica-realizan-jornada-de-evangelizacion-2/'),
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Liberia+Guanacaste+Costa+Rica' },
      { name: 'Grabación de la congregación', url: liberiaCentenary },
    ],
    facebook: 'https://www.facebook.com/lldmliberia/',
    recordings: [{
      id: 'cr-liberia-centenary-recording', provider: 'facebook', kind: 'watch',
      url: liberiaCentenary, label: 'Grabación · Centenario', state: 'ended', reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'cr-matina', name: 'Matina', locality: 'Matina',
    country_code: 'CR', region: 'Limón, Costa Rica', time_zone: 'America/Costa_Rica',
    address: '3PG4+GP3, Matina, Limón, Costa Rica',
    point: osm('way/1448073442', 10.07629053, -83.293235),
    evidence: [
      local('https://puntofe.com/iglesia/igleisa-la-luz-del-mundo-matina-28364'),
      { name: 'Google Maps · Ficha pública de Matina', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Matina+Lim%C3%B3n+Costa+Rica' },
      { name: 'Google Maps · Comparación de sedes en Matina', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Bat%C3%A1n+Matina+Lim%C3%B3n+Costa+Rica' },
    ],
  },
  {
    slug: 'cr-portegolpe', name: 'Portegolpe', locality: 'Portegolpe',
    country_code: 'CR', region: 'Guanacaste, Costa Rica', time_zone: 'America/Costa_Rica',
    point: geonames(3622310, 10.34511, -85.73394),
    evidence: [local('https://www.findglocal.com/CR/Tempate/909738639206620/Iglesia-La-Luz-del-Mundo-Portegolpe%2C-Guanacaste%2C-Costa-Rica')],
  },
  {
    slug: 'cr-quepos-savegre', name: 'Quepos', locality: 'Quepos',
    country_code: 'CR', region: 'Puntarenas, Costa Rica', time_zone: 'America/Costa_Rica',
    point: geonames(3622193, 9.43063, -84.16231),
    evidence: [
      local('https://infoguia.co.cr/is.asp?emp=iglesia-la-luz-del-mundo-puntarenas&clte=10017452&e=7'),
      { name: 'La Luz del Mundo Costa Rica · Reportaje de Quepos', url: 'https://www.facebook.com/reel/999718379375583/' },
    ],
  },
  {
    slug: 'cr-san-jose-san-sebastian', name: 'San José · San Sebastián', locality: 'San Sebastián',
    country_code: 'CR', region: 'San José, Costa Rica', time_zone: 'America/Costa_Rica',
    address: 'WW65+994, San José, Costa Rica',
    point: osm('way/488018935', 9.9108434, -84.09152855),
    evidence: [
      local('https://www.findglocal.com/CR/San-Sebasti%C3%A1n/103523281318517/La-Luz-Del-Mundo-Costa-Rica'),
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+San+Sebasti%C3%A1n&query_place_id=ChIJL18GsTDjoI8Rno7jzQhJ64o' },
    ],
    facebook: 'https://www.facebook.com/LLDMCR/',
  },
  {
    slug: 'gt-guatemala-ciudad-de-guatemala', name: 'Ciudad de Guatemala · Zona 5', locality: 'Ciudad de Guatemala',
    country_code: 'GT', region: 'Guatemala, Guatemala', time_zone: 'America/Guatemala',
    point: osm('way/405342604', 14.61720626, -90.50143118),
    evidence: [
      { name: 'Guatemala.com · Directorio de lugares', url: 'https://directorio.guatemala.com/listado/iglesia-la-luz-del-mundo.html' },
      local('https://gt.near-place.com/la-luz-del-mundo-zone-5-30-calle-guatemala'),
      { name: 'Google Maps · Ficha pública en 30 Calle', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Zona+5&query_place_id=ChIJ8ZOJHUyiiYURgHzB0aAwZb0' },
      guatemalaReports,
    ],
  },
  {
    slug: 'gt-quetzaltenango-coatepeque', name: 'Coatepeque', locality: 'Coatepeque',
    country_code: 'GT', region: 'Quetzaltenango, Guatemala', time_zone: 'America/Guatemala',
    point: geonames(3598122, 14.70413, -91.86426),
    evidence: [local('https://www.findglocal.com/GT/Coatepeque/104691224940840/Iglesia-La-Luz-Del-Mundo-Batall%C3%B3n-Coatepeque-Guatemala')],
  },
  {
    slug: 'gt-chiquimula', name: 'Chiquimula', locality: 'Chiquimula',
    country_code: 'GT', region: 'Chiquimula, Guatemala', time_zone: 'America/Guatemala',
    reviewed_on: '2026-11-29',
    point: geonames(3598465, 14.8009, -89.54641),
    evidence: [local('https://www.findglocal.com/GT/Guatemala-City/109585981515644/La-Luz-Del-Mundo-Chiquimula')],
  },
  {
    slug: 'gt-ciudad-quetzal', name: 'Ciudad Quetzal', locality: 'Ciudad Quetzal',
    country_code: 'GT', region: 'Guatemala, Guatemala', time_zone: 'America/Guatemala',
    reviewed_on: '2026-11-29',
    point: geonames(12038456, 14.6964, -90.57483),
    evidence: [report('https://lldmnews.com/3601-2/')],
    facebook: 'https://www.facebook.com/people/La-Luz-Del-Mundo-Ciudad-Quetzal-Guatemala/100083435826336/',
  },
  {
    slug: 'gt-escuintla', name: 'Escuintla', locality: 'Escuintla',
    country_code: 'GT', region: 'Escuintla, Guatemala', time_zone: 'America/Guatemala',
    point: geonames(3595803, 14.30097, -90.78816),
    evidence: [
      local('https://www.findglocal.com/GT/Escuintla/1537561663180907/LLDM-Escuintla'),
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Escuintla&query_place_id=ChIJpVMr1s8diYURXE5vq3S6508' },
      { name: 'Grabación del coro', url: escuintlaChoir },
    ],
    facebook: 'https://www.facebook.com/LLDM.Escuintla/reels/',
    recordings: [{
      id: 'gt-escuintla-choir-recording',
      provider: 'facebook',
      kind: 'watch',
      url: escuintlaChoir,
      label: 'Grabación · Coro · 23 oct. 2025',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'gt-jumaytepeque', name: 'Jumaytepeque', locality: 'Jumaytepeque',
    country_code: 'GT', region: 'Santa Rosa, Guatemala', time_zone: 'America/Guatemala',
    point: geonames(3595090, 14.34676, -90.26171),
    evidence: [{ name: 'La Luz del Mundo Guatemala · Grabación de Jumaytepeque', url: jumaytepequeAnniversary }],
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-Del-Mundo-Jumaytepeque/100071961697360/',
    recordings: [{
      id: 'gt-jumaytepeque-anniversary-recording',
      provider: 'facebook',
      kind: 'watch',
      url: jumaytepequeAnniversary,
      label: 'Grabación · Aniversario',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'gt-jutiapa-el-progreso', name: 'El Progreso', locality: 'El Progreso',
    country_code: 'GT', region: 'Jutiapa, Guatemala', time_zone: 'America/Guatemala',
    reviewed_on: '2026-11-29',
    point: geonames(3596423, 14.35604, -89.84854),
    evidence: [guatemalaReports],
  },
  {
    slug: 'gt-mazatenango', name: 'Mazatenango', locality: 'Mazatenango',
    country_code: 'GT', region: 'Suchitepéquez, Guatemala', time_zone: 'America/Guatemala',
    reviewed_on: '2026-11-29',
    point: geonames(3592609, 14.53412, -91.50311),
    evidence: [local('https://www.findglocal.com/GT/Mazatenango/106362421787635/LLDM-Mazatenango')],
    facebook: 'https://www.facebook.com/p/LLDM-Mazatenango-100079990285709/',
  },
  {
    slug: 'gt-quiche-chichicastenango', name: 'Chichicastenango', locality: 'Chichicastenango',
    country_code: 'GT', region: 'Quiché, Guatemala', time_zone: 'America/Guatemala',
    address: 'WVPR+7FR, Chichicastenango, Guatemala',
    point: osm('way/404284013', 14.93572199, -91.10879927),
    evidence: [
      guatemalaReports,
      { name: 'Google Maps · Ficha pública en RN-15', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Chichicastenango&query_place_id=ChIJA2BlpCFRiYURjEM37FIfGYI' },
      { name: 'La Luz del Mundo Guatemala · Aniversario en Chichicastenango', url: chichicastenangoAnniversary },
    ],
    recordings: [{
      id: 'gt-quiche-chichicastenango-anniversary-recording',
      provider: 'facebook',
      kind: 'watch',
      url: chichicastenangoAnniversary,
      label: 'Grabación · Aniversario en Chichicastenango',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'gt-quiche-chipaca', name: 'Chipacá', locality: 'Chipacá',
    country_code: 'GT', region: 'Quiché, Guatemala', time_zone: 'America/Guatemala',
    point: geonames(3598502, 14.91422, -91.06727),
    evidence: [
      guatemalaReports,
      { name: 'La Luz del Mundo Guatemala · Aniversario en Chipacá Primero', url: chipacaAnniversary },
    ],
    recordings: [{
      id: 'gt-quiche-chipaca-anniversary-recording',
      provider: 'facebook',
      kind: 'watch',
      url: chipacaAnniversary,
      label: 'Grabación · Aniversario en Chipacá Primero',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'gt-zacapa-usumatlan-el-paraiso', name: 'Usumatlán · El Paraíso', locality: 'Usumatlán',
    country_code: 'GT', region: 'Zacapa, Guatemala', time_zone: 'America/Guatemala',
    reviewed_on: '2026-11-29',
    point: geonames(3588040, 14.94779, -89.77712),
    evidence: [guatemalaReports],
  },
  {
    slug: 'sv-ahuachapan-ataco', name: 'Concepción de Ataco', locality: 'Concepción de Ataco',
    country_code: 'SV', region: 'Ahuachapán, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3586926, 13.87028, -89.84861),
    evidence: [local('https://www.findglocal.com/SV/Ahuachap%C3%A1n/100568585827595/Iglesia-La-Luz-del-Mundo%2C-Ataco%2C-Ahuachap%C3%A1n%2C-El-Salvador.')],
  },
  {
    slug: 'sv-ayutuxtepeque-los-llanitos', name: 'Ayutuxtepeque · Los Llanitos', locality: 'Los Llanitos',
    country_code: 'SV', region: 'San Salvador, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('way/1571411741', 13.75169562, -89.19559328),
    evidence: [local('https://www.facebook.com/IglesiaLaLuzdelMundoLosLlanitos/posts/880030947573388/')],
  },
  {
    slug: 'sv-chalatenango-agua-caliente', name: 'Agua Caliente', locality: 'Agua Caliente',
    country_code: 'SV', region: 'Chalatenango, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3587482, 14.18333, -89.23333),
    evidence: [local('https://www.facebook.com/100076178901700/posts/1039567178592569/')],
  },
  {
    slug: 'sv-cojutepeque', name: 'Cojutepeque', locality: 'Cojutepeque',
    country_code: 'SV', region: 'Cuscatlán, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3586977, 13.71971, -88.93309),
    evidence: [local('https://www.facebook.com/lldm.cojutepeque/about/')],
  },
  {
    slug: 'sv-colon-lourdes-centro', name: 'Lourdes · Centro', locality: 'Lourdes',
    country_code: 'SV', region: 'La Libertad, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('way/398200141', 13.7272285, -89.3745967),
    evidence: [
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Lourdes+Centro&query_place_id=ChIJT-XqE3YoY48Rr0DSKygBbaA' },
    ],
    facebook: 'https://www.facebook.com/lldmlourdescentro/videos/',
  },
  {
    slug: 'sv-la-libertad-melara', name: 'La Libertad · Melara', locality: 'Melara',
    country_code: 'SV', region: 'La Libertad, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('node/4686123806', 13.4799787, -89.2110017),
    evidence: [
      local('https://www.findglocal.com/SV/La-Libertad/126267130568540/Iglesia-La-Luz-Del-Mundo-Melara%2C-La-Libertad.-Oficial'),
      { name: 'Congregación de Melara · Aniversario', url: melaraAnniversary },
    ],
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-Del-Mundo-Melara-La-Libertad-Oficial/61550967819584/',
    recordings: [{
      id: 'sv-melara-anniversary-recording', url: melaraAnniversary, label: 'Grabación · Aniversario en Melara',
      kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'sv-nuevo-cuscatlan', name: 'Nuevo Cuscatlán', locality: 'Nuevo Cuscatlán',
    country_code: 'SV', region: 'La Libertad, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3584251, 13.64861, -89.26528),
    facebook: 'https://www.facebook.com/p/LLDM-Nuevo-Cuscatlan-El-Salvador-61552922041187/',
  },
  {
    slug: 'sv-olocuilta', name: 'Olocuilta', locality: 'Olocuilta',
    country_code: 'SV', region: 'La Paz, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3584212, 13.56972, -89.11722),
    evidence: [local('https://www.findglocal.com/SV/La-Paz/100613529033928/Lldm-Olocuilta')],
    facebook: 'https://www.facebook.com/laluzdelmundoolocuilta/videos/',
  },
  {
    slug: 'sv-san-francisco-gotera', name: 'San Francisco Gotera', locality: 'San Francisco Gotera',
    country_code: 'SV', region: 'Morazán, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3583747, 13.69408, -88.10407),
    evidence: [local('https://www.findglocal.com/SV/San-Francisco-Gotera/1004387922768757/La-Luz-Del-Mundo%2C-Gotera%2C-Moraz%C3%A1n')],
  },
  {
    slug: 'sv-san-juan-opico-versalles', name: 'San Juan Opico · Ciudad Versalles', locality: 'San Juan Opico',
    country_code: 'SV', region: 'La Libertad, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('way/1094029475', 13.79154613, -89.3590733),
    evidence: [mapView(1094029475)],
  },
  {
    slug: 'sv-san-miguel-san-carlos', name: 'San Miguel · San Carlos', locality: 'San Miguel',
    country_code: 'SV', region: 'San Miguel, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3583446, 13.48261, -88.18211),
    evidence: [local('https://www.findglocal.com/SV/San-Miguel/263866327099449/La-Luz-Del-Mundo-San-Carlos-San-Miguel')],
    facebook: 'https://www.facebook.com/lldm.sancarlos/videos/',
  },
  {
    slug: 'sv-san-miguel-san-nicolas', name: 'San Miguel · San Nicolás', locality: 'San Nicolás',
    country_code: 'SV', region: 'San Miguel, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('node/4033901849', 13.4724675, -88.1795422, 'locality'),
    facebook: 'https://www.facebook.com/lldmbsnsm/videos/',
  },
  {
    slug: 'sv-san-miguel-talpetate', name: 'San Miguel · El Talpetate', locality: 'El Talpetate',
    country_code: 'SV', region: 'San Miguel, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3734998, 13.32306, -88.13528),
    evidence: [local('https://www.findglocal.com/SV/San-Miguel/100619109458854/La-Luz-del-Mundo-El-Talpetate%2C-El-Salvador-C.A')],
  },
  {
    slug: 'sv-san-salvador-san-marcos', name: 'San Marcos', locality: 'San Marcos',
    country_code: 'SV', region: 'San Salvador, El Salvador', time_zone: 'America/El_Salvador',
    address: 'Pasaje Ira 2, San Marcos, El Salvador',
    point: osm('way/764018997', 13.6574862, -89.187078),
    evidence: [
      local('https://www.facebook.com/100064651661109/about'),
      { name: 'Google Maps · Ficha pública en Pasaje Ira', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Pasaje+Ira+2+San+Marcos+El+Salvador' },
    ],
  },
  {
    slug: 'sv-santa-ana', name: 'Santa Ana', locality: 'Santa Ana',
    country_code: 'SV', region: 'Santa Ana, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3583334, 13.98827, -89.55685),
    evidence: [local('https://www.findglocal.com/SV/Santa-Ana/690938281036243/LLDM-Santa-Ana%2C-El-Salvador')],
  },
  {
    slug: 'sv-santa-tecla', name: 'Santa Tecla', locality: 'Santa Tecla',
    country_code: 'SV', region: 'La Libertad, El Salvador', time_zone: 'America/El_Salvador',
    address: '1-3 B, 6a Calle Oriente, Santa Tecla, El Salvador',
    point: osm('way/680946230', 13.67097, -89.28732),
    evidence: [
      { name: 'Dirección de la congregación', url: 'https://www.facebook.com/LaLuzdelMundoSantaTecla/about/' },
      local('https://www.findglocal.com/SV/Santa-Tecla/167936460010655/LLDM-Santa-Tecla'),
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Santa+Tecla+El+Salvador' },
    ],
    facebook: 'https://www.facebook.com/LaLuzdelMundoSantaTecla/reels/',
  },
  {
    slug: 'sv-sonsonate', name: 'Sonsonate', locality: 'Sonsonate',
    country_code: 'SV', region: 'Sonsonate, El Salvador', time_zone: 'America/El_Salvador',
    address: 'P77C+VVV, Sonsonate, El Salvador',
    point: osm('way/397528815', 13.7147555, -89.72781454),
    evidence: [
      localitySource(3583102),
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+lldm+sonsonate&query_place_id=ChIJZYXrb5C3Yo8R22Br_rCGXEE' },
    ],
  },
  {
    slug: 'sv-zaragoza', name: 'Zaragoza', locality: 'Zaragoza',
    country_code: 'SV', region: 'La Libertad, El Salvador', time_zone: 'America/El_Salvador',
    point: geonames(3582790, 13.58944, -89.28889),
    evidence: [local('https://www.findglocal.com/SV/Zaragoza/106903844295519/La-Luz-del-Mundo-Zaragoza-El-Salvador')],
    facebook: 'https://www.facebook.com/Zaragozalldm/',
  },
  {
    slug: 'sv-soyapango', name: 'Soyapango', locality: 'Soyapango',
    country_code: 'SV', region: 'San Salvador, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('way/1122691043', 13.70617865, -89.14740285),
    evidence: [localitySource(3583096)],
  },
  {
    slug: 've-caracas', name: 'Caracas · Agua Salud', locality: 'Caracas',
    country_code: 'VE', region: 'Distrito Capital, Venezuela', time_zone: 'America/Caracas',
    address: 'G37C+GFH, Caracas, Distrito Capital, Venezuela',
    point: osm('way/1005609077', 10.51374763, -66.92901503),
    evidence: [
      { name: 'Página de la congregación', url: 'https://www.facebook.com/LaLuzDelMundoCaracasVenezuela/' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Caracas+Venezuela&query_place_id=ChIJicZJ7eleKowRkV9zBqLWK5o' },
      { name: 'Videos cortos de la congregación', url: 'https://www.facebook.com/LaLuzDelMundoCaracasVenezuela/reels/' },
      { name: 'La Luz del Mundo en Venezuela · Saludo de Caracas', url: caracasGreeting },
    ],
    recordings: [{
      id: 've-caracas-greeting-recording',
      provider: 'facebook',
      kind: 'watch',
      url: caracasGreeting,
      label: 'Grabación · Saludo de Caracas',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 've-apure-la-victoria', name: 'La Victoria · Páez', locality: 'La Victoria',
    country_code: 'VE', region: 'Apure, Venezuela', time_zone: 'America/Caracas',
    point: geonames(3634939, 7.03985, -71.42788),
    evidence: [
      { name: 'La Luz del Mundo en Venezuela · Reportaje de La Victoria', url: laVictoriaTestimony },
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Victoria+P%C3%A1ez+Apure+Venezuela' },
    ],
    recordings: [{
      id: 've-la-victoria-testimony-recording',
      provider: 'facebook',
      kind: 'watch',
      url: laVictoriaTestimony,
      label: 'Grabación · Testimonio de La Victoria',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 've-barinas', name: 'Barinas', locality: 'Barinas',
    country_code: 'VE', region: 'Barinas, Venezuela', time_zone: 'America/Caracas',
    address: 'JQRM+4F, Barinas, Venezuela',
    point: osm('way/328430715', 8.64065091, -70.2160507),
    evidence: [
      { name: 'Google Maps · Ficha pública en avenida La Ribereña', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+Barinas+Venezuela' },
    ],
  },
  {
    slug: 've-carabobo-valencia', name: 'Valencia', locality: 'Valencia',
    country_code: 'VE', region: 'Carabobo, Venezuela', time_zone: 'America/Caracas',
    address: '42VJ+J5P, Valencia, Carabobo, Venezuela',
    point: osm('way/370958743', 10.14412925, -67.96943902),
    evidence: [
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+de+La+Verdad+Valencia+Carabobo+Venezuela' },
    ],
  },
  {
    slug: 've-falcon-coro', name: 'Coro', locality: 'Coro',
    country_code: 'VE', region: 'Falcón, Venezuela', time_zone: 'America/Caracas',
    address: '98J5+FMC, Coro, Falcón, Venezuela',
    point: osm('way/97263361', 11.38117184, -69.69103694),
    evidence: [
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Coro+Falc%C3%B3n+Venezuela&query_place_id=ChIJEUEfwe_VhY4RQ1Mq70OXtXE' },
    ],
  },
  {
    slug: 've-urena', name: 'Ureña', locality: 'Ureña',
    country_code: 'VE', region: 'Táchira, Venezuela', time_zone: 'America/Caracas',
    point: geonames(3625655, 7.92162, -72.44396),
    evidence: [
      { name: 'La Luz del Mundo en Venezuela · Santa Cena 2025', url: urenaChoir },
      { name: 'Google Maps · Ficha pública en Ureña', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ure%C3%B1a+T%C3%A1chira+Venezuela&query_place_id=ChIJvTPvWEtbZo4RkTJTxLMlGrw' },
      { name: 'Google Maps · Ficha pública en La Guajira', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ure%C3%B1a+T%C3%A1chira+Venezuela&query_place_id=ChIJgw-0YsZEZo4RflaKU9_NazU' },
    ],
    recordings: [{
      id: 've-urena-choir-recording',
      provider: 'facebook',
      kind: 'watch',
      url: urenaChoir,
      label: 'Grabación · Coro · 7 may. 2025',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 've-san-fernando-de-apure', name: 'San Fernando de Apure', locality: 'San Fernando de Apure',
    country_code: 'VE', region: 'Apure, Venezuela', time_zone: 'America/Caracas',
    address: 'VGG9+6Q9, San Fernando de Apure, Venezuela',
    point: osm('way/180138504', 7.87576842, -67.48047821),
    evidence: [
      { name: 'La Luz del Mundo en Venezuela · Santa Convocación 2025', url: sanFernandoConvocation },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+San+Fernando+de+Apure+Venezuela&query_place_id=ChIJQ5syEDKHeI4R9BL-X2O2Joo' },
      { name: 'La Luz del Mundo · Reportaje de San Fernando', url: 'https://www.instagram.com/p/DKmpHEVsJyt/' },
      { name: 'La Luz del Mundo en Venezuela · Ceremonia de bienvenida', url: sanFernandoWelcome },
    ],
    recordings: [{
      id: 've-san-fernando-convocation-recording',
      provider: 'facebook',
      kind: 'watch',
      url: sanFernandoConvocation,
      label: 'Grabación · Santa Convocación 2025',
      state: 'ended',
      reviewed_on: reviewedOn,
    }, {
      id: 've-san-fernando-welcome-recording',
      provider: 'facebook',
      kind: 'watch',
      url: sanFernandoWelcome,
      label: 'Grabación · Ceremonia de bienvenida',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
]

export const latinAmericaCongregations = venues.map(({ point, evidence = [], facebook, recordings = [], ...venue }) => {
  const { source, ...position } = point
  return {
    ...venue, ...position,
    reviewed_on: venue.reviewed_on ?? reviewedOn,
    sources: [
      source,
      ...evidence,
      ...(facebook ? [{ name: 'Página de la congregación', url: facebook }] : []),
    ],
    schedules: [],
    destinations: [
      ...(facebook ? [{
        id: `${venue.slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
      }] : []),
      ...recordings,
    ],
  }
})
