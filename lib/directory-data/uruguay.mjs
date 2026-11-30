const reviewedOn = '2026-11-30'
const montevideo = 'Montevideo, Uruguay'
const nationalPublisher = 'La Luz del Mundo · Uruguay'

function recording(id, videoId, label) {
  return { id, label, url: `https://www.facebook.com/reel/${videoId}/`, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn }
}

const floresSantaCena = recording('uy-general-flores-santa-cena-recording', '963317051522378', 'Grabación · Santa Cena 2023')
const floresGreeting = recording('uy-general-flores-greeting-recording', '605823507310606', 'Grabación · Saludo de General Flores')
const floresInvitation = recording('uy-general-flores-invitation-recording', '1211352869743257', 'Grabación · Invitación desde Montevideo')
const saraviaOutreach = recording('uy-aparicio-saravia-outreach-recording', '966123246266468', 'Extracto · Evangelización en Aparicio Saravia')
const paysanduFirstStone = recording('uy-paysandu-first-stone-recording', '2142041269945339', 'Grabación · Primera piedra en Paysandú')

export const uruguayCongregations = [
  {
    slug: 'uy-montevideo-general-flores', name: 'Montevideo · General Flores', locality: 'Montevideo', region: montevideo,
    address: 'Avenida General Flores 2580, Montevideo, Uruguay',
    latitude: -34.8802903, longitude: -56.1813568, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'OpenStreetMap · Avenida General Flores 2580', url: 'https://www.openstreetmap.org/node/945411975' },
      { name: 'Congregación de General Flores · Dirección publicada', url: 'https://www.facebook.com/LldmGeneralFloresMvd/about/' },
      { name: 'Google Maps · Ficha pública de General Flores', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Avenida+General+Flores+2580+Montevideo+Uruguay' },
      { name: 'Congregación de General Flores · Archivo', url: 'https://www.facebook.com/LldmGeneralFloresMvd/reels/' },
      { name: 'Congregación de General Flores · Santa Cena', url: floresSantaCena.url },
      { name: 'Congregación de General Flores · Saludo', url: floresGreeting.url },
      { name: 'Congregación de General Flores · Invitación', url: floresInvitation.url },
    ],
    destinations: [floresSantaCena, floresGreeting, floresInvitation],
  },
  {
    slug: 'uy-montevideo-aparicio-saravia', name: 'Montevideo · Aparicio Saravia', locality: 'Montevideo', region: montevideo,
    address: '5R8P+267, Montevideo, Uruguay',
    latitude: -34.8349432, longitude: -56.1645001, precision: 'street', position_attribution: 'osm',
    sources: [
      { name: 'OpenStreetMap · Templo en Aparicio Saravia', url: 'https://www.openstreetmap.org/way/457037126' },
      { name: 'Congregación de Aparicio Saravia · Información pública', url: 'https://www.facebook.com/100075741804439/about/' },
      { name: 'Google Maps · Ficha pública en Aparicio Saravia', url: 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Aparicio+Saravia+Juan+Acosta+Montevideo+Uruguay' },
      { name: 'La Luz del Mundo Uruguay · Evangelización', url: saraviaOutreach.url },
    ],
    destinations: [saraviaOutreach],
  },
  {
    slug: 'uy-paysandu', name: 'Paysandú', locality: 'Paysandú', region: 'Paysandú, Uruguay',
    latitude: -32.3171, longitude: -58.08072, precision: 'locality', position_attribution: 'geonames',
    sources: [
      { name: 'GeoNames · Punto de la localidad', url: 'https://www.geonames.org/3441243/' },
      { name: 'La Luz del Mundo Uruguay · Información pública', url: 'https://www.facebook.com/100064667320345/about/' },
      { name: 'La Luz del Mundo Uruguay · Primera piedra en Paysandú', url: paysanduFirstStone.url },
    ],
    destinations: [paysanduFirstStone],
  },
].map(church => ({
  ...church, country_code: 'UY', time_zone: 'America/Montevideo', reviewed_on: reviewedOn, schedules: [],
}))

export const uruguayBroadcasts = [
  {
    publisher: nationalPublisher,
    ...recording('lldm-uruguay-montevideo-baptism-excerpt', '1622040812363455', 'Extracto · Bautismos en Montevideo'),
  },
  {
    publisher: nationalPublisher,
    ...recording('lldm-uruguay-rivera-presentation-excerpt', '955698627025244', 'Extracto · Presentación · Departamento de Rivera'),
  },
]
