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
const report = url => ({ name: 'LLDM News · Reportaje de la congregación', url })
const mapView = id => ({ name: 'Mapcarta · Vista de OpenStreetMap', url: `https://mapcarta.com/W${id}` })
const localitySource = id => ({ name: 'GeoNames · Localidad', url: `https://www.geonames.org/${id}/` })
const rioAnniversaryRecording = 'https://www.facebook.com/aluzdomundobrasil/videos/rio-de-janeiro-brasil-comemora-100-anos-de-esperan%C3%A7a-e-salva%C3%A7%C3%A3o-rio-de-janeiro-b/1499340951736955/'
const herediaAnniversary = 'https://www.facebook.com/reel/460407959219069/'
const escuintlaChoir = 'https://www.facebook.com/reel/1145043187754678/'
const jumaytepequeAnniversary = 'https://www.facebook.com/reel/1389734312736778/'
const urenaChoir = 'https://www.facebook.com/LaLuzDelMundoenVenezuela/videos/santa-cena-7-de-mayo-de-2025-ure%C3%B1a-venezuela-coro-de-venezuela-la-fiesta-m%C3%A1s-gra/1018485750400237/'
const sanFernandoConvocation = 'https://www.facebook.com/LaLuzDelMundoenVenezuela/videos/en-la-santa-convocaci%C3%B3n-2025-sede-san-fernando-venezuela-se-impartieron-consejos/1213710680508067/'
const guatemalaReports = {
  name: 'La Luz del Mundo Guatemala · Publicaciones de congregaciones',
  url: 'https://www.findglocal.com/GT/Guatemala-City/114034992130605/La-Luz-del-Mundo-en-Guatemala',
}

const colombiaDistrictOneLocalities = [
  ['bolombolo', 'Bolomboló', [3780440, 5.97167, -75.83806],
    'https://www.facebook.com/LldmDistrito1Col/posts/construcci%C3%B3n-del-templo-en-bolombolo-antioquiala-luz-del-mundo-distrito-1-colomb/658692129638106/'],
  ['caucasia', 'Caucasia', [3687025, 7.98654, -75.19349],
    'https://www.facebook.com/LldmDistrito1Col/videos/la-iglesia-del-se%C3%B1or-en-el-municipio-de-caucasia-antioquia-felicita-al-ap%C3%B3stol-d/721850947174182/'],
  ['sopetran', 'Sopetrán', [11885795, 6.5018, -75.74309],
    'https://www.facebook.com/LldmDistrito1Col/videos/la-iglesia-de-sopetr%C3%A1n-antioquia-saluda-al-ap%C3%B3stol-del-jesucristo/315718954043761/'],
  ['taraza', 'Tarazá', [3667402, 7.58358, -75.40068],
    'https://www.facebook.com/LldmDistrito1Col/videos/saludo-de-la-iglesia-de-taraz%C3%A1-antioquia/530824908399808/'],
  ['vegachi', 'Vegachí', [3792377, 6.76141, -74.79473],
    'https://www.facebook.com/LldmDistrito1Col/videos/la-iglesia-de-vegach%C3%AD-antioquia-saluda-al-ap%C3%B3stol-de-jesucristo/1643902809329661/'],
  ['yarumal', 'Yarumal', [3665741, 6.96321, -75.41738],
    'https://www.facebook.com/LldmDistrito1Col/videos/saludo-de-la-iglesia-de-yarumal-antioquia/1042004390087561/'],
]

