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
const guatemalaReports = {
  name: 'La Luz del Mundo Guatemala · Publicaciones de congregaciones',
  url: 'https://www.findglocal.com/GT/Guatemala-City/114034992130605/La-Luz-del-Mundo-en-Guatemala',
}

const venues = [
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
    reviewed_on: '2026-11-29',
    point: geonames(3451190, -22.90642, -43.18223),
    evidence: [
      { name: 'A Luz do Mundo Brasil · Publicación de la iglesia', url: 'https://www.facebook.com/aluzdomundobrasil/videos/a-igreja-a-luz-do-mundo-no-brasil-parabeniza-ao-ap%C3%B3stolo-de-jesus-cristo-naas%C3%B3n-/239866197556642/' },
      local('https://www.facebook.com/igrejaaluzdomundobrasil/'),
    ],
    facebook: 'https://www.facebook.com/aluzdomundobrasil/',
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
    slug: 'co-dosquebradas', name: 'Dosquebradas', locality: 'Dosquebradas',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    point: geonames(3685095, 4.83659, -75.66926),
    evidence: [
      local('https://co.todosnegocios.com/iglesia-la-luz-del-mundo-dosquebradas-6-3158047'),
      report('https://lldmnews.com/bendicion-se-derrama-en-colombia-se-realizan-bautismos-en-dosquebradas-risaralda/'),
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
    slug: 'co-pereira-alfonso-lopez', name: 'Pereira · Alfonso López', locality: 'Pereira',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    point: geonames(3672486, 4.81428, -75.69488),
    evidence: [local('https://www.findglocal.com/CO/Pereira/101689392708491/La-Luz-del-Mundo-Alfonso-Lopez-Pereira')],
  },
  {
    slug: 'co-pereira-villa-santana', name: 'Pereira · Villa Santana', locality: 'Pereira',
    country_code: 'CO', region: 'Risaralda, Colombia', time_zone: 'America/Bogota',
    point: geonames(3672486, 4.81428, -75.69488),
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
    slug: 'cr-cartago', name: 'Cartago · Occidental', locality: 'Cartago',
    country_code: 'CR', region: 'Cartago, Costa Rica', time_zone: 'America/Costa_Rica',
    point: osm('way/217908823', 9.86845451, -83.93262808),
    evidence: [local('https://poidata.io/brand-report/iglesia-la-luz-del-mundo/costa-rica/cartago-province')],
  },
  {
    slug: 'cr-heredia-san-rafael', name: 'Heredia · San Rafael', locality: 'San Rafael',
    country_code: 'CR', region: 'Heredia, Costa Rica', time_zone: 'America/Costa_Rica',
    point: osm('way/389222270', 10.00953674, -84.11689141),
    facebook: 'https://www.facebook.com/lldmherediacr/',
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
    evidence: [local('https://puntofe.com/iglesia/igleisa-la-luz-del-mundo-matina-28364')],
  },
  {
    slug: 'cr-portegolpe', name: 'Portegolpe', locality: 'Portegolpe',
    country_code: 'CR', region: 'Guanacaste, Costa Rica', time_zone: 'America/Costa_Rica',
    point: geonames(3622310, 10.34511, -85.73394),
    evidence: [local('https://www.findglocal.com/CR/Tempate/909738639206620/Iglesia-La-Luz-del-Mundo-Portegolpe%2C-Guanacaste%2C-Costa-Rica')],
  },
  {
    slug: 'cr-quepos-savegre', name: 'Quepos · Savegre', locality: 'Savegre',
    country_code: 'CR', region: 'Puntarenas, Costa Rica', time_zone: 'America/Costa_Rica',
    point: osm('way/395904010', 9.35056, -83.97943, 'locality'),
    evidence: [local('https://infoguia.co.cr/is.asp?emp=iglesia-la-luz-del-mundo-puntarenas&clte=10017452&e=7')],
  },
  {
    slug: 'do-villa-duarte', name: 'Santo Domingo Este · Villa Duarte', locality: 'Villa Duarte',
    country_code: 'DO', region: 'Santo Domingo, República Dominicana', time_zone: 'America/Santo_Domingo',
    point: geonames(3491944, 18.4805, -69.87685),
    facebook: 'https://www.facebook.com/lldmvilladuarte/',
  },
  {
    slug: 'ec-tungurahua-ambato', name: 'Ambato', locality: 'Ambato',
    country_code: 'EC', region: 'Tungurahua, Ecuador', time_zone: 'America/Guayaquil',
    reviewed_on: '2026-11-29',
    point: geonames(3660689, -1.24908, -78.61675),
    evidence: [
      { name: 'La Luz del Mundo Ecuador · Congregación de Ambato', url: 'https://www.facebook.com/LldmEcuador/videos/su-vida-es-testimonio-de-verdad/4455145307918840/' },
    ],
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
    reviewed_on: '2026-11-29',
    point: geonames(3595803, 14.30097, -90.78816),
    evidence: [local('https://www.findglocal.com/GT/Escuintla/1537561663180907/LLDM-Escuintla')],
  },
  {
    slug: 'gt-jumaytepeque', name: 'Jumaytepeque', locality: 'Jumaytepeque',
    country_code: 'GT', region: 'Santa Rosa, Guatemala', time_zone: 'America/Guatemala',
    point: geonames(3595090, 14.34676, -90.26171),
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-Del-Mundo-Jumaytepeque/100071961697360/',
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
    reviewed_on: '2026-11-29',
    point: geonames(3598655, 14.94333, -91.11116),
    evidence: [guatemalaReports],
  },
  {
    slug: 'gt-quiche-chipaca', name: 'Chipacá', locality: 'Chipacá',
    country_code: 'GT', region: 'Quiché, Guatemala', time_zone: 'America/Guatemala',
    reviewed_on: '2026-11-29',
    point: geonames(3598502, 14.91422, -91.06727),
    evidence: [guatemalaReports],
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
    ],
    facebook: 'https://www.facebook.com/LLDMLaChorreraPanama/',
  },
  {
    slug: 'sv-san-juan-opico-versalles', name: 'San Juan Opico · Ciudad Versalles', locality: 'San Juan Opico',
    country_code: 'SV', region: 'La Libertad, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('way/1094029475', 13.79154613, -89.3590733),
    evidence: [mapView(1094029475)],
  },
  {
    slug: 'sv-sonsonate', name: 'Sonsonate', locality: 'Sonsonate',
    country_code: 'SV', region: 'Sonsonate, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('way/397528815', 13.7147555, -89.72781454),
    evidence: [localitySource(3583102)],
  },
  {
    slug: 'sv-soyapango', name: 'Soyapango', locality: 'Soyapango',
    country_code: 'SV', region: 'San Salvador, El Salvador', time_zone: 'America/El_Salvador',
    point: osm('way/1122691043', 13.70617865, -89.14740285),
    evidence: [localitySource(3583096)],
  },
]

export const latinAmericaCongregations = venues.map(({ point, evidence = [], facebook, ...venue }) => {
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
    destinations: facebook ? [{
      id: `${venue.slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
    }] : [],
  }
})
