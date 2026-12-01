const catalonia = id => ({
  name: `Generalitat de Catalunya · Centres de culte 2024 · ${id}`,
  url: `https://analisi.transparenciacatalunya.cat/resource/fmpi-m3ni.json?id_entitat=${id}&any=2024`,
})

const listing = (name, url) => ({ name, url })
const reviewedOn = '2026-11-30'

function worshipProfile(place) {
  return listing('Google Maps · Ficha pública de la congregación',
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Iglesia La Luz del Mundo ${place} España`)}`)
}

function recording(id, label, url) {
  return { id, label, url, kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: reviewedOn }
}

const gijonArrival = recording('es-gijon-meeting-place-recording', 'Grabación · Llegada al lugar de reunión',
  'https://www.facebook.com/lldmgijon/videos/gij%C3%B3n/954343086995175/')
const lanzaroteRecording = recording('es-arrecife-lanzarote-recording', 'Grabación · Lanzarote',
  'https://www.facebook.com/reel/896763096063001/')
const barcelonaMayGreeting = recording('es-barcelona-may-2024-greeting-recording', 'Grabación · Saludo del 7 may. 2024',
  'https://www.facebook.com/100067049705782/videos/07-de-mayo-del-2024-barcelona-espa%C3%B1a-la-iglesia-de-este-lugar-unidos-por-la-fe-f/758436916487507/')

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
    reviewed_on: reviewedOn,
    facebook: 'https://www.facebook.com/lldmlanzarote/videos/',
    recordings: [lanzaroteRecording],
    evidence: [
      worshipProfile('Calle Doctor Gómez Ulla 78 Arrecife Lanzarote'),
      listing('Cylex · Arrecife', 'https://www.cylex.es/arrecife/iglesia-la-luz-del-mundo-en-lanzarote-13508740.html'),
      listing('Directorio local · Arrecife', 'https://iglesiasparroquiales.com/islas-canarias/las-palmas/arrecife/iglesia-la-luz-del-mundo-3/'),
      listing('Congregación de Lanzarote · Grabación', lanzaroteRecording.url),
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
      listing('Congregación de Barcelona · Saludo del 7 may. 2024', barcelonaMayGreeting.url),
    ],
    recordings: [barcelonaMayGreeting],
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
  'es-cordoba': {
    address: 'V6M4+XF, Córdoba, España',
    reviewed_on: reviewedOn,
    point: osmStreetPoint(29976481, 37.88494015, -4.79387065, 'Calle de Julio Pellicer'),
    evidence: [
      listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Calle+Julio+Pellicer+5+C%C3%B3rdoba&query_place_id=ChIJ8QoAr2bfbA0RPII26j5bBlQ'),
    ],
  },
  'es-el-ejido': {
    address: 'Calle Semillero 9, 04700 El Ejido',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Semillero 9, El Ejido', 36.76953247820494, -2.825689077464584),
    evidence: [
      listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Calle+Semillero+9+El+Ejido&query_place_id=ChIJqwu3hiJDcA0RjP5qXui23FI'),
      listing('OpenStreetMap · Calle Semillero', 'https://www.openstreetmap.org/way/185991585'),
    ],
  },
  'es-getafe': {
    address: 'Calle Cedra 35, 28903 Getafe',
    reviewed_on: '2026-11-30',
    point: osmStreetPoint(28094756, 40.3233723, -3.7238323, 'Calle Cedra'),
    evidence: [
      listing('Directorio local · Getafe', 'https://horariosrezo.es/iglesia/iglesia-la-luz-del-mundo/'),
      listing('Google Maps · Ficha pública en Getafe', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Madrid+Espa%C3%B1a'),
      listing('Observatorio del Pluralismo Religioso · Getafe', 'https://observatorioreligion.es/lugar/iglesia-evangelica-la-luz-del-mundo-getafe/'),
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
    address: 'Calle del Padre Manjón 17, 50010 Zaragoza',
    reviewed_on: reviewedOn,
    point: osmStreetPoint(477124404, 41.6529450, -0.9029635, 'Calle del Padre Manjón'),
    evidence: [worshipProfile('Zaragoza')],
  },
  'es-valladolid': {
    address: 'Calle de Linares 38, 47010 Valladolid',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle de Linares 38, Valladolid', 41.6628149117538, -4.72264241483816),
    evidence: [worshipProfile('Valladolid')],
  },
  'es-parla': {
    address: 'Calle Valladolid 1, 28982 Parla',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Valladolid 1, Parla', 40.24233996618097, -3.764980911859898),
    evidence: [
      worshipProfile('Parla Madrid'),
      listing('Observatorio del Pluralismo Religioso · Parla', 'https://observatorioreligion.es/lugar/iglesia-la-luz-del-mundo-parla/'),
    ],
  },
  'es-torrejon-de-ardoz': {
    address: 'Calle Belgrado 2, 28850 Torrejón de Ardoz',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Belgrado 2, Torrejón de Ardoz', 40.46089590913714, -3.4742555466006215),
    evidence: [worshipProfile('Torrejón de Ardoz')],
  },
  'es-alicante': {
    address: 'Calle Proción 17, 03006 Alicante',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Proción 17, Alicante', 38.344893916571245, -0.5090245155368833),
    evidence: [worshipProfile('Alicante')],
  },
  'es-castellon-de-la-plana': {
    address: 'Carrer Ciscar 24, 12003 Castelló de la Plana',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Carrer Ciscar 24, Castelló de la Plana', 39.981904638568366, -0.03259774927694307),
    evidence: [worshipProfile('Castellón de la Plana')],
  },
  'es-almeria': {
    address: 'Carretera de Níjar 36, Los Molinos, 04006 Almería',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Carretera de Níjar 36, Almería', 36.84537787999554, -2.4512106100000186),
    evidence: [
      worshipProfile('Almería'),
      listing('Observatorio del Pluralismo Religioso · Almería', 'https://observatorioreligion.es/lugar/iglesia-la-luz-del-mundo-almeria/'),
    ],
  },
  'es-salamanca': {
    address: 'Calle Núñez de Balboa 17, 37004 Salamanca',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Núñez de Balboa 17, Salamanca', 40.97160521761913, -5.6550818729609045),
    evidence: [worshipProfile('Salamanca')],
  },
  'es-vigo': {
    reviewed_on: '2026-11-30',
    evidence: [listing('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Vigo+Espa%C3%B1a')],
  },
  'es-lorca': {
    address: 'M79X+Q5, Lorca, Murcia, España',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Pérez Casas 26, Lorca', 37.669538556252164, -1.7020241318280287),
    evidence: [worshipProfile('Lorca Murcia')],
  },
  'es-valencia': {
    name: 'Valencia · Centro',
    address: 'Carrer del Puigcampana 19, 46013 València',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Carrer del Puigcampana 19, València', 39.45536075212171, -0.3701082534847933),
    evidence: [
      listing('Google Maps · Iglesia Centro de Valencia', 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Iglesia+Centro+Valencia&query_place_id=ChIJN1d0AVxJYA0R4VoSdc5YoBI'),
    ],
  },
  'es-valencia-la-zaidia': {
    address: 'Camí de Montcada 37, 46009 València',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Camí de Montcada 37, València', 39.49000994008932, -0.3781808792261352),
    evidence: [worshipProfile('La Saïdia Valencia')],
  },
  'es-valdemoro': {
    address: 'Calle de Federico Marín 19, 28341 Valdemoro',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Federico Marín 19, Valdemoro', 40.190969299858544, -3.674194425392995),
    evidence: [
      worshipProfile('Valdemoro Madrid'),
      listing('Publicaciones de la congregación · Valdemoro', 'https://www.findglocal.com/ES/Valdemoro/810681135937487/La-Luz-del-mundo-en-Valdemoro'),
      listing('Cylex · Valdemoro', 'https://www.cylex.es/valdemoro/la-luz-del-mundo-14106876.html'),
    ],
  },
  'es-denia': {
    address: 'Passeig del Saladar 85, 03700 Dénia',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Passeig del Saladar 85, Dénia', 38.839302935103326, 0.1108060084484624),
    evidence: [
      worshipProfile('Dénia Alicante'),
      listing('Página de la congregación · Dénia', 'https://www.facebook.com/Denia2017alicante/'),
    ],
  },
  'es-gijon': {
    address: 'Calle de Álava 13, 33210 Gijón',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Álava 13, Gijón', 43.52739636287748, -5.673444948204699),
    evidence: [
      worshipProfile('Gijón Asturias'),
      listing('Publicaciones de la congregación · Gijón', 'https://www.findglocal.com/ES/Gij%C3%B3n/119307754817063/Iglesia-La-Luz-del-Mundo-Gij%C3%B3n'),
      listing('Congregación de Gijón · Lugar de reunión', gijonArrival.url),
    ],
    recordings: [gijonArrival],
  },
  'es-palma-de-mallorca': {
    address: 'Carrer de Julián Gayarre 7, 07004 Palma',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Carrer de Julián Gayarre 7, Palma', 39.58562742633573, 2.6641398616948972),
    evidence: [
      listing('Google Maps · Ficha pública en Palma', 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Carrer+Juli%C3%A1n+Gayarre+Palma&query_place_id=ChIJK_cJFLeTlxIRH-Wmw7fbYj8'),
      listing('OpenStreetMap · Número 7 de Julián Gayarre', 'https://www.openstreetmap.org/node/11138861744'),
      listing('Página de la congregación · Mallorca', 'https://www.facebook.com/lldmMallorca/'),
    ],
  },
  'es-pamplona': {
    name: 'Pamplona · Berriozar',
    locality: 'Berriozar',
    address: 'Calle Lekoartea 11, 31013 Berriozar',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Lekoartea 11, Berriozar', 42.83719588341138, -1.6760705417789938),
    evidence: [
      worshipProfile('Pamplona Navarra'),
      listing('Google Maps · Sede actual en Berriozar', 'https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Berriozar&query_place_id=ChIJY_QIqliNUA0RKmsBtWQsM7A'),
    ],
  },
  'es-santander': {
    name: 'Santander · Guarnizo',
    locality: 'Guarnizo',
    address: 'C524+6H, Guarnizo, El Astillero, España',
    reviewed_on: reviewedOn,
    point: osmStreetPoint(32080936, 43.40072898, -3.84375227, 'Polígono Industrial de Guarnizo'),
    evidence: [worshipProfile('Santander')],
  },
  'es-granada': {
    address: 'Calle Ziríes 1, 18005 Granada',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Ziríes 1, Granada', 37.167486598769905, -3.6002513873487065),
    evidence: [worshipProfile('Calle Ziríes 1 Granada')],
  },
  'es-motril': {
    address: 'Calle Santísimo 27, 18600 Motril',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Santísimo 27, Motril', 36.747853584133054, -3.514673067318726),
    evidence: [worshipProfile('Calle Santísimo 27 Motril')],
  },
  'es-tordesillas': {
    address: 'Calle Las Flores 35, 47100 Tordesillas',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Las Flores 35, Tordesillas', 41.500587007040764, -5.007271023135087),
    evidence: [worshipProfile('Calle Las Flores 35 Tordesillas')],
  },
  'es-vitoria-gasteiz': {
    address: 'Helsinki Kalea 8, 01002 Vitoria-Gasteiz',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Helsinki 8, Vitoria-Gasteiz', 42.85663300093138, -2.652432000000053),
    evidence: [worshipProfile('Helsinki Kalea 8 Vitoria-Gasteiz')],
  },
  'es-cuenca': {
    address: 'Calle Julio Larrañaga 5, 16004 Cuenca',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Julio Larrañaga 5, Cuenca', 40.06755666662217, -2.1344085450223087),
    evidence: [worshipProfile('Calle Julio Larrañaga 5 Cuenca')],
  },
  'es-badajoz': {
    address: 'Camino de Madre Vieja 29, 06006 Badajoz',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Camino de Madre Vieja 29, Badajoz', 38.88034741901416, -6.993487755937768),
    evidence: [worshipProfile('Camino de Madre Vieja 29 Badajoz')],
  },
  'es-alcazar-de-san-juan': {
    address: 'Calle Recreo 55, 13600 Alcázar de San Juan',
    reviewed_on: reviewedOn,
    point: cartoCiudadPoint('Calle Recreo 55, Alcázar de San Juan', 39.38664778058933, -3.2037711260266732),
    evidence: [worshipProfile('Calle Recreo 55 Alcázar de San Juan')],
  },
  'es-tarancon': {
    address: '2X5V+VG, Tarancón, Cuenca, España',
    reviewed_on: reviewedOn,
    point: osmStreetPoint(298656732, 40.00969207, -3.0060854, 'Avenida del Rey Juan Carlos I'),
    evidence: [worshipProfile('Tarancón Cuenca')],
  },
  'es-puerto-de-sagunto': {
    address: 'MQ68+XX, Port de Sagunt, España',
    reviewed_on: reviewedOn,
    point: osmStreetPoint(78152493, 39.66241515, -0.23252625, "Carrer de l'Alacantí"),
    evidence: [worshipProfile('Puerto de Sagunto')],
  },
  'es-bullas': {
    address: '28RG+H6, Bullas, Murcia, España',
    reviewed_on: reviewedOn,
    point: osmStreetPoint(180368899, 38.04150161, -1.67452704, 'Calle Juan Soler Porras'),
    evidence: [worshipProfile('Bullas Murcia')],
  },
}

const tenerifeBroadcasts = [
  recording('lldm-spain-tenerife-september-recording', 'Grabación · 28 sep. 2026',
    'https://www.facebook.com/100065016453471/videos/lldm/1459910949398978/'),
  recording('lldm-spain-tenerife-santa-cena-recording', 'Grabación · Santa Cena 2026',
    'https://www.facebook.com/100065016453471/videos/santa-cena-2026/877613348558408/'),
  recording('lldm-spain-tenerife-outreach-recording', 'Grabación · Jornada de evangelización',
    'https://www.facebook.com/100065016453471/videos/jornada-de-evangelizaci%C3%B3n/1439737737950270/'),
  recording('lldm-spain-tenerife-june-2024-service-recording', 'Grabación · Alabanzas del 9 jun. 2024',
    'https://www.facebook.com/100065016453471/videos/9-de-junio-de-2024servicio-especial-de-alabanzasbendice-alma-m%C3%ADa-a-jehov%C3%A1-y-bend/493860529755431/'),
  recording('lldm-spain-tenerife-august-2026-welcome-recording', 'Grabación · Bienvenida a la Santa Convocación',
    'https://www.facebook.com/100065016453471/videos/la-luz-del-mundo-tenerife-desde-las-islas-canarias-unidos-a-la-bienvenida-de-est/882262344677597/'),
].map(link => ({ ...link, publisher: 'La Luz del Mundo · Tenerife' }))

export const spainBroadcasts = [
  ...tenerifeBroadcasts,
  {
    publisher: 'La Luz del Mundo · Jurisdicción de África',
    ...recording('lldm-spain-alcantarilla-outreach-choir-recording', 'Grabación · Coro en Alcantarilla',
      'https://www.facebook.com/100094155125118/videos/24394025343623576/'),
  },
  {
    publisher: 'La Luz del Mundo · Jurisdicción de África',
    ...recording('lldm-spain-alcantarilla-regional-rehearsal-recording', 'Grabación · Ensayo regional en Alcantarilla',
      'https://www.facebook.com/reel/1541818116956265/'),
  },
]

export const additionalSpainCongregations = [
  {
    slug: 'es-fuengirola', name: 'Fuengirola', locality: 'Fuengirola', region: 'Andalucía',
    address: 'G9RF+65, Fuengirola, España',
    latitude: 36.54057408, longitude: -4.62708918, precision: 'street', position_attribution: 'osm',
    country_code: 'ES', time_zone: 'Europe/Madrid', reviewed_on: '2026-11-30',
    sources: [
      listing('Publicaciones de la congregación · Fuengirola', 'https://www.findglocal.com/ES/Fuengirola/1918255054928432/Iglesia-La-Luz-del-Mundo-en-M%C3%A1laga'),
      listing('Facebook de la congregación', 'https://www.facebook.com/lldmmalaga/videos/'),
      listing('Google Maps · Calle Núñez Balboa', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Fuengirola+M%C3%A1laga+Espa%C3%B1a'),
      listing('OpenStreetMap · Calle Núñez de Balboa', 'https://www.openstreetmap.org/way/165844846'),
    ],
    schedules: [],
    destinations: [{
      id: 'es-fuengirola-facebook', provider: 'facebook', kind: 'channel',
      url: 'https://www.facebook.com/lldmmalaga/videos/', state: 'unknown',
    }],
  },
]