const venues = [
  {
    slug: 'ar-buenos-aires', name: 'Buenos Aires · Rafael Castillo', locality: 'Rafael Castillo',
    country_code: 'AR', region: 'Provincia de Buenos Aires, Argentina', time_zone: 'America/Argentina/Buenos_Aires',
    point: osm('way/761321674', -34.70498138, -58.62945882),
    evidence: [
      report('https://lldmnews.com/689-2/'),
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Rafael+Castillo+La+Matanza+Argentina' },
      { name: 'Página regional · Buenos Aires', url: 'https://www.facebook.com/lldm.buenosairesarg/' },
    ],
  },
  {
    slug: 'ar-salta', name: 'Salta', locality: 'Salta',
    country_code: 'AR', region: 'Salta, Argentina', time_zone: 'America/Argentina/Salta',
    point: geonames(3838233, -24.80645, -65.41999),
    evidence: [
      report('https://lldmnews.com/2863-2/'),
      { name: 'Google Maps · Ficha pública en Salta', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+Salta+Argentina' },
    ],
  },
  {
    slug: 'bo-el-alto', name: 'El Alto', locality: 'El Alto',
    country_code: 'BO', region: 'La Paz, Bolivia', time_zone: 'America/La_Paz',
    point: geonames(3918378, -16.48333, -68.18333),
    facebook: 'https://www.facebook.com/p/Iglesia-La-Luz-Del-Mundo-El-Alto-La-Paz-Bolivia-100069293484638/',
  },
  {
    slug: 'bo-oruro', name: 'Oruro', locality: 'Oruro',
    country_code: 'BO', region: 'Oruro, Bolivia', time_zone: 'America/La_Paz',
    point: geonames(3909234, -17.97153, -67.0932),
    evidence: [
      report('https://www.facebook.com/noticiaslldmnews/videos/264471312522318/'),
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Oruro+Bolivia' },
    ],
  },
  {
    slug: 'bo-santa-cruz-las-brisas', name: 'Santa Cruz de la Sierra · Las Brisas', locality: 'Santa Cruz de la Sierra',
    country_code: 'BO', region: 'Santa Cruz, Bolivia', time_zone: 'America/La_Paz',
    reviewed_on: '2026-11-29',
    point: geonames(3904906, -17.78629, -63.18117),
    evidence: [
      local('https://www.findglocal.com/BO/Santa-Cruz-de-la-Sierra/205238092920020/Iglesia-La-Luz-del-Mundo---Santa-Cruz%2C-Bolivia'),
      report('https://lldmnews.com/1297-2/'),
    ],
  },
  {
    slug: 'br-rio', name: 'Río de Janeiro', locality: 'Río de Janeiro',
    country_code: 'BR', region: 'Río de Janeiro, Brasil', time_zone: 'America/Sao_Paulo',
    point: geonames(3451190, -22.90642, -43.18223),
    evidence: [
      { name: 'A Luz do Mundo Brasil · Grabación de Río de Janeiro', url: rioAnniversaryRecording },
      local('https://www.facebook.com/igrejaaluzdomundobrasil/about/'),
      { name: 'Google Maps · Ficha pública en Madureira', url: 'https://www.google.com/maps/search/?api=1&query=Igreja+a+Luz+do+Mundo+Rio+de+Janeiro&query_place_id=ChIJfxIvQcRimQARGk5E7XREKx8' },
      { name: 'ViaCEP · Estrada Intendente Magalhães', url: 'https://viacep.com.br/ws/21341332/json/' },
    ],
    facebook: 'https://www.facebook.com/aluzdomundobrasil/',
    recordings: [{
      id: 'br-rio-anniversary-recording',
      provider: 'facebook',
      kind: 'watch',
      url: rioAnniversaryRecording,
      label: 'Grabación · Centenario',
      state: 'ended',
      reviewed_on: reviewedOn,
    }],
  },
  {
    slug: 'br-sao-paulo-saude', name: 'São Paulo · Saúde', locality: 'Saúde',
    country_code: 'BR', region: 'São Paulo, Brasil', time_zone: 'America/Sao_Paulo',
    point: geonames(3445075, -23.61105, -46.64158),
    evidence: [
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Igreja+A+Luz+do+Mundo+Igreja+do+Deus+Vivo+Coluna+e+Apoio+S%C3%A3o+Paulo' },
      { name: 'ViaCEP · Rua Décio, Saúde', url: 'https://viacep.com.br/ws/04055090/json/' },
    ],
  },
  {
    slug: 'bz-san-pedro', name: 'San Pedro · Cayo Ambergris', locality: 'San Pedro',
    country_code: 'BZ', region: 'Distrito de Belice', time_zone: 'America/Belize',
    point: osm('way/377176408', 17.921297125, -87.96188515),
    evidence: [localitySource(3581164)],
  },
  {
    slug: 'cl-punta-arenas', name: 'Punta Arenas', locality: 'Punta Arenas',
    country_code: 'CL', region: 'Magallanes, Chile', time_zone: 'America/Punta_Arenas',
    point: geonames(3874787, -53.16282, -70.90922),
    evidence: [
      local('https://www.findglocal.com/CL/Punta-Arenas/107813852150336/Iglesia-La-Luz-del-Mundo---Punta-Arenas%2C-Chile'),
      local('https://tuwebiglesia.cl/iglesias/punta-arenas/iglesia-la-luz-del-mundo'),
    ],
  },
  {
    slug: 'cl-biobio-coronel', name: 'Concepción · Coronel', locality: 'Coronel',
    country_code: 'CL', region: 'Biobío, Chile', time_zone: 'America/Santiago',
    reviewed_on: '2026-11-29',
    point: geonames(3893532, -37.03386, -73.14019),
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-del-Mundo-Concepci%C3%B3n-Chile/100068304134360/',
  },
  {
    slug: 'cl-santiago-quinta-normal', name: 'Santiago · Quinta Normal', locality: 'Quinta Normal',
    country_code: 'CL', region: 'Región Metropolitana, Chile', time_zone: 'America/Santiago',
    reviewed_on: '2026-11-29',
    point: geonames(3873992, -33.44186, -70.67899),
    evidence: [
      { name: 'Centenario · Templo de Quinta Normal', url: 'https://www.lldmcentenario.org/la-luz-del-mundo-en-chile-se-prepara-para-recibir-a-delegaciones-nacionales-en-su-centenario/' },
      local('https://www.findglocal.com/CL/Santiago/134219460030777/La-Luz-del-Mundo-Chile'),
    ],
  },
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
    point: osm('way/1242091224', 6.3427408, -75.5478649, 'locality'),
    evidence: [
      local('https://www.facebook.com/HermosaprovinciaBello/about/'),
      local('https://colombiabz.com/antioquia/la-luz-del-mundo-89235'),
    ],
  },
  {
    slug: 'co-barranquilla', name: 'Barranquilla', locality: 'Barranquilla',
    country_code: 'CO', region: 'Atlántico, Colombia', time_zone: 'America/Bogota',
    point: geonames(3689147, 10.96854, -74.78132),
    evidence: [local('https://www.facebook.com/people/La-Luz-del-Mundo-Barranquilla-Atl%C3%A1ntico/61556007723262/')],
  },
  ...colombiaDistrictOneLocalities.map(([id, name, [geoId, latitude, longitude], url]) => ({
    slug: `co-antioquia-${id}`, name, locality: name,
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    point: geonames(geoId, latitude, longitude),
    evidence: [{ name: 'La Luz del Mundo · Distrito 1 Colombia', url }],
  })),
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
    slug: 'co-medellin-granizal', name: 'Medellín · Granizal', locality: 'Medellín',
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    address: 'Calle 104 #39B-21, Medellín',
    point: osm('way/785232393', 6.29269095, -75.5482927),
    evidence: [local('https://co.todosnegocios.com/la-luz-del-mundo_7f-4-5293568')],
  },
  {
    slug: 'co-medellin-moravia', name: 'Medellín · Moravia', locality: 'Medellín',
    country_code: 'CO', region: 'Antioquia, Colombia', time_zone: 'America/Bogota',
    point: geonames(3674962, 6.245, -75.57151),
    evidence: [local('https://www.findglocal.com/CO/Medell%C3%ADn/626074147247537/La-luz-del-Mundo-Moravia-Colombia')],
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
    point: geonames(3671916, 2.43823, -76.61316),
    evidence: [
      local('https://www.facebook.com/lldmpopayan/posts/apertura-del-templo-en-popayan/636406847036230/'),
      local('https://co.near-place.com/iglesia-del-dios-vivo-columna-y-apoyo-de-la-verdad-la-luz-del-mundo-popayan-calle-60-norte-35-popayan'),
    ],
  },
  {
    slug: 'co-pereira-alfonso-lopez', name: 'Pereira · Alfonso López', locality: 'Alfonso López',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    point: osm('relation/7757023', 4.8108376, -75.6777555, 'locality'),
    evidence: [local('https://www.findglocal.com/CO/Pereira/101689392708491/La-Luz-del-Mundo-Alfonso-Lopez-Pereira')],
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
    point: osm('node/8633063858', 4.7959136, -75.6670807, 'locality'),
    facebook: 'https://www.facebook.com/VILLASANTANAPEREIRACOLOMBIA/',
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
    point: geonames(3669541, 6.01746, -73.54703),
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
    point: osm('way/217908823', 9.86845451, -83.93262808),
    evidence: [
      local('https://poidata.io/brand-report/iglesia-la-luz-del-mundo/costa-rica/cartago-province'),
      { name: 'Google Maps · Ficha pública en Cartago', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Cartago&query_place_id=ChIJfbmKlgrgoI8RI1CL_85RidM' },
    ],
  },
  {
    slug: 'cr-heredia-san-rafael', name: 'Heredia · San Rafael', locality: 'San Rafael',
    country_code: 'CR', region: 'Heredia, Costa Rica', time_zone: 'America/Costa_Rica',
    point: osm('way/389222270', 10.00953674, -84.11689141),
    facebook: 'https://www.facebook.com/lldmherediacr/',
    evidence: [{ name: 'Grabación de la congregación', url: herediaAnniversary }],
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
    point: geonames(3623076, 10.63517, -85.43779),
    evidence: [report('https://lldmnews.com/con-amor-predican-el-evangelio-en-liberia-costa-rica-realizan-jornada-de-evangelizacion-2/')],
    facebook: 'https://www.facebook.com/lldmliberia/',
  },
  {
    slug: 'cr-matina', name: 'Matina', locality: 'Matina',
    country_code: 'CR', region: 'Limón, Costa Rica', time_zone: 'America/Costa_Rica',
    point: osm('way/1448073442', 10.07629053, -83.293235),
    evidence: [
      local('https://puntofe.com/iglesia/igleisa-la-luz-del-mundo-matina-28364'),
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
    point: osm('way/488018935', 9.9108434, -84.09152855),
    evidence: [
      local('https://www.findglocal.com/CR/San-Sebasti%C3%A1n/103523281318517/La-Luz-Del-Mundo-Costa-Rica'),
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+San+Sebasti%C3%A1n&query_place_id=ChIJL18GsTDjoI8Rno7jzQhJ64o' },
    ],
    facebook: 'https://www.facebook.com/LLDMCR/',
  },
  {
    slug: 'do-hato-mayor-del-rey', name: 'Hato Mayor del Rey', locality: 'Hato Mayor del Rey',
    country_code: 'DO', region: 'República Dominicana', time_zone: 'America/Santo_Domingo',
    point: geonames(3504765, 18.76575, -69.25579),
    evidence: [{ name: 'Página de la congregación', url: 'https://www.facebook.com/lldmhatomayor/' }],
  },
  {
    slug: 'do-santo-domingo-este-la-milagrosa', name: 'Santo Domingo Este · La Milagrosa', locality: 'La Milagrosa',
    country_code: 'DO', region: 'Santo Domingo, República Dominicana', time_zone: 'America/Santo_Domingo',
    point: osm('node/1990140148', 18.4990534, -69.8629044, 'locality'),
    evidence: [
      local('https://www.findglocal.com/DO/Santo-Domingo/1526659357640205/Iglesia-La-luz-del-Mundo-Rep.-Dominicana%2C-Santo-Domingo'),
      { name: 'Página de la congregación', url: 'https://www.facebook.com/1526659357640205/' },
    ],
  },
  {
    slug: 'do-villa-duarte', name: 'Santo Domingo Este · Villa Duarte', locality: 'Villa Duarte',
    country_code: 'DO', region: 'Santo Domingo, República Dominicana', time_zone: 'America/Santo_Domingo',
    point: geonames(3491944, 18.4805, -69.87685),
    evidence: [{ name: 'Página de la congregación', url: 'https://www.facebook.com/lldmvilladuarte/' }],
  },
  {
    slug: 'ec-cotopaxi-la-mana', name: 'La Maná', locality: 'La Maná',
    country_code: 'EC', region: 'Cotopaxi, Ecuador', time_zone: 'America/Guayaquil',
    point: geonames(3655117, -0.94096, -79.22655),
    evidence: [
      report('https://lldmnews.com/4488-2/'),
      { name: 'Google Maps · Ficha pública en El Carmen', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Man%C3%A1+Ecuador' },
    ],
  },
  {
    slug: 'ec-esmeraldas', name: 'Esmeraldas', locality: 'Esmeraldas',
    country_code: 'EC', region: 'Esmeraldas, Ecuador', time_zone: 'America/Guayaquil',
    point: geonames(3657990, 0.9592, -79.65397),
    evidence: [local('https://www.facebook.com/LaLuzDelMundoEsmeraldas/')],
  },
  {
    slug: 'ec-guayas-duran', name: 'Durán', locality: 'Durán',
    country_code: 'EC', region: 'Guayas, Ecuador', time_zone: 'America/Guayaquil',
    point: geonames(3658192, -2.16919, -79.83987),
    evidence: [
      report('https://lldmnews.com/4915-2/'),
      local('https://www.facebook.com/p/Iglesia-La-Luz-Del-Mundo-Dur%C3%A1n-100083037106921/'),
    ],
  },
  {
    slug: 'ec-loja', name: 'Loja', locality: 'Loja',
    country_code: 'EC', region: 'Loja, Ecuador', time_zone: 'America/Guayaquil',
    point: geonames(3654667, -3.99313, -79.20422),
    evidence: [
      local('https://www.facebook.com/100075739489767/about/'),
      { name: 'Google Maps · Ficha pública en Avenida Pablo Palacio', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Loja+Ecuador' },
      { name: 'La Luz del Mundo Ecuador · Página nacional', url: 'https://www.facebook.com/LldmEcuador/' },
    ],
  },
  {
    slug: 'ec-los-rios-quevedo', name: 'Quevedo', locality: 'Quevedo',
    country_code: 'EC', region: 'Los Ríos, Ecuador', time_zone: 'America/Guayaquil',
    point: geonames(3652567, -1.02881, -79.46264),
    evidence: [
      local('https://www.facebook.com/people/La-luz-del-Mundo-Quevedo-Ecuador/61589056033479/'),
      { name: 'Google Maps · Ficha pública en Quevedo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Quevedo+Ecuador' },
      report('https://lldmnews.com/5136-2/'),
    ],
  },
  {
    slug: 'ec-tungurahua-ambato', name: 'Ambato', locality: 'Ambato',
    country_code: 'EC', region: 'Tungurahua, Ecuador', time_zone: 'America/Guayaquil',
    point: geonames(3660689, -1.24908, -78.61675),
    evidence: [
      { name: 'La Luz del Mundo Ecuador · Congregación de Ambato', url: 'https://www.facebook.com/LldmEcuador/videos/su-vida-es-testimonio-de-verdad/4455145307918840/' },
      { name: 'Google Maps · Ficha pública en Ambato', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ambato+Ecuador' },
    ],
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
    point: osm('way/404284013', 14.93572199, -91.10879927),
    evidence: [
      guatemalaReports,
      { name: 'Google Maps · Ficha pública en RN-15', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Chichicastenango&query_place_id=ChIJA2BlpCFRiYURjEM37FIfGYI' },
    ],
  },
  {
    slug: 'gt-quiche-chipaca', name: 'Chipacá', locality: 'Chipacá',
    country_code: 'GT', region: 'Quiché, Guatemala', time_zone: 'America/Guatemala',
    point: geonames(3598502, 14.91422, -91.06727),
    evidence: [
      guatemalaReports,
      { name: 'La Luz del Mundo Guatemala · Publicación de Chipacá Primero', url: 'https://www.facebook.com/reel/1370703037768757/' },
    ],
  },
  {
    slug: 'gt-zacapa-usumatlan-el-paraiso', name: 'Usumatlán · El Paraíso', locality: 'Usumatlán',
    country_code: 'GT', region: 'Zacapa, Guatemala', time_zone: 'America/Guatemala',
    reviewed_on: '2026-11-29',
    point: geonames(3588040, 14.94779, -89.77712),
    evidence: [guatemalaReports],
  },
  {
    slug: 'pa-bocas-la-barriada', name: 'Changuinola · La Barriada', locality: 'Changuinola',
    country_code: 'PA', region: 'Bocas del Toro, Panamá', time_zone: 'America/Panama',
    reviewed_on: '2026-11-29',
    point: geonames(3712560, 9.43, -82.52),
    evidence: [local('https://www.findglocal.com/PA/Bocas-del-Toro/241059946090254/LLDM-La-Barriada')],
  },
  {
    slug: 'pa-la-chorrera', name: 'La Chorrera', locality: 'La Chorrera',
    country_code: 'PA', region: 'Panamá Oeste, Panamá', time_zone: 'America/Panama',
    point: geonames(3707961, 8.87763, -79.78007),
    evidence: [
      { name: 'La Luz del Mundo · Inauguración del templo', url: 'https://lldm.org/inauguracion-de-nuevos-templos-en-la-luz-del-mundo/' },
      local('https://pa.near-place.com/iglesia-la-luz-del-mundo-la-chorrera-panama-avenida-tuis-martins-la-chorrera'),
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Chorrera+Panam%C3%A1' },
      { name: 'Página de la congregación', url: 'https://www.facebook.com/LLDMLaChorreraPanama/' },
    ],
  },
  {
    slug: 'pa-panama-tocumen', name: 'Ciudad de Panamá · Tocumen', locality: 'Tocumen',
    country_code: 'PA', region: 'Panamá, Panamá', time_zone: 'America/Panama',
    point: geonames(3700563, 9.08939, -79.3831),
    evidence: [
      report('https://lldmnews.com/2438-2/'),
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Tocumen+Panam%C3%A1' },
    ],
  },
  {
    slug: 'pe-arequipa-paucarpata', name: 'Arequipa · Paucarpata', locality: 'Paucarpata',
    country_code: 'PE', region: 'Arequipa, Perú', time_zone: 'America/Lima',
    point: osm('node/3481836981', -16.431956, -71.5035508, 'locality'),
    evidence: [local('https://www.findglocal.com/PE/Arequipa/111362571339853/Iglesia-La-Luz-del-Mundo-Arequipa')],
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-del-Mundo-Arequipa/100079039879641/',
  },
  {
    slug: 'pe-huaral', name: 'Huaral', locality: 'Huaral',
    country_code: 'PE', region: 'Lima, Perú', time_zone: 'America/Lima',
    point: geonames(3939285, -11.495, -77.20778),
    evidence: [report('https://lldmnews.com/2887-2/')],
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-del-Mundo-Huaral-Per%C3%BA/61553683142543/',
  },
  {
    slug: 'pe-lima', name: 'Lima · San Martín de Porres', locality: 'San Martín de Porres',
    country_code: 'PE', region: 'Lima, Perú', time_zone: 'America/Lima',
    point: osm('node/12362902515', -12.032819, -77.0617863),
    address: 'Avenida Perú 1505, San Martín de Porres, 15101 Lima',
    evidence: [
      { name: 'Firmania · Congregación de Lima', url: 'https://firmania.com.pe/lima/iglesia-la-luz-del-mundo-lima-51780' },
      { name: 'WorldOrgs · Directorio local', url: 'https://pe.worldorgs.com/catalogar/cercado-de-lima/iglesia/iglesia-la-luz-del-mundo-lima' },
      { name: 'Congregación de Lima · Dirección publicada', url: 'https://www.facebook.com/LaLuzdelMundoLima/about/' },
      { name: 'Ministerio de Justicia · Registro 059-2017-JUS/RER', url: 'https://www.gob.pe/institucion/minjus/normas-legales/1485177-92-2020-jus-dgjlr' },
    ],
  },
  {
    slug: 'pe-trujillo', name: 'Trujillo', locality: 'Trujillo',
    country_code: 'PE', region: 'La Libertad, Perú', time_zone: 'America/Lima',
    point: geonames(3691175, -8.11599, -79.02998),
    evidence: [
      {
        name: 'La Luz del Mundo Trujillo · Publicación de la congregación',
        url: 'https://www.facebook.com/100069787945989/videos/la-iglesia-la-luz-del-mundo-de-la-ciudad-de-trujillo-del-departamento-la-liberta/233779118873426/',
      },
    ],
  },
  {
    slug: 'pe-tumbes', name: 'Tumbes', locality: 'Tumbes',
    country_code: 'PE', region: 'Tumbes, Perú', time_zone: 'America/Lima',
    point: geonames(3691148, -3.55592, -80.44258),
    evidence: [local('https://www.facebook.com/lldmtumbes/posts/1641366203619672/')],
    facebook: 'https://www.facebook.com/lldmtumbes/',
  },
  {
    slug: 'py-nemby-la-lomita', name: 'Ñemby · La Lomita', locality: 'Ñemby',
    country_code: 'PY', region: 'Central, Paraguay', time_zone: 'America/Asuncion',
    point: geonames(3437665, -25.3949, -57.53574),
    evidence: [
      report('https://lldmnews.com/2196-2/'),
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Lomita+Paraguay' },
    ],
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
    evidence: [local('https://www.findglocal.com/SV/La-Libertad/126267130568540/Iglesia-La-Luz-Del-Mundo-Melara%2C-La-Libertad.-Oficial')],
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-Del-Mundo-Melara-La-Libertad-Oficial/61550967819584/',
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
    point: osm('way/764018997', 13.6574862, -89.187078),
    evidence: [local('https://www.facebook.com/100064651661109/about')],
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
    point: geonames(3646738, 10.48801, -66.87919),
    evidence: [
      { name: 'Página de la congregación', url: 'https://www.facebook.com/LaLuzDelMundoCaracasVenezuela/' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Caracas+Venezuela&query_place_id=ChIJicZJ7eleKowRkV9zBqLWK5o' },
      { name: 'Videos cortos de la congregación', url: 'https://www.facebook.com/LaLuzDelMundoCaracasVenezuela/reels/' },
    ],
  },
  {
    slug: 've-apure-la-victoria', name: 'La Victoria · Páez', locality: 'La Victoria',
    country_code: 'VE', region: 'Apure, Venezuela', time_zone: 'America/Caracas',
    point: geonames(3634939, 7.03985, -71.42788),
    evidence: [
      { name: 'La Luz del Mundo en Venezuela · Reportaje de La Victoria', url: 'https://www.facebook.com/LaLuzDelMundoenVenezuela/videos/la-fe-de-la-luz-del-mundo-reluce-en-la-adversidadtestimonio-de-la-hermana-mariso/1395476302448069/' },
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Victoria+P%C3%A1ez+Apure+Venezuela' },
    ],
  },
  {
    slug: 've-barinas', name: 'Barinas', locality: 'Barinas',
    country_code: 'VE', region: 'Barinas, Venezuela', time_zone: 'America/Caracas',
    point: geonames(3648546, 8.62064, -70.23105),
    evidence: [
      { name: 'Google Maps · Ficha pública en avenida La Ribereña', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+Barinas+Venezuela' },
    ],
  },
  {
    slug: 've-carabobo-valencia', name: 'Valencia', locality: 'Valencia',
    country_code: 'VE', region: 'Carabobo, Venezuela', time_zone: 'America/Caracas',
    point: geonames(3625549, 10.16153, -68.00044),
    evidence: [
      { name: 'Google Maps · Ficha pública de culto', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Columna+y+Apoyo+de+La+Verdad+Valencia+Carabobo+Venezuela' },
    ],
  },
  {
    slug: 've-falcon-coro', name: 'Coro', locality: 'Coro',
    country_code: 'VE', region: 'Falcón, Venezuela', time_zone: 'America/Caracas',
    point: geonames(3645213, 11.40769, -69.67822),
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
    point: geonames(3805673, 7.88963, -67.47181),
    evidence: [
      { name: 'La Luz del Mundo en Venezuela · Santa Convocación 2025', url: sanFernandoConvocation },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+San+Fernando+de+Apure+Venezuela&query_place_id=ChIJQ5syEDKHeI4R9BL-X2O2Joo' },
      { name: 'La Luz del Mundo · Reportaje de San Fernando', url: 'https://www.instagram.com/p/DKmpHEVsJyt/' },
    ],
    recordings: [{
      id: 've-san-fernando-convocation-recording',
      provider: 'facebook',
      kind: 'watch',
      url: sanFernandoConvocation,
      label: 'Grabación · Santa Convocación 2025',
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
