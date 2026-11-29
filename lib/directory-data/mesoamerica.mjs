// Points represent populated places. Congregation-specific links were checked separately.
const locations = [
  ['gt-el-ahumado', 'El Ahumado', 'Santa Rosa, Guatemala', 'GT', 13.83008, -90.31073, 'America/Guatemala', 3597638,
    'https://www.facebook.com/lldmelahumado/'],
  ['gt-la-esperanza-quetzaltenango', 'La Esperanza · Quetzaltenango', 'Quetzaltenango, Guatemala', 'GT', 14.87169, -91.5614, 'America/Guatemala', 3594703,
    'https://www.facebook.com/p/La-Luz-Del-Mundo-En-Xela-Guatemala-100077655475015/'],
  ['gt-barberena', 'Barberena', 'Santa Rosa, Guatemala', 'GT', 14.30739, -90.36156, 'America/Guatemala', 3599582,
    'https://www.facebook.com/p/Iglesia-La-Luz-Del-MundoBarberenaGuatemala-100069342881611/'],
  ['bz-belize-city', 'Ciudad de Belice', 'Distrito de Belice', 'BZ', 17.49952, -88.19756, 'America/Belize', 3582677,
    'https://www.facebook.com/lldmbelice/'],
  ['bz-dangriga', 'Dangriga', 'Stann Creek, Belice', 'BZ', 16.9697, -88.23313, 'America/Belize', 3582228,
    'https://www.facebook.com/people/Iglesia-La-Luz-del-Mundo-Dangriga-Belize/100066769537130/'],
  ['do-hato-mayor-del-rey', 'Hato Mayor del Rey', 'República Dominicana', 'DO', 18.76575, -69.25579, 'America/Santo_Domingo', 3504765,
    'https://www.facebook.com/lldmhatomayor/'],
  ['mx-bc-tijuana', 'Tijuana', 'Baja California, México', 'MX', 32.5027, -117.00371, 'America/Tijuana', 3981609,
    null, 'https://www.lldmcentenario.org/la-congregacion-en-tijuana-se-reune-para-escuchar-la-palabra-de-dios/'],
]

export const mesoamericaCongregations = locations.map(([
  slug, name, region, country_code, latitude, longitude, time_zone, geoId, facebook, report,
]) => ({
  slug, name, locality: name.split(' · ')[0], region, country_code, latitude, longitude, time_zone,
  precision: 'locality',
  position_attribution: 'geonames',
  reviewed_on: '2026-11-30',
  sources: [
    facebook
      ? { name: 'Página pública de la congregación', url: facebook }
      : { name: 'Centenario · Reportaje de la congregación', url: report },
    { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${geoId}/` },
  ],
  schedules: [],
  destinations: facebook ? [{
    id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
  }] : [],
}))
