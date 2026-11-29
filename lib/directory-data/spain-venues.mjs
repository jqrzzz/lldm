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
    point: {
      latitude: 41.3954651, longitude: 2.1875953, precision: 'street', position_attribution: 'osm',
      source: listing('OpenStreetMap · Carrer dels Almogàvers', 'https://www.openstreetmap.org/node/12244684800'),
    },
    evidence: [
      catalonia(2667),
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
  'es-madrid': {
    facebook: 'https://www.facebook.com/MadridLLDM/videos/',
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
    evidence: [
      catalonia(3236),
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
}

export const additionalSpainCongregations = [
  {
    slug: 'es-fuengirola', name: 'Fuengirola', locality: 'Fuengirola', region: 'Andalucía',
    latitude: 36.53998, longitude: -4.62473, precision: 'locality', position_attribution: 'geonames',
    country_code: 'ES', time_zone: 'Europe/Madrid', reviewed_on: '2026-11-29',
    sources: [
      listing('Publicaciones de la congregación · Fuengirola', 'https://www.findglocal.com/ES/Fuengirola/1918255054928432/Iglesia-La-Luz-del-Mundo-en-M%C3%A1laga'),
      listing('Facebook de la congregación', 'https://www.facebook.com/lldmmalaga/videos/'),
      listing('GeoNames · Punto de la localidad', 'https://www.geonames.org/2517595/'),
    ],
    schedules: [],
    destinations: [{
      id: 'es-fuengirola-facebook', provider: 'facebook', kind: 'channel',
      url: 'https://www.facebook.com/lldmmalaga/videos/', state: 'unknown',
    }],
  },
]
