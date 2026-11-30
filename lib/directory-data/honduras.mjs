// Congregation names and departments from the published Honduras temple directory.
// Coordinate tuples represent populated places, and null indicates an unresolved location.
const directorySource = {
  name: 'Directorio de templos · La Luz del Mundo Honduras',
  url: 'https://lldmhonduras.org/directorio-templos/',
}

const entries = [
  ["hn-san-pedro-sula", "San Pedro Sula · Hermosa Provincia", "Cortés", "San Pedro Sula", [3601782, 15.50585, -88.02588], "https://www.facebook.com/people/La-Luz-del-Mundo-Hermosa-Provincia-SPS-Honduras/61552290033910/"],
  ["hn-cortes-colonia-14-de-febrero", "Colonia 14 de febrero", "Cortés", "Colonia 14 de Febrero", ["node/13480364449", 15.5289659, -87.9404422]],
  ["hn-francisco-morazan-colonia-torocagua", "Colonia Torocagua", "Francisco Morazán", "Tegucigalpa", [3600949, 14.0818, -87.20681], "https://www.facebook.com/lldmtorocagua/"],
  ["hn-olancho-barrio-el-campo", "Barrio el Campo", "Olancho", "Catacamas", [3613974, 14.85114, -85.89412], "https://www.facebook.com/lldmbarrioelcampo/"],
  ["hn-yoro-colonia-emanuel", "Colonia Emanuel", "Yoro", "El Progreso", [3610613, 15.4, -87.8], "https://www.facebook.com/people/La-Luz-Del-Mundo-Col-Emanuel/61574018936007/"],
  ["hn-valle-agua-fria", "Agua Fría", "Valle", "Nacaome", [3604522, 13.53917, -87.48913]],
  ["hn-comayagua-colonia-primero-de-mayo", "Colonia Primero de mayo", "Comayagua", "Comayagua", [3613321, 14.45577, -87.63968]],
  ["hn-olancho-barrio-ojo-de-agua", "Barrio Ojo de Agua", "Olancho", "Catacamas", [3613974, 14.85114, -85.89412], "https://www.facebook.com/lldmbarrioojodeagua/"],
  ["hn-olancho-palma-real", "Palma Real", "Olancho", "San Esteban", [3602355, 15.21231, -85.76996], "https://www.facebook.com/lldmpalmareal/"],
  ["hn-yoro-urraco-pueblo", "Urraco Pueblo", "Yoro", "El Progreso", [3610613, 15.4, -87.8]],
  ["hn-choluteca-choluteca", "Choluteca", "Choluteca", "Ciudad Choluteca", [3613528, 13.30569, -87.17882]],
  ["hn-olancho-coyotepe", "Coyotepe", "Olancho", "Juticalpa", [3608503, 14.66438, -86.22246]],
  ["hn-valle-las-lajas", "Las Lajas", "Valle", "Las Lajas", [3606679, 13.58917, -87.73861]],
  ["hn-olancho-libertadores", "Libertadores", "Olancho", "San Esteban", [3602355, 15.21231, -85.76996], "https://www.facebook.com/lldmlibertadores/"],
  ["hn-valle-san-rafael", "San Rafael", "Valle", "Nacaome", [3604522, 13.53917, -87.48913], "https://www.facebook.com/LldmSanRafael"],
  ["hn-valle-el-platero", "El Platero", "Valle", "El Platero", [3610768, 13.61417, -87.72389]],
  ["hn-puerto-cortes", "Puerto Cortés", "Cortés", "Puerto Cortés", [3600026, 15.82562, -87.92968], "https://www.facebook.com/people/LLDM-Puerto-Cortes-Honduras/61571155254052/"],
  ["hn-cortes-pimienta", "Pimienta", "Cortés", "Pimienta", [3603655, 15.27458, -87.97329]],
  ["hn-francisco-morazan-amarateca", "Amarateca", "Francisco Morazán", "Amarateca", [3615208, 14.23333, -87.36667]],
  ["hn-ocotepeque-antigua-ocotepeque", "Antigua Ocotepeque", "Ocotepeque", "Antigua Ocotepeque", [3615169, 14.40131, -89.19971]],
  ["hn-el-paraiso-arenales", "Arenales", "El Paraíso", "Trojes", [3606292, 14.06667, -85.98333]],
  ["hn-cortes-barrio-abajo", "Barrio Abajo", "Cortés", "Choloma", [3613533, 15.61444, -87.95302]],
  ["hn-olancho-barrio-bella-vista", "Barrio Bella Vista", "Olancho", "Catacamas", [3613974, 14.85114, -85.89412]],
  ["hn-santa-barbara-campanario", "Campanario", "Santa Bárbara", "Naranjito", [3604478, 14.95297, -88.68333], "https://www.facebook.com/people/Lldm-Campanario/61588397672695/"],
  ["hn-francisco-morazan-ciudad-espana", "Ciudad España", "Francisco Morazán", "Ciudad España", ["node/2810358820", 14.1886074, -87.3793357], "https://www.facebook.com/lldmciudadespana/"],
  ["hn-cortes-cofradia", "Cofradía", "Cortés", "Cofradía", [3613394, 15.4, -88.15]],
  ["hn-comayagua-colonia-monte-fresco", "Colonia Monte Fresco", "Comayagua", "Siguatepeque", [3601311, 14.59691, -87.83102]],
  ["hn-yoro-colonia-policarpo-paz-garcia", "Colonia Policarpo Paz García", "Yoro", "El Progreso", [3610613, 15.4, -87.8]],
  ["hn-francisco-morazan-colonia-san-francisco", "Colonia San Francisco", "Francisco Morazán", "Tegucigalpa", [3600949, 14.0818, -87.20681]],
  ["hn-francisco-morazan-colonia-villanueva", "Colonia Villanueva", "Francisco Morazán", "Tegucigalpa", [3600949, 14.0818, -87.20681]],
  ["hn-intibuca-concepcion", "Concepción", "Intibucá", "Concepción", [3613297, 14.03333, -88.33333], "https://www.facebook.com/LldmConcepcion/"],
  ["hn-olancho-dulce-nombre-de-culmi", "Dulce Nombre de Culmí", "Olancho", "Dulce Nombre de Culmí", [3612810, 15.1, -85.53333]],
  ["hn-valle-el-limon", "El Limón", "Valle", "Nacaome", [3604522, 13.53917, -87.48913]],
  ["hn-francisco-morazan-el-porvenir", "El Porvenir", "Francisco Morazán", "Tegucigalpa", [3600949, 14.0818, -87.20681]],
  ["hn-olancho-el-zapotal", "El Zapotal", "Olancho", "Guarizama", [3609231, 14.91667, -86.33333]],
  ["hn-colon-golondrinas", "Golondrinas", "Colón", "Sabá", [3601403, 15.46667, -86.25], "https://www.facebook.com/people/Lldm-Las-Golondrinas-Saba-Col%C3%B3n-HN/61555981146734/"],
  ["hn-lempira-gracias", "Gracias", "Lempira", "Gracias", [3609586, 14.59065, -88.58612]],
  ["hn-francisco-morazan-guaimaca", "Guaimaca", "Francisco Morazán", "Guaimaca", [3609418, 14.53333, -86.81667], "https://www.facebook.com/people/La-Luz-del-Mundo-Guaimaca/61588426706443/"],
  ["hn-choluteca-guapinol", "Guapinol", "Choluteca", "Guapinol", [3810988, 13.12611, -87.40944]],
  ["hn-yoro-guaymitas", "Guaymitas", "Yoro", "El Progreso", [3610613, 15.4, -87.8]],
  ["hn-intibuca-la-esperanza", "La Esperanza", "Intibucá", "Colonia Mi Esperanza", ["node/11117086062", 14.3060038, -88.1635473]],
  ["hn-olancho-la-estancia", "La Estancia", "Olancho", "La Guata", [3607830, 15.08333, -86.38333]],
  ["hn-santa-barbara-la-flecha", "La Flecha", "Santa Bárbara", "La Flecha", [3607919, 15.29237, -88.48953]],
  ["hn-santa-barbara-la-laguna", "La Laguna", "Santa Bárbara", "Macuelizo", [3605186, 15.31276, -88.54113], "https://www.facebook.com/p/Iglesia-La-Luz-del-Mundo-La-Laguna-Santa-Barbara-Honduras-61555811068145/"],
  ["hn-cortes-la-lima", "La Lima", "Cortés", "La Lima", [3607511, 15.43333, -87.91667]],
  ["hn-la-paz-la-paz", "La Paz", "La Paz", "La Paz", [3607254, 14.32124, -87.67589]],
  ["hn-yoro-las-brisas", "Las Brisas", "Yoro", "El Progreso", [3610613, 15.4, -87.8]],
  ["hn-atlantida-las-delicias", "Las Delicias", "Atlántida", "La Ceiba", [3608248, 15.75971, -86.78221]],
  ["hn-olancho-las-lagunas-del-uyaste", "Las Lagunas del Uyaste", "Olancho", "Catacamas", [3613974, 14.85114, -85.89412]],
  ["hn-olancho-las-mesetas", "Las Mesetas", "Olancho", "Catacamas", [3613974, 14.85114, -85.89412], "https://www.facebook.com/lldmlasmesetas"],
  ["hn-francisco-morazan-lomas-del-norte", "Lomas del Norte", "Francisco Morazán", "Tegucigalpa", [3600949, 14.0818, -87.20681], "https://www.facebook.com/lldmlomasdelnorte"],
  ["hn-olancho-los-pozos", "Los Pozos", "Olancho", "Juticalpa", [3608503, 14.66438, -86.22246]],
  ["hn-santa-barbara-nuevos-horizontes", "Nuevos Horizontes", "Santa Bárbara", "Protección", [3603256, 15.02764, -88.6469]],
  ["hn-cortes-omoa", "Omoa", "Cortés", "Omoa", [3604229, 15.77603, -88.03833]],
  ["hn-valle-paso-hondo", "Paso Hondo", "Valle", "Goascorán", [9199835, 13.61314, -87.75188]],
  ["hn-cortes-pena-blanca", "Peña Blanca", "Cortés", "Peña Blanca", [3603860, 14.96951, -88.02752]],
  ["hn-islas-de-la-bahia-roatan", "Roatán", "Islas de la Bahía", "Roatán", [10792300, 16.3229, -86.53605]],
  ["hn-valle-san-lorenzo", "San Lorenzo", "Valle", "San Lorenzo", [3601977, 13.42417, -87.44722]],
  ["hn-santa-barbara-san-luis", "San Luis", "Santa Bárbara", "San Luis", [3601932, 15.12692, -88.43931]],
  ["hn-cortes-santa-cruz-de-yojoa", "Santa Cruz de Yojoa", "Cortés", "Santa Cruz de Yojoa", [3601627, 14.98086, -87.89091]],
  ["hn-copan-santa-luz", "Santa Luz", "Copán", "Nueva Arcadia", [3604399, 15.03333, -88.71667]],
  ["hn-olancho-santa-maria-del-real", "Santa María del Real", "Olancho", "Santa María del Real", [3601543, 14.76667, -85.95]],
  ["hn-cortes-santa-marta", "Santa Marta", "Cortés", "San Pedro Sula", [3601782, 15.50585, -88.02588], "https://www.facebook.com/people/La-Luz-del-Mundo-Santa-Marta/61588007956901/"],
  ["hn-copan-santa-rosa-de-copan", "Santa Rosa de Copán", "Copán", "Santa Rosa de Copán", [3601494, 14.77388, -88.7756]],
  ["hn-comayagua-siguatepeque", "Siguatepeque", "Comayagua", "Siguatepeque", [3601311, 14.59691, -87.83102], "https://www.facebook.com/people/La-Luz-del-Mundo-Siguatepeque/61575620803609/"],
  ["hn-colon-sonaguera", "Sonaguera", "Colón", "Sonaguera", [3601211, 15.63333, -86.33333]],
  ["hn-santa-barbara-sula", "Sula", "Santa Bárbara", "Sula", [3601162, 15.24765, -88.56047]],
  ["hn-colon-tocoa", "Tocoa", "Colón", "Tocoa", [3600704, 15.68333, -86.0], "https://www.facebook.com/people/Iglesia-la-luz-del-mundo-Tocoa-Col%C3%B3n/61587756300035/"],
  ["hn-cortes-valle-de-sula", "Valle de Sula", "Cortés", "Choloma", [3613533, 15.61444, -87.95302]],
  ["hn-cortes-vida-nueva", "Vida Nueva", "Cortés", "Vida Nueva", ["node/11069654347", 15.393131, -88.1660855]],
  ["hn-yoro-yoro", "Yoro", "Yoro", "Yoro", [3600195, 15.13824, -87.12838]],
]

