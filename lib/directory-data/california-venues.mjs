// Reviewed California congregations with source-specific map precision.
const locations = [
  ["us-ca-fontana", "Fontana", "Fontana", [34.09223, -117.43505], ["geonames", 5349755],
    ["https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Fontana+California", "https://projects.propublica.org/nonprofits/organizations/954762143"], null],
  ["us-ca-san-bernardino-highland", "San Bernardino · Highland Avenue", "San Bernardino", [34.136027058925, -117.288471285147], ["census"],
    ["https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Highland+San+Bernardino+California", "https://www.facebook.com/lldm.sb.Highland/"], "248 W Highland Ave, San Bernardino, CA 92405"],
  ["us-ca-west-los-angeles", "Los Ángeles · Washington Boulevard", "Los Ángeles", [34.05223, -118.24368], ["geonames", 5368361],
    ["https://www.findglocal.com/US/Los-Angeles/1416687208634093/Iglesia-La-Luz-del-Mundo---West-Los-Angeles%2C-CA", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+West+Los+Angeles+California"], null],
  ["us-ca-alameda", "Alameda", "Alameda", [37.7663659, -122.2469419], ["osm", "way/465431624"],
    ["https://www.chamberofcommerce.com/business-directory/california/alameda/christian-church/2024603481-la-luz-del-mundo-church", "https://www.mapquest.com/us/california/lldm-alameda-ca-440721038"], "2167 Central Ave, Alameda, CA 94501"],
  ["us-ca-el-centro", "El Centro", "El Centro", [32.8106071, -115.569024], ["osm", "way/596623657"],
    ["https://www.chamberofcommerce.com/business-directory/california/el-centro/christian-church/2025756667-la-luz-del-mundo-church"], "1901 N Imperial Ave, El Centro, CA 92243", "https://www.facebook.com/elcentrolldm/"],
  ["us-ca-escondido", "Escondido", "Escondido", [33.114534655374, -117.080942651061], ["census"],
    ["https://www.google.com/maps/search/?api=1&query=Iglesia+la+luz+del+mundo+Escondido+California"], "345 W 7th Ave, Escondido, CA 92025"],
  ["us-ca-fallbrook", "Fallbrook", "Fallbrook", [33.383603034731, -117.251431306967], ["census"],
    ["https://www.chamberofcommerce.com/business-directory/california/fallbrook/church/2025849727-iglesia-la-luz-del-mundo", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+290+N+Main+Ave+Fallbrook+CA"], "290 N Main Ave, Fallbrook, CA 92028"],
  ["us-ca-fresno-nevada", "Fresno · Calle Nevada", "Fresno", [36.7460605, -119.7734773], ["osm", "node/358834200"],
    ["https://www.findglocal.com/US/Fresno/1408909639417440/Iglesia-La-Luz-Del-Mundo---Calle-Nevada%2C-Fresno"], "3049 E Nevada Ave, Fresno, CA 93701"],
  ["us-ca-fresno-cedar", "Fresno · Cedar Avenue", "Fresno", [36.7855405, -119.7543809], ["census"],
    ["https://www.findglocal.com/US/Fresno/190471821329/Iglesia-La-Luz-del-Mundo-Fresno-California", "https://www.mapquest.com/us/california/iglesia-la-luz-del-mundo-264660697"], "3731 N Cedar Ave, Fresno, CA 93726"],
  ["us-ca-gilroy", "Gilroy", "Gilroy", [37.00473558, -121.56914828], ["osm", "way/1465010119", "Eigleberry Street"],
    ["https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Gilroy+California+Columna+y+Apoyo"], "7299 Eigleberry St, Gilroy, CA 95020"],
  ["us-ca-huntington-park", "Huntington Park", "Huntington Park", [33.97748460622, -118.226405917151], ["census"],
    ["https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+6828+Rugby+Avenue+Huntington+Park+California", "https://lldmnews.com/2301-2/"], "6828 Rugby Ave, Huntington Park, CA 90255"],
  ["us-ca-orange", "Orange", "Orange", [33.7862540, -117.8555902], ["osm", "way/982887727", "Dirección en West Almond Avenue"],
    ["https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+305+W+Almond+Ave+Orange+California"], "305 W Almond Ave, Orange, CA 92866"],
  ["us-ca-palm-springs", "Palm Springs", "Palm Springs", [33.8657583, -116.5455835], ["census"],
    ["https://www.chamberofcommerce.com/business-directory/california/palm-springs/christian-church/2016894359-la-luz-del-mundo-church", "https://www.faithstreet.com/church/iglesia-la-luz-del-mundo-palm-springs-ca"], "3989 N Indian Canyon Dr, Palm Springs, CA 92262"],
  ["us-ca-paso-robles", "Paso Robles", "Paso Robles", [35.6361552, -120.6878378], ["osm", "node/358848658"],
    ["https://www.chamberofcommerce.com/business-directory/california/paso-robles/church/32231938-la-luz-del-mundo-iglesia-del-dios-vivo-columna-y-apoyo-de-la-verdad"], "2055 Riverside Ave, Paso Robles, CA 93446", "https://www.facebook.com/lldmpasorobles/"],
  ["us-ca-perris", "Perris", "Perris", [33.8247173, -117.234705], ["census"],
    ["https://www.chamberofcommerce.com/business-directory/california/perris/christian-church/32089814-iglesia-la-luz-del-mundo-the-light-of-the-world", "https://www.findglocal.com/US/Perris/475796242481194/La-Luz-Del-Mundo-Perris-CA"], "2891 Indian Ave, Perris, CA 92571", "https://www.facebook.com/TLOTW.PERRIS/"],
  ["us-ca-redlands", "Redlands", "Redlands", [34.0511264, -117.1811829], ["osm", "way/314440540"],
    ["https://www.chamberofcommerce.com/united-states/california/redlands/church/7753193-iglesia-la-luz-del-mundo", "https://www.faithstreet.com/church/iglesia-la-luz-del-mundo-redlands-ca", "https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Redlands&query_place_id=ChIJR17KFg-q3IARHuQWHuRWSeI"], "302 S 4th St, Redlands, CA 92373"],
  ["us-ca-salinas", "Salinas", "Salinas", [36.6817065, -121.6110905], ["census"],
    ["https://www.chamberofcommerce.com/business-directory/california/salinas/christian-church/2001031547-iglesia-la-luz-del-mundo", "https://www.findglocal.com/US/Salinas/683639261720339/Iglesia-La-Luz-Del-Mundo-Salinas-California"], "1221 Garner Ave, Salinas, CA 93905", "https://www.facebook.com/people/Iglesia-La-Luz-Del-Mundo-Salinas-California/100064414643396/"],
  ["us-ca-san-bernardino", "San Bernardino · E Street", "San Bernardino", [34.1127608, -117.294235], ["census"],
    ["https://www.chamberofcommerce.com/business-directory/california/san-bernardino/christian-church/2001477385-la-luz-del-mundo-church", "https://www.findglocal.com/US/San-Bernardino/358140691436879/La-Luz-del-Mundo%2C-San-Bernardino"], "736 N E St, San Bernardino, CA 92410"],
  ["us-ca-san-diego-south-bay", "San Diego · South Bay", "San Diego", [32.584492390192, -117.061742227088], ["census"],
    ["https://www.google.com/maps/search/?api=1&query=The+Light+Of+The+World+Church+635+Beyer+Way+San+Diego+CA"], "635 Beyer Way, San Diego, CA 92154"],
  ["us-ca-san-francisco", "San Francisco · Mission Street", "San Francisco", [37.7455967, -122.4195402], ["osm", "way/270892158"],
    ["https://www.findglocal.com/US/San-Francisco/1435301940072336/Iglesia-La-Luz-del-Mundo-San-Francisco-CA"], "3199 Mission St, San Francisco, CA 94110", "https://www.facebook.com/lldmsfo/"],
  ["us-ca-san-jose", "San José · Alum Rock", "San José", [37.3526342, -121.8566244], ["osm", "way/527135317"],
    ["https://www.chamberofcommerce.com/business-directory/california/san-jose/christian-church/2023534097-iglesia-la-luz-del-mundo"], "1675 Alum Rock Ave, San Jose, CA 95116"],
  ["us-ca-santa-ana", "Santa Ana", "Santa Ana", [33.7500831, -117.8629561], ["osm", "node/5514948756", "Dirección en East Santa Ana Boulevard"],
    ["https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Santa+Ana+Orange+County+California"], "512 E Santa Ana Blvd, Santa Ana, CA 92701"],
  ["us-ca-santa-barbara", "Santa Bárbara", "Santa Bárbara", [34.4197647, -119.6926234], ["osm", "node/13925380428"],
    ["https://www.findglocal.com/US/Santa-Barbara/719727651495166/La-Luz-Del-Mundo-Santa-Barbara%2C-CA"], "225 E Haley St, Santa Barbara, CA 93101"],
  ["us-ca-santa-maria", "Santa Maria · Cypress Street", "Santa Maria", [34.9506521, -120.442336], ["osm", "way/696008257"],
    ["https://www.chamberofcommerce.com/business-directory/california/santa-maria/christian-church/33099269-iglesia-la-luz-del-mundo", "https://www.mapquest.com/us/california/la-luz-del-mundo-365592534"], "524 W Cypress St, Santa Maria, CA 93458"],
  ["us-ca-east-los-angeles", "Este de Los Ángeles", "Este de Los Ángeles", [34.0239, -118.17202], ["geonames", 5344994],
    ["https://www.mapquest.com/us/california/iglesia-la-luz-del-mundo-365193566", "https://www.yellowpages.com/los-angeles-ca/mip/iglesia-del-dios-vivo-la-luz-del-mundo-31016240"], null],
  ["us-ca-palmdale", "Palmdale", "Palmdale", [34.56719366, -118.10842650], ["osm", "way/13434221", "Palm Vista Avenue"],
    ["https://www.chamberofcommerce.com/business-directory/california/palmdale/christian-church/2017273712-iglesia-del-dios-vivo-columna-y-apoyo-de-la-verdad-la-luz-del-mundo", "https://www.findglocal.com/US/Palmdale/839690789235336/Lldm-Palmdale-Official", "https://www.google.com/maps/search/?api=1&query=Iglesia+Del+Dios+Vivo+La+Luz+Del+Mundo+Palmdale+California+Columna+y+Apoyo"], "37707 Palm Vista Ave, Palmdale, CA 93550"],
  ["us-ca-pasadena", "Pasadena", "Pasadena", [34.14778, -118.14452], ["geonames", 5381396],
    ["https://www.chamberofcommerce.com/business-directory/california/pasadena/church/2000472637-iglesia-la-luz-del-mundo-the-light-of-the-world-church", "https://churcheslist.com/iglesia-del-dios-vivo-la-luz-del-mundo-22"], null],
  ["us-ca-la-puente", "Valinda · La Puente", "Valinda", [34.04529, -117.94367], ["geonames", 5405326],
    ["https://thechurchmap.com/church/ca/la-puente/iglesia-la-luz-del-mundo-valinda-california", "https://www.manta.com/c/mkd36r0/iglesia-la-luz-del-mundo-valinda"], null],
]

const congregationSources = {
  "us-ca-escondido": {
    name: "IRS · Registro 861082147",
    url: "https://projects.propublica.org/nonprofits/organizations/861082147",
  },
  "us-ca-fallbrook": {
    name: "Página de la congregación",
    url: "https://www.facebook.com/people/Iglesia-La-Luz-del-Mundo-Fallbrook-CA/100064680640137/",
  },
  "us-ca-gilroy": {
    name: "IRS · Registro 384099182",
    url: "https://projects.propublica.org/nonprofits/organizations/384099182",
  },
  "us-ca-huntington-park": {
    name: "IRS · Registro 320346726",
    url: "https://projects.propublica.org/nonprofits/organizations/320346726",
  },
  "us-ca-orange": {
    name: "Wikimedia Commons · Fotografía histórica de 2011",
    url: "https://commons.wikimedia.org/wiki/File:LLDM_Orange_CA.jpg",
  },
  "us-ca-santa-ana": {
    name: "Página de la congregación de Santa Ana",
    url: "https://www.instagram.com/lldmsantaana/",
  },
  "us-ca-san-diego-south-bay": {
    name: "IRS · Registro 261198273",
    url: "https://projects.propublica.org/nonprofits/organizations/261198273",
  },
}

const facebookRecording = (id, reelId, label) => ({
  id, label, url: `https://www.facebook.com/reel/${reelId}/`,
  provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: '2026-11-30',
})

const recordings = {
  'us-ca-el-centro': [
    facebookRecording('us-ca-el-centro-december-2024-recording', '8828008350616718', 'Grabación · 14 dic. 2024'),
    facebookRecording('us-ca-el-centro-santa-cena-recording', '1890907818888744', 'Grabación · Santa Cena'),
    facebookRecording('us-ca-el-centro-july-2024-recording', '447192674798310', 'Grabación · 11 jul. 2024'),
    facebookRecording('us-ca-el-centro-greeting-recording', '1270351531182283', 'Grabación · Saludo de El Centro'),
  ],
  'us-ca-fallbrook': [
    facebookRecording('us-ca-fallbrook-anniversary-greeting-recording', '532449608321502', 'Grabación · Saludo de Fallbrook'),
    facebookRecording('us-ca-fallbrook-jubilee-recording', '272876486951892', 'Grabación · Jubileo de Fallbrook'),
    facebookRecording('us-ca-fallbrook-birthday-greeting-recording', '2036086066605342', 'Grabación · Saludo de cumpleaños'),
  ],
  'us-ca-perris': [
    facebookRecording('us-ca-perris-may-2025-recording', '654297090807091', 'Grabación · Himno del 7 may. 2025'),
    facebookRecording('us-ca-perris-youth-greeting-recording', '223753850472391', 'Grabación · Saludo de jóvenes de Perris'),
  ],
  'us-ca-salinas': [
    facebookRecording('us-ca-salinas-anniversary-greeting-recording', '1563652007537189', 'Grabación · Saludo de Salinas'),
  ],
  'us-ca-san-francisco': [
    facebookRecording('us-ca-san-francisco-en-su-corazon-recording', '3004298593247825', 'Grabación · En su corazón'),
  ],
}

function locationSource(kind, id, address, osmLabel = 'Lugar de culto') {
  if (kind === 'osm') {
    return { name: `OpenStreetMap · ${osmLabel}`, url: `https://www.openstreetmap.org/${id}` }
  }
  if (kind === 'geonames') {
    return { name: 'GeoNames · Punto de la localidad', url: `https://www.geonames.org/${id}/` }
  }
  return {
    name: 'Geocodificador del Censo de EE. UU.',
    url: `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(address)}&benchmark=Public_AR_Current&format=json`,
  }
}

export const californiaCongregations = locations.map(([
  slug, name, locality, [latitude, longitude], [pointSource, pointId, pointLabel], venueUrls, address, facebook,
]) => ({
  slug, name, locality, latitude, longitude,
  ...(address ? { address } : {}),
  precision: pointSource === 'geonames' ? 'locality' : 'street',
  position_attribution: pointSource === 'census' ? null : pointSource,
  country_code: 'US',
  region: 'California, EE. UU.',
  time_zone: 'America/Los_Angeles',
  reviewed_on: '2026-11-30',
  sources: [
    locationSource(pointSource, pointId, address, pointLabel),
    ...venueUrls.map(url => ({ name: 'Fuente local · Lugar de culto', url })),
    ...(congregationSources[slug] ? [congregationSources[slug]] : []),
    ...(facebook ? [{ name: 'Página de la congregación', url: facebook }] : []),
    ...(recordings[slug] ?? []).map(({ label, url }) => ({ name: label, url })),
  ],
  schedules: [],
  destinations: [
    ...(recordings[slug] ?? []),
    ...(facebook ? [{
      id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
    }] : []),
  ],
}))
