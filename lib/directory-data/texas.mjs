const regionalSite = 'https://www.lldmsat.org/'
const sites = [
  ['us-tx-buena-vista', 'San Antonio · Buena Vista', 'San Antonio', '2318 Buena Vista St', '78207', 29.42673, -98.52387, 'https://maps.app.goo.gl/puesEwBK3G3AckBg7',
    'https://www.facebook.com/people/La-Luz-Del-Mundo-San-Antonio-Tx-Buena-Vista/61565074842936/'],
  ['us-tx-kirby', 'Kirby', 'Kirby', '4932 Old Seguin Rd', '78219', 29.46431, -98.39602, 'https://maps.app.goo.gl/FiAqCvRv3YUtrWi5A'],
  ['us-tx-i10', 'San Antonio · I-10', 'San Antonio', '5710 W I-10 Access Rd', '78201', 29.48237, -98.52801, 'https://maps.app.goo.gl/NDzEhrmrhoBMUjHRA',
    'https://www.facebook.com/people/The-Light-of-The-World-San-Antonio/61569294639659/'],
]

export const texasCongregations = sites.map(([slug, name, locality, street, zip, latitude, longitude, mapUrl, facebook]) => ({
  slug, name, locality, country_code: 'US', region: 'Texas', latitude, longitude,
  address: `${street}, San Antonio, TX ${zip}`,
  time_zone: 'America/Chicago',
  precision: 'street',
  reviewed_on: '2026-11-30',
  sources: [
    { name: 'Directorio de iglesias en San Antonio', url: regionalSite },
    { name: 'Mapa enlazado por la congregación', url: mapUrl },
    {
      name: 'Geocodificador del Censo de EE. UU.',
      url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(`${street}, San Antonio, TX`)}&benchmark=Public_AR_Current&format=json`,
    },
  ],
  schedules: [],
  destinations: [
    { id: `${slug}-site`, provider: 'website', kind: 'official_site', url: regionalSite, label: 'Iglesias de San Antonio', state: 'unknown' },
    ...(facebook ? [{ id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown' }] : []),
  ],
}))
