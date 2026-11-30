const catalonia = id => ({
  name: `Generalitat de Catalunya · Centres de culte 2024 · ${id}`,
  url: `https://analisi.transparenciacatalunya.cat/resource/fmpi-m3ni.json?id_entitat=${id}&any=2024`,
})

const listing = (name, url) => ({ name, url })

function cartoCiudadPoint(query, latitude, longitude) {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'cartociudad',
    source: {
      name: 'CartoCiudad 2026 · CC BY 4.0 · IGN y colaboradores',
      url: `https://www.cartociudad.es/geocoder/api/geocoder/candidates?q=${encodeURIComponent(query)}`,
    },
  }
}

function osmStreetPoint(id, latitude, longitude, street) {
  return {
    latitude, longitude, precision: 'street', position_attribution: 'osm',
    source: listing(`OpenStreetMap · ${street}`, `https://www.openstreetmap.org/way/${id}`),
  }
}

export const spainVenueReviews = {
  'es-alcantarilla': {
    address: 'Calle Buenavista 7, 30820 Alcantarilla',
    point: cartoCiudadPoint('Calle Buenavista 7, Alcantarilla', 37.96630365, -1.21847247),
    evidence: [
      listing('Cylex · Alcantarilla', 'https://www.cylex.es/alcantarilla-murcia/la-luz-del-mundo-13915523.html'),
      listing('Opiniones · Alcantarilla', 'https://esopiniones.com/murcia/iglesia-la-luz-del-mundo-1038942'),
    ],
  },
  'es-arrecife-lanzarote': {
    address: 'Calle Doctor Gómez Ulla 78, 35500 Arrecife',
    point: cartoCiudadPoint('Calle Doctor Gómez Ulla 78, Arrecife', 28.96657856, -13.54824535),
    facebook: 'https://www.facebook.com/lldmlanzarote/videos/',
    evidence: [
      listing('Cylex · Arrecife', 'https://www.cylex.es/arrecife/iglesia-la-luz-del-mundo-en-lanzarote-13508740.html'),
      listing('Directorio local · Arrecife', 'https://iglesiasparroquiales.com/islas-canarias/las-palmas/arrecife/iglesia-la-luz-del-mundo-3/'),
    ],
  },
  'es-barcelona': {
    // The map and the congregation page agree on the block. The door number differs.
    reviewed_on: '2026-11-30',
    point: {
      latitude: 41.3954651, longitude: 2.1875953, precision: 'street', position_attribution: 'osm',
      source: listing('OpenStreetMap · Carrer dels Almogàvers', 'https://www.openstreetmap.org/node/12244684800'),
    },
    evidence: [
      catalonia(2667),
      listing('Google Maps · Carrer dels Almogàvers', 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Carrer+dels+Almog%C3%A0vers+Barcelona+Espa%C3%B1a'),
      listing('Publicaciones de la congregación · Barcelona', 'https://www.findglocal.com/ES/Barcelona/169771826807542/La-Luz-del-Mundo-Barcelona'),
    ],
  },
  'es-bilbao': {
    address: 'Aita Larramendi Kalea 3, 48012 Bilbao',
    point: cartoCiudadPoint('Calle Aita Larramendi 3, Bilbao', 43.253995, -2.943603),
    facebook: 'https://www.facebook.com/LaLuzDelMundoBilbao/videos/',
    evidence: [
      listing('Publicaciones de la congregación · Bilbao', 'https://www.findglocal.com/ES/Bilbao/426960504024915/La-Luz-Del-Mundo-en-Bilbao%2C-Espa%C3%B1a.'),
      listing('TodosBiz · Bilbao', 'https://www.todosbiz.es/la-luz-del-mundo-bilbao-944-43-94-41'),
    ],
  },
  'es-getafe': {
    address: 'Calle Cedra 35, 28903 Getafe',
    reviewed_on: '2026-11-30',
    point: osmStreetPoint(28094756, 40.3233723, -3.7238323, 'Calle Cedra'),
    evidence: [
      listing('Directorio local · Getafe', 'https://horariosrezo.es/iglesia/iglesia-la-luz-del-mundo/'),
      listing('Google Maps · Ficha pública en Getafe', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Madrid+Espa%C3%B1a'),
    ],
  },
  'es-madrid': {
    name: 'Madrid · Centro',
    address: 'Paseo de Santa María de la Cabeza 75, 28045 Madrid',
    reviewed_on: '2026-11-30',
    point: cartoCiudadPoint('Paseo de Santa María de la Cabeza 75, Madrid', 40.39864001, -3.70113574),
    facebook: 'https://www.facebook.com/MadridLLDM/videos/',
    recordings: [{
      id: 'es-madrid-dominical-recording', provider: 'facebook', kind: 'watch',
      label: 'Grabación · Escuela dominical',
      url: 'https://www.facebook.com/MadridLLDM/videos/dominical-en-madrid-centro-donde-somos-invitados-para-alabar-a-dios-y-escuchar-s/2819809195021096/',
      state: 'ended', reviewed_on: '2026-11-30',
    }],
    evidence: [
      listing('Cylex · Paseo de Santa María de la Cabeza', 'https://www.cylex.es/madrid/la-luz-del-mundo-12989554.html'),
      listing('Google Maps · Ficha pública en Arganzuela', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Madrid+Espa%C3%B1a'),
    ],
  },
  'es-reus': {
    address: 'Carrer del Camí Vell de Salou 43, 43205 Reus',
    point: cartoCiudadPoint('Cami Vell de Salou 43, Reus', 41.13149006, 1.12017741),
    evidence: [
      catalonia(3237),
      listing('Publicaciones de la congregación · Reus', 'https://www.findglocal.com/ES/Reus/167707093091030/La-luz-del-mundo-Reus%2C-Espa%C3%B1a'),
      listing('Directorio local · Reus', 'https://horariosrezo.es/iglesia/iglesia-del-dios-vivo-columna-y-apoyo-de-la-verdad-la-luz-del-mundo/'),
    ],
  },
  'es-sant-andreu-de-la-barca': {
    address: 'Carretera de Barcelona 56, 08740 Sant Andreu de la Barca',
    reviewed_on: '2026-11-30',
    point: osmStreetPoint(556489129, 41.4475658, 1.9752813, 'Carretera de Barcelona'),
    evidence: [
      catalonia(3236),
      listing('Google Maps · Carretera de Barcelona', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Carretera+de+Barcelona+56+Sant+Andreu+de+la+Barca'),
      listing('QDQ · Sant Andreu de la Barca', 'https://www.qdq.com/iglesia-cristiana-la-luz-del-mundo-917446'),
      listing('Archivo España · Sant Andreu de la Barca', 'https://www.archivoespana.com/casa-de-orgacion-la-luz-del-mundo'),
    ],
  },
  'es-sevilla': {
    address: 'Calle Posadas 75, 41006 Sevilla',
    point: cartoCiudadPoint('Calle Posadas 75, Sevilla', 37.37725217, -5.93803004),
    facebook: 'https://www.facebook.com/laluzdelmundosevilla/videos/',
    evidence: [
      listing('Publicaciones de la congregación · Sevilla', 'https://www.findglocal.com/ES/Seville/1017763691621863/La-Luz-del-Mundo-Sevilla'),
      listing('Directorio local · Sevilla', 'https://iglesiacercademi.com/sevilla/iglesia-la-luz-del-mundo-sevilla/'),
    ],
  },
  'es-sevilla-san-jeronimo': {
    address: 'Calle Mejillón 16, 41015 Sevilla',
    point: cartoCiudadPoint('Calle Mejillón 16, Sevilla', 37.42539465, -5.98326523),
    facebook: 'https://www.facebook.com/people/La-Luz-del-Mundo-Sevilla-San-Jer%C3%B3nimo/100088682599226/',
    evidence: [
      listing('Publicaciones de la congregación · San Jerónimo', 'https://www.findglocal.com/ES/Seville/102430312734619/La-Luz-del-Mundo-Sevilla-San-Jer%C3%B3nimo'),
    ],
  },
  'es-zaragoza': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Zaragoza+Espa%C3%B1a')],
  },
  'es-valladolid': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Valladolid+Espa%C3%B1a')],
  },
  'es-parla': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Parla+Madrid+Espa%C3%B1a')],
  },
  'es-torrejon-de-ardoz': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Torrej%C3%B3n+de+Ardoz+Espa%C3%B1a')],
  },
  'es-alicante': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Alicante+Espa%C3%B1a')],
  },
  'es-castellon-de-la-plana': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Castell%C3%B3n+de+la+Plana+Espa%C3%B1a')],
  },
  'es-almeria': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Almer%C3%ADa+Espa%C3%B1a')],
  },
  'es-salamanca': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Salamanca+Espa%C3%B1a')],
  },
  'es-vigo': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Vigo+Espa%C3%B1a')],
  },
  'es-lorca': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Lorca+Murcia+Espa%C3%B1a')],
  },
  'es-valencia-la-zaidia': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+La+Sa%C3%AFdia+Valencia+Espa%C3%B1a')],
  },
}

export const additionalSpainCongregations = [
  {
    slug: 'es-fuengirola', name: 'Fuengirola', locality: 'Fuengirola', region: 'Andalucía',
    latitude: 36.53998, longitude: -4.62473, precision: 'locality', position_attribution: 'geonames',
    country_code: 'ES', time_zone: 'Europe/Madrid', reviewed_on: '2026-11-30',
    sources: [
      listing('Publicaciones de la congregación · Fuengirola', 'https://www.findglocal.com/ES/Fuengirola/1918255054928432/Iglesia-La-Luz-del-Mundo-en-M%C3%A1laga'),
      listing('Facebook de la congregación', 'https://www.facebook.com/lldmmalaga/videos/'),
      listing('Google Maps · Calle Núñez Balboa', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Fuengirola+M%C3%A1laga+Espa%C3%B1a'),
      listing('GeoNames · Punto de la localidad', 'https://www.geonames.org/2517595/'),
    ],
    schedules: [],
    destinations: [{
      id: 'es-fuengirola-facebook', provider: 'facebook', kind: 'channel',
      url: 'https://www.facebook.com/lldmmalaga/videos/', state: 'unknown',
    }],
  },
]