const venueEvidence = {
  "hn-francisco-morazan-colonia-torocagua": [
    { name: "Google Maps · Templo y código de ubicación", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+casa+765+Avenida+Ricardo+%C3%81lvarez+Torocagua+Tegucigalpa" },
    { name: "OpenStreetMap · Edificio del templo", url: "https://www.openstreetmap.org/way/320881709" },
    { name: "Congregación de Torocagua · Referencia de la calle principal", url: "https://www.facebook.com/lldmtorocagua/videos/servicio-especial-fin-a%C3%B1o-2024/581795684760628/" },
  ],
  "hn-olancho-barrio-el-campo": [
    { name: "Google Maps · Templo y código de ubicación", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Barrio+El+Campo+Catacamas&query_place_id=ChIJwWhl1_hybI8RHccgvlSiAJU" },
    { name: "OpenStreetMap · 3a Calle SE", url: "https://www.openstreetmap.org/way/1025941151" },
    { name: "OpenStreetMap · Mercado Municipal", url: "https://www.openstreetmap.org/way/681655382" },
    { name: "OpenStreetMap · Polideportivo", url: "https://www.openstreetmap.org/way/681654904" },
  ],
  "hn-choluteca-choluteca": [
    { name: "Google Maps · Ficha pública de culto", url: "https://www.google.com/maps/search/?api=1&query=La+Luz+del+Mundo+Choluteca+Honduras&query_place_id=ChIJWW-Wu3U9cI8RnJPfY1hVfoY" },
    { name: "OpenStreetMap · 7ª Avenida SO", url: "https://www.openstreetmap.org/way/43659131" },
    { name: "OpenStreetMap · 8ª Calle SO", url: "https://www.openstreetmap.org/way/43658175" },
  ],
  "hn-cortes-la-lima": [
    { name: "Google Maps · Ficha pública de culto", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Bulevar+Fuerzas+Armadas+Barrio+Las+Flores+La+Lima+Honduras" },
    { name: "OpenStreetMap · Bulevar de las Fuerzas Armadas", url: "https://www.openstreetmap.org/way/754385246" },
  ],
  "hn-olancho-barrio-ojo-de-agua": [
    { name: "Google Maps · Ficha pública de Ojo de Agua", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Barrio+Ojo+de+Agua+Catacamas+Olancho+Honduras" },
    { name: "OpenStreetMap · 13ª Calle SO", url: "https://www.openstreetmap.org/way/322340660" },
  ],
  "hn-cortes-pena-blanca": [
    { name: "Google Maps · Ficha pública de la congregación", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Pe%C3%B1a+Blanca+Cort%C3%A9s+Honduras" },
    { name: "Página de la congregación", url: "https://www.facebook.com/people/La-Luz-del-Mundo-Batall%C3%B3n-Pe%C3%B1a-Blanca-Cort%C3%A9s-Honduras/100063525939967/" },
    { name: "OpenStreetMap · Calle de Peña Blanca", url: "https://www.openstreetmap.org/way/404132461" },
  ],
  "hn-cortes-vida-nueva": [
    { name: "Google Maps · Ficha pública de la congregación", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Vida+Nueva+Cort%C3%A9s+Honduras" },
    { name: "Google Maps · Colonia Vida Nueva", url: "https://www.google.com/maps/search/?api=1&query=Colonia+Vida+Nueva+San+Pedro+Sula+Cort%C3%A9s+Honduras" },
    { name: "Página de la congregación", url: "https://www.facebook.com/people/La-Luz-del-Mundo-Vida-Nueva-Cortes/61588564100509/" },
  ],
  "hn-santa-barbara-nuevos-horizontes": [
    { name: "Google Maps · Ficha pública de la congregación", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Nuevos+Horizontes+Santa+B%C3%A1rbara+Honduras" },
    { name: "Google Maps · Nuevos Horizontes en Protección", url: "https://www.google.com/maps/search/?api=1&query=Nuevos+Horizontes+Protecci%C3%B3n+Santa+B%C3%A1rbara+Honduras" },
  ],
  "hn-cortes-santa-cruz-de-yojoa": [
    { name: "Google Maps · Ficha pública de la congregación", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Santa+Cruz+de+Yojoa+Cort%C3%A9s+Honduras" },
    { name: "Página de la congregación", url: "https://www.facebook.com/people/La-Luz-Del-Mundo-Santa-Cruz-de-Yojoa/61587619172421/" },
    { name: "OpenStreetMap · 9ª Avenida SE", url: "https://www.openstreetmap.org/way/754357698" },
  ],
  "hn-francisco-morazan-ciudad-espana": [
    { name: "Google Maps · Ficha pública de Ciudad España", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ciudad+Espa%C3%B1a+Francisco+Moraz%C3%A1n+Honduras" },
    { name: "OpenStreetMap · Calle de Ciudad España", url: "https://www.openstreetmap.org/way/414276154" },
  ],
  "hn-cortes-colonia-14-de-febrero": [
    { name: "Google Maps · Ficha pública de El Ocotillo", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+14+de+febrero+El+Ocotillo+San+Pedro+Sula+Honduras" },
    { name: "OpenStreetMap · Calle del sector El Ocotillo", url: "https://www.openstreetmap.org/way/401676168" },
  ],
  "hn-intibuca-la-esperanza": [
    { name: "Google Maps · Ficha pública de La Esperanza", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Colonia+Mi+Esperanza+La+Esperanza+Intibuc%C3%ADa+Honduras" },
    { name: "OpenStreetMap · Calle de La Esperanza", url: "https://www.openstreetmap.org/way/332585918" },
  ],
  "hn-puerto-cortes": [
    { name: "Google Maps · Ficha pública de la congregación", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Puerto+Cort%C3%A9s+Honduras" },
  ],
  "hn-comayagua-siguatepeque": [
    { name: "Google Maps · Ficha pública de Siguatepeque", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Siguatepeque+Comayagua+Honduras&query_place_id=ChIJAV0AAhuVZY8RkVCX35E2h-g" },
    { name: "OpenStreetMap · 11 Calle SO", url: "https://www.openstreetmap.org/way/44520886" },
  ],
  "hn-ocotepeque-antigua-ocotepeque": [
    { name: "Google Maps · Ficha pública de Antigua Ocotepeque", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Barrio+Doctor+Virgilio+Rodezno+Antigua+Ocotepeque+Honduras" },
    { name: "OpenStreetMap · Calle de Antigua Ocotepeque", url: "https://www.openstreetmap.org/way/489975733" },
  ],
  "hn-islas-de-la-bahia-roatan": [
    { name: "Google Maps · Ficha pública de Flowers Bay", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Flowers+Bay+calle+cementerio+Roat%C3%A1n+Honduras" },
    { name: "OpenStreetMap · Calle de Flowers Bay", url: "https://www.openstreetmap.org/way/1190478337" },
    { name: "OpenStreetMap · Cementerio de Bahía Flores", url: "https://www.openstreetmap.org/way/1190478336" },
  ],
  "hn-atlantida-las-delicias": [
    { name: "Google Maps · Ficha pública de Las Delicias", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Las+Delicias+La+Ceiba+Atl%C3%A1ntida+Honduras" },
    { name: "OpenStreetMap · Calle de Las Delicias", url: "https://www.openstreetmap.org/way/119129343" },
  ],
  "hn-valle-san-lorenzo": [
    { name: "Google Maps · Ficha pública de San Lorenzo", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Calle+Principal+San+Lorenzo+Valle+Honduras" },
    { name: "OpenStreetMap · 29 Calle NE", url: "https://www.openstreetmap.org/way/401514439" },
    { name: "OpenStreetMap · Carretera Panamericana", url: "https://www.openstreetmap.org/way/784544959" },
  ],
  "hn-yoro-yoro": [
    { name: "Google Maps · Ficha pública de Barrio Santiago", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Barrio+Santiago+Calle+8+6+Avenida+Yoro+Honduras" },
    { name: "OpenStreetMap · 6a Avenida SE", url: "https://www.openstreetmap.org/way/333353240" },
  ],
  "hn-la-paz-la-paz": [
    { name: "Google Maps · Ficha pública de La Paz", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Barrio+Prada+La+Paz+Honduras" },
    { name: "OpenStreetMap · Calle de La Paz", url: "https://www.openstreetmap.org/way/277178890" },
  ],
  "hn-francisco-morazan-guaimaca": [
    { name: "Google Maps · Ficha pública de Guaimaca", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Colonia+Los+Laureles+Guaimaca+Francisco+Moraz%C3%A1n+Honduras" },
    { name: "OpenStreetMap · Calle de Guaimaca", url: "https://www.openstreetmap.org/way/631619357" },
  ],
  "hn-cortes-omoa": [
    { name: "Google Maps · Ficha pública de Omoa", url: "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Desv%C3%ADo+la+Venada+Omoa+Cort%C3%A9s+Honduras" },
    { name: "OpenStreetMap · Calle cerca de CA-13", url: "https://www.openstreetmap.org/way/202554283" },
    { name: "OpenStreetMap · Quebrada de la Venada", url: "https://www.openstreetmap.org/way/754918108" },
  ],
}

const venuePositions = {
  'hn-francisco-morazan-colonia-torocagua': {
    address: '3QX9+9C6, Tegucigalpa, Honduras', latitude: 14.0984451, longitude: -87.2315161, precision: 'street',
  },
  'hn-olancho-barrio-el-campo': {
    address: 'R4X5+J6M, Catacamas, Honduras', latitude: 14.8492005, longitude: -85.891809, precision: 'street',
  },
  'hn-choluteca-choluteca': {
    address: '7RV5+PMH, Choluteca, Honduras', latitude: 13.2941003, longitude: -87.1904466, precision: 'street',
  },
  'hn-cortes-la-lima': {
    address: 'C3P7+6V3, La Lima, Cortés, Honduras', latitude: 15.435701, longitude: -87.935334, precision: 'street',
  },
  'hn-olancho-barrio-ojo-de-agua': {
    address: 'R4Q3+M9X, Catacamas, Honduras', latitude: 14.83906898, longitude: -85.89648661, precision: 'street',
  },
  'hn-cortes-pena-blanca': {
    address: 'XX99+RQF, Peña Blanca, Cortés, Honduras', latitude: 14.96962889, longitude: -88.03045723, precision: 'street',
  },
  'hn-cortes-santa-cruz-de-yojoa': {
    address: 'X4H7+MW8, Santa Cruz de Yojoa, Cortés, Honduras', latitude: 14.97912935, longitude: -87.88506136, precision: 'street',
  },
  'hn-francisco-morazan-ciudad-espana': {
    address: '5JQC+33, Ciudad España, Francisco Morazán, Honduras', latitude: 14.18773014, longitude: -87.37986422, precision: 'street',
  },
  'hn-cortes-colonia-14-de-febrero': {
    address: 'G3H6+R2, San Pedro Sula, Honduras', latitude: 15.5296683, longitude: -87.93925314, precision: 'street',
  },
  'hn-intibuca-la-esperanza': {
    address: '8R3P+X4H, La Esperanza, Intibucá, Honduras', latitude: 14.30503641, longitude: -88.16464077, precision: 'street',
  },
  'hn-comayagua-siguatepeque': {
    address: 'H5P6+WQQ, Siguatepeque, Honduras', latitude: 14.58745466, longitude: -87.83807117, precision: 'street',
  },
  'hn-ocotepeque-antigua-ocotepeque': {
    address: 'CQ2X+QR3, Antigua Ocotepeque, Honduras', latitude: 14.40179246, longitude: -89.20047995, precision: 'street',
  },
  'hn-islas-de-la-bahia-roatan': {
    address: '7CVH+5GP, Flowers Bay, Roatán, Honduras', latitude: 16.29301007, longitude: -86.57109957, precision: 'street',
  },
  'hn-atlantida-las-delicias': {
    address: 'Q52P+RR8, La Ceiba, Honduras', latitude: 15.75212043, longitude: -86.81288616, precision: 'street',
  },
  'hn-valle-san-lorenzo': {
    address: 'CGWW+7WF, San Lorenzo, Valle, Honduras', latitude: 13.44598861, longitude: -87.45273582, precision: 'street',
  },
  'hn-yoro-yoro': {
    address: '4VPH+H2, Yoro, Honduras', latitude: 15.13643384, longitude: -87.12250324, precision: 'street',
  },
  'hn-la-paz-la-paz': {
    address: '8878+CG7, La Paz, Honduras', latitude: 14.31359649, longitude: -87.68373322, precision: 'street',
  },
  'hn-francisco-morazan-guaimaca': {
    address: 'G5XF+2VJ, Guaimaca, Honduras', latitude: 14.54756212, longitude: -86.82531184, precision: 'street',
  },
  'hn-cortes-omoa': {
    address: 'QXJG+6QV, Omoa, Cortés, Honduras', latitude: 15.7805283, longitude: -88.0227818, precision: 'street',
  },
}

const recordings = {
  'hn-francisco-morazan-ciudad-espana': {
    label: 'Grabación · Coro', url: 'https://www.facebook.com/reel/1027156619680340/',
  },
  'hn-olancho-barrio-ojo-de-agua': {
    label: 'Grabación · Templo de Ojo de Agua', url: 'https://www.facebook.com/reel/2003124977294145/',
  },
}

export const hondurasCongregations = entries.map(([slug, name, department, locality, point, facebook]) => {
  const [placeId, latitude = null, longitude = null] = point ?? []
  const place = !point ? null : typeof placeId === 'string'
    ? { attribution: 'osm', source: { name: 'OpenStreetMap · Punto del barrio', url: `https://www.openstreetmap.org/${placeId}` } }
    : { attribution: 'geonames', source: { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${placeId}/` } }
  const venue = venuePositions[slug]
  const recording = recordings[slug]
  return {
    slug, name, locality, region: `${department}, Honduras`, country_code: 'HN',
    time_zone: 'America/Tegucigalpa', latitude, longitude,
    precision: place ? 'locality' : null,
    ...venue,
    position_attribution: venue ? 'osm' : place?.attribution ?? null,
    reviewed_on: '2026-11-30',
    sources: [
      directorySource,
      ...(venueEvidence[slug] ?? []),
      ...(place && !venue ? [place.source] : []),
      ...(recording ? [{ name: 'Grabación de la congregación', url: recording.url }] : []),
    ],
    schedules: [],
    destinations: [
      ...(recording ? [{
        ...recording, id: `${slug}-recording`, provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: '2026-11-30',
      }] : []),
      ...(facebook ? [{
        id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
      }] : []),
    ],
  }
})

export const hondurasReportedCongregations = [
  {
    slug: 'hn-olancho-la-jimerita', name: 'La Jimerita · Catacamas',
    locality: 'Catacamas', region: 'Olancho, Honduras', country_code: 'HN',
    time_zone: 'America/Tegucigalpa', latitude: 14.85114, longitude: -85.89412,
    precision: 'locality', position_attribution: 'geonames', reviewed_on: '2026-11-30',
    sources: [
      { name: 'La Luz del Mundo Honduras · Inauguración', url: "https://lldmhonduras.org/una-nueva-casa-de-oracion-en-la-comunidad-de-la-jimerita-fruto-de-la-fe-amor-y-unidad/" },
      { name: 'La Luz del Mundo Honduras · Servicio de alabanzas', url: "https://lldmhonduras.org/con-un-servicio-especial-de-alabanzas-la-iglesia-de-la-jimerita-expreso-su-gratitud-a-dios/" },
      { name: 'GeoNames · Punto de Catacamas', url: 'https://www.geonames.org/3613974/' },
    ],
    schedules: [], destinations: [],
  },
]
