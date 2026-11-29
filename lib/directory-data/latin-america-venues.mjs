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

const venues = [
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
    slug: 'gt-jumaytepeque', name: 'Jumaytepeque', locality: 'Jumaytepeque',
    country_code: 'GT', region: 'Santa Rosa, Guatemala', time_zone: 'America/Guatemala',
    point: geonames(3595090, 14.34676, -90.26171),
    facebook: 'https://www.facebook.com/people/Iglesia-La-Luz-Del-Mundo-Jumaytepeque/100071961697360/',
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
    reviewed_on: reviewedOn,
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
