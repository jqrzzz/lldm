const reviewed_on = '2026-11-30'
const arizonaLocations = 'https://lldmphoenix.org/phoenix-metropolitan-locations/'

const centenario = slug => ({
  name: 'Centenario · Reportaje de la congregación',
  url: `https://www.lldmcentenario.org/${slug}/`,
})

const congregation = url => ({ name: 'Página de la congregación', url })
const source = (name, url) => ({ name, url })
const census = address => source('Geocodificador del Censo de EE. UU.',
  `https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=${encodeURIComponent(address)}&benchmark=Public_AR_Current&format=json`)
const geonames = id => ({
  name: 'GeoNames · Punto de la localidad',
  url: `https://www.geonames.org/${id}/`,
})
const mayGallery = source('Centenario · Galería del 3 de mayo',
  'https://www.lldmcentenario.org/iglesias-unidas-al-mensaje-apostolico/')
const southCarolinaCongregations = source('LLDM Walhalla · Congregaciones de Carolina del Sur',
  'https://www.facebook.com/100067101715782/videos/882186030743098/')

const valleDoradoRecording = {
  id: 'mx-bc-tijuana-valle-dorado-song-recording', label: 'Grabación · Alabanza · 28 sep. 2025',
  url: 'https://www.facebook.com/reel/644363821833290/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const ottawaChoir = {
  id: 'ca-ottawa-choir-recording', label: 'Grabación · Coro de Ottawa',
  url: 'https://www.facebook.com/reel/1510470424010252/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const berlinAnniversary = {
  id: 'de-berlin-anniversary-recording', label: 'Grabación · 7 may. 2026',
  url: 'https://www.facebook.com/reel/1265126835690023/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const berlinMay2024 = {
  id: 'de-berlin-may-2024-recording', label: 'Grabación · 7 may. 2024',
  url: 'https://www.facebook.com/reel/758433349735975/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const berlinNovember2023 = {
  id: 'de-berlin-november-2023-testimony-recording', label: 'Grabación · Testimonio del 20 nov. 2023',
  url: 'https://www.facebook.com/reel/347637124522637/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const parisChoir = {
  id: 'fr-lhay-paris-choir-recording', label: 'Grabación · Coro de París',
  url: 'https://www.facebook.com/reel/791956636802552/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const parisCentennial = {
  id: 'fr-lhay-paris-centennial-recording', label: 'Grabación · Centenario en París',
  url: 'https://www.facebook.com/reel/1690521569041352/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const parisPlusPres = {
  id: 'fr-lhay-paris-plus-pres-recording', label: 'Grabación · Plus près de Toi',
  url: 'https://www.facebook.com/reel/726562487138294/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const parisCentennialGala = {
  id: 'fr-lhay-paris-centennial-gala-recording', label: 'Grabación · Gala del Centenario',
  url: 'https://www.facebook.com/reel/2522202258249565/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const tucsonAnniversary = {
  id: 'us-az-tucson-anniversary-recording', label: 'Grabación · Aniversario en Tucson',
  url: 'https://www.facebook.com/reel/1379640857165275/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const northLasVegasAnniversary = {
  id: 'us-nv-north-las-vegas-anniversary-recording', label: 'Grabación · Aniversario en North Las Vegas',
  url: 'https://www.facebook.com/reel/838392615574784/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const naplesAnniversary = {
  id: 'it-naples-anniversary-recording', label: 'Grabación · Aniversario en Nápoles',
  url: 'https://www.facebook.com/reel/699613202472670/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}
const naplesAugust2021 = {
  id: 'it-naples-august-2021-recording', label: 'Grabación · 13 ago. 2021',
  url: 'https://www.facebook.com/reel/961403724715957/', kind: 'watch',
  provider: 'facebook', state: 'ended', reviewed_on,
}

function destinations(slug, facebook, officialSite) {
  return [
    ...(facebook ? [{
      id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
    }] : []),
    ...(officialSite ? [{
      id: `${slug}-site`, provider: 'website', kind: 'official_site', url: officialSite, state: 'unknown',
    }] : []),
  ]
}

const localities = [
  ['us-md-frederick', 'Frederick', 'Frederick', 'Maryland, EE. UU.', 'US',
    39.41427, -77.41054, 'America/New_York', geonames(4355585),
    [source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Frederick+Maryland'),
      source('IRS · Registro 463556256', 'https://www.irs.gov/charities-non-profits/exempt-organizations-business-master-file-extract-eo-bmf'),
      source('Condado de Frederick · Lugares de culto', 'https://fcgis.frederickcountymd.gov/server_pub/rest/services/Basemap/PointsOfInterest/MapServer/4')]],
  ['us-wi-madison', 'Madison', 'Madison', 'Wisconsin, EE. UU.', 'US',
    43.07305, -89.40123, 'America/Chicago', geonames(5261457),
    [source('LLDM News · Congregación de Madison', 'https://lldmnews.com/3415-2/'),
      source('Google Maps · Ficha pública en Madison', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Madison+Wisconsin')]],
  ['de-berlin', 'Berlín', 'Berlín', 'Berlín, Alemania', 'DE',
    52.52437, 13.41053, 'Europe/Berlin', geonames(2950159),
    [source('Ficha pública · Congregación de Berlín', 'https://www.findglocal.com/DE/Berlin/210003356206535/La-Luz-Del-Mundo-Berlin'),
      source('LLDM News · Reportaje de Berlín', 'https://lldmnews.com/predican-donde-estaba-el-muro-de-berlin-justo-en-la-linea-que-separaba-las-dos-alemanias/'),
      congregation('https://www.facebook.com/LLDMBerlinAlemania/about'),
      source('Congregación de Berlín · Grabación de 2026', berlinAnniversary.url),
      source('Congregación de Berlín · Grabación de 2024', berlinMay2024.url),
      source('Congregación de Berlín · Testimonio', berlinNovember2023.url)], null, null,
    [berlinAnniversary, berlinMay2024, berlinNovember2023]],
  ['it-napoles', 'Nápoles', 'Napoli', 'Campania, Italia', 'IT',
    40.85216, 14.26811, 'Europe/Rome', geonames(3172394),
    [source('La Luz del Mundo · Casas de Oración', 'https://lldm.org/casas-de-oracion/'),
      source('La Luce del Mondo Napoli · Página de la congregación', 'https://www.facebook.com/lldmnapoli/about/'),
      source('Congregación de Nápoles · Grabación de aniversario', naplesAnniversary.url),
      source('Congregación de Nápoles · Grabación de 2021', naplesAugust2021.url)], null, null, [naplesAnniversary, naplesAugust2021]],
  ['pl-varsovia', 'Varsovia', 'Warszawa', 'Mazovia, Polonia', 'PL',
    52.22977, 21.01178, 'Europe/Warsaw', geonames(756135),
    [source('La Luz del Mundo · Casas de Oración', 'https://lldm.org/casas-de-oracion/'),
      source('MSWiA · Registro religioso 186', 'https://www.gov.pl/web/mswia/rejestr-kosciolow-i-innych-zwiazkow-wyznaniowych')]],
  ['us-az-lake-havasu-city', 'Lake Havasu City', 'Lake Havasu City', 'Arizona, EE. UU.', 'US',
    34.4839, -114.32245, 'America/Phoenix', geonames(5301388), [], null, arizonaLocations],
  ['us-az-mesa', 'Mesa', 'Mesa', 'Arizona, EE. UU.', 'US',
    33.42227, -111.82264, 'America/Phoenix', geonames(5304391), [], null, arizonaLocations],
  ['us-az-phoenix-sunnyslope', 'Phoenix · Sunnyslope', 'Sunnyslope', 'Arizona, EE. UU.', 'US',
    33.56587, -112.06515, 'America/Phoenix', geonames(5316286), [], null, arizonaLocations],
  ['us-az-show-low', 'Show Low', 'Show Low', 'Arizona, EE. UU.', 'US',
    34.25421, -110.02983, 'America/Phoenix', geonames(5314245), [], null, arizonaLocations],
  ['us-az-yuma', 'Yuma', 'Yuma', 'Arizona, EE. UU.', 'US',
    32.72532, -114.6244, 'America/Phoenix', geonames(5322053), [], null, arizonaLocations],
  ['us-nc-lumberton', 'Lumberton', 'Lumberton', 'Carolina del Norte, EE. UU.', 'US',
    34.61834, -79.01045, 'America/New_York', geonames(4477525),
    [source('Registro del IRS · Nonprofit Explorer', 'https://projects.propublica.org/nonprofits/organizations/264704749'),
      source('NC OneMap · Registro de inmuebles', 'https://services.nconemap.gov/secure/rest/services/NC1Map_Parcels/MapServer/1')]],
  ['us-sc-north-charleston', 'North Charleston', 'North Charleston', 'Carolina del Sur, EE. UU.', 'US',
    32.85462, -79.97481, 'America/New_York', geonames(4589387),
    [source('Registro del IRS · Congregación', 'https://projects.propublica.org/nonprofits/organizations/320558348'),
      source('Registro del IRS · Ministerio regional', 'https://projects.propublica.org/nonprofits/organizations/820726118'),
      source('Charleston County · Registro de inmuebles', 'https://www.charlestoncounty.gov/property-info.php')]],
  ['us-sc-columbia', 'Columbia', 'Columbia', 'Carolina del Sur, EE. UU.', 'US',
    34.00071, -81.03481, 'America/New_York', geonames(4575352), [mayGallery]],
  ['us-sc-greenville', 'Greenville', 'Greenville', 'Carolina del Sur, EE. UU.', 'US',
    34.85262, -82.39401, 'America/New_York', geonames(4580543), [southCarolinaCongregations]],
  ['us-sc-seneca', 'Seneca', 'Seneca', 'Carolina del Sur, EE. UU.', 'US',
    34.68566, -82.9532, 'America/New_York', geonames(4595346), [southCarolinaCongregations]],
  ['us-sc-spartanburg', 'Spartanburg', 'Spartanburg', 'Carolina del Sur, EE. UU.', 'US',
    34.94957, -81.93205, 'America/New_York', geonames(4597200), [southCarolinaCongregations]],
  ['us-nm-albuquerque', 'Albuquerque', 'Albuquerque', 'Nuevo México, EE. UU.', 'US',
    35.08449, -106.65114, 'America/Denver', geonames(5454711), [mayGallery]],
  ['us-ri-providence', 'Providence', 'Providence', 'Rhode Island, EE. UU.', 'US',
    41.82399, -71.41283, 'America/New_York', geonames(5224151),
    [source('Registro del IRS · Congregación de Providence', 'https://projects.propublica.org/nonprofits/organizations/933581661'),
      centenario('se-consagra-un-templo-mas-para-la-gloria-de-dios-en-la-union-americana-rhode-island-tu-tiempo-llego')]],
  ['us-va-woodbridge', 'Woodbridge', 'Woodbridge', 'Virginia, EE. UU.', 'US',
    38.65817, -77.2497, 'America/New_York', geonames(4794457), [mayGallery]],
  ['co-quindio-quimbaya', 'Quimbaya', 'Quimbaya', 'Quindío, Colombia', 'CO',
    4.62406, -75.7627, 'America/Bogota', geonames(3671098), [mayGallery]],
  ['mx-jal-guadalajara-bethel', 'Guadalajara · Bethel', 'Guadalajara', 'Jalisco, México', 'MX',
    20.69048, -103.27234, 'America/Mexico_City', geonames(13401751),
    [centenario('bethel-en-alegria-espiritual-soy-el-hijo-de-un-rey'),
      source('OpenStreetMap · Lugar de culto en El Bethel', 'https://www.openstreetmap.org/way/480542836')]],
  ['mx-bc-tijuana-valle-dorado', 'Tijuana · Valle Dorado', 'Valle Dorado', 'Baja California, México', 'MX',
    32.41028, -116.95889, 'America/Tijuana', geonames(8864644),
    [source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+VALLE+DORADO+Tijuana+Baja+California'),
      congregation('https://www.facebook.com/lldmvdtj/'),
      source('Congregación de Valle Dorado · Información pública', 'https://www.facebook.com/lldmvdtj/about/'),
      source('Congregación de Valle Dorado · Alabanza', valleDoradoRecording.url)], null, null, [valleDoradoRecording]],
  ['mx-jal-ixtlahuacan-del-rio', 'Ixtlahuacán del Río · San José', 'Ixtlahuacán del Río', 'Jalisco, México', 'MX',
    20.8639, -103.23924, 'America/Mexico_City', geonames(4004274),
    [source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps?cid=17806384245833366874'),
      source('Fuente complementaria · Sede de culto', 'https://volviendoalabiblia.com.mx/iglesia/templo-iglesia-la-luz-del-mundo/')]],
  ['ca-on-ottawa', 'Ottawa', 'Ottawa', 'Ontario, Canadá', 'CA',
    45.41117, -75.69812, 'America/Toronto', geonames(6094817),
    [centenario('ottawa-se-engalana-con-amor-y-devocion-para-recibir-el-centenario-de-la-luz-del-mundo'),
      source('Canada Revenue Agency · Registro de organizaciones benéficas', 'https://apps.cra-arc.gc.ca/ebci/hacc/srch/pub/bscSrch?q.srchNmFltr=La%20Luz%20del%20Mundo'),
      source('Google Maps · Ficha pública en Vanier', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Ottawa+Ontario+Canada'),
      congregation('https://www.facebook.com/lldmottawa/'),
      source('Congregación de Ottawa · Grabación del coro', ottawaChoir.url)], null, null, [ottawaChoir]],
  ['co-bogota-paraiso', 'Bogotá · El Paraíso', 'Bogotá', 'Bogotá D. C., Colombia', 'CO',
    4.60971, -74.08175, 'America/Bogota', geonames(3688689),
    [centenario('bogota-se-une-a-la-celebracion-del-centenario'),
      source('Ficha pública · Congregación El Paraíso', 'https://www.findglocal.com/CO/Bogot%C3%A1/218321204695428/La-Luz-del-mundo-El-Para%C3%ADso')],
  ],
  ['co-medellin-centro', 'Medellín · Centro', 'Medellín', 'Antioquia, Colombia', 'CO',
    6.245, -75.57151, 'America/Bogota', geonames(3674962),
    [centenario('el-consejo-de-dios-llega-a-la-nacion-colombiana')],
    'https://www.facebook.com/p/Iglesia-La-Luz-del-Mundo-Medell%C3%ADn-Centro-Colombia-100064357855591/',
    'https://lldm-medellincentro.blogspot.com/'],
  ['us-hi-kapaa', 'Kapaʻa · Kauaʻi', 'Kapaʻa', 'Hawái, EE. UU.', 'US',
    22.07521, -159.31895, 'Pacific/Honolulu', geonames(5848280), [],
    'https://www.facebook.com/LLDMKauaiHawaii/'],
  ['mx-mor-tlaquiltenango', 'Tlaquiltenango', 'Tlaquiltenango', 'Morelos, México', 'MX',
    18.63315, -99.16282, 'America/Mexico_City', geonames(3515373),
    [centenario('tlaquiltenango-he-aqui-un-templo-para-la-gloria-de-dios')]],
  ['mx-slp-ciudad-valles-vista-hermosa', 'Ciudad Valles · Vista Hermosa', 'Ciudad Valles', 'San Luis Potosí, México', 'MX',
    21.99631, -99.01093, 'America/Mexico_City', geonames(3483849),
    [centenario('unidos-para-alabar-a-dios-y-ser-instruidos-en-su-palabra')]],
  ['mx-nl-nino-artillero', 'Monterrey · Niño Artillero', 'Monterrey', 'Nuevo León, México', 'MX',
    25.71381, -100.32699, 'America/Monterrey', geonames(13295997),
    [centenario('servicio-de-alabanza-y-adoracion-a-dios-en-la-col-nino-artillero'),
      source('Directorio de establecimientos · Iglesia La Luz del Mundo', 'https://mexicoo.mx/iglesia-la-luz-del-mundo-3008291')]],
]

const usStreets = [
  ['us-in-indianapolis', 'Indianápolis', 'Indianápolis', 'Indiana', '2842 Shelby St, Indianapolis, IN 46203',
    39.725300241836, -86.139641048481, 'America/Indiana/Indianapolis',
    [source('LLDM News · Inauguración de la congregación', 'https://lldmnews.com/4489-2/'),
      source('Registro del IRS · Nonprofit Explorer', 'https://projects.propublica.org/nonprofits/organizations/611932489'),
      source('OpenStreetMap · Edificio de culto en Shelby Street', 'https://www.openstreetmap.org/way/958945369'),
      source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+2842+Shelby+St+Indianapolis+IN')]],
  ['us-wi-milwaukee', 'Milwaukee', 'Milwaukee', 'Wisconsin', '1316 S Cesar E Chavez Dr, Milwaukee, WI 53204',
    43.017887067615, -87.932992050506, 'America/Chicago',
    [source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+1310+S+16th+St+Milwaukee+WI'),
      source('Registro del IRS · Nonprofit Explorer', 'https://projects.propublica.org/nonprofits/organizations/391708464')]],
  ['us-mn-minneapolis', 'Minneapolis', 'Minneapolis', 'Minnesota', '3100 Columbus Ave S, Minneapolis, MN 55407',
    44.946624149231, -93.26401120703, 'America/Chicago',
    [mayGallery, source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Minneapolis+Minnesota')]],
  ['us-mn-saint-paul', 'Saint Paul', 'Saint Paul', 'Minnesota', '284 Bates Ave, Saint Paul, MN 55106',
    44.955270591709, -93.068183472834, 'America/Chicago',
    [centenario('saint-paul-minnesota-un-nuevo-capitulo-en-el-ano-del-centenario'),
      source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+del+Mundo+Saint+Paul+Minnesota')]],
  ['us-ne-omaha', 'Omaha', 'Omaha', 'Nebraska', '565 S 24th St, Omaha, NE 68102',
    41.254276131301, -95.946843891203, 'America/Chicago',
    [source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps/search/?api=1&query=Iglesia+La+Luz+Del+Mundo+Berea+Omaha+Nebraska'),
      source('OpenStreetMap · Referencia de South 24th Street', 'https://www.openstreetmap.org/way/165662847')]],
  ['us-ny-queens', 'Queens · Jackson Heights', 'Queens', 'Nueva York', '37-38 92nd St, Jackson Heights, NY 11372',
    40.749744815404, -73.874913411674, 'America/New_York',
    [source('Archivo de la congregación · Dirección publicada', 'https://github.com/LldmQueens/LldmQueens.github.io/blob/e4a819416610898fb23304058ecbd2d20bbdb643/en_contact.html'),
      source('Google Maps · Ficha pública del templo', 'https://www.google.com/maps?q=Iglesia+La+Luz+del+Mundo+3738+92nd+Street+Jackson+Heights+NY')]],
  ['us-az-avondale', 'Avondale', 'Avondale', 'Arizona', '7 E Kinderman Dr, Avondale, AZ 85323',
    33.437080245767, -112.349547911917, 'America/Phoenix',
    [centenario('en-avondale-la-luz-del-mundo-abre-sus-puertas-diariamente'),
      congregation('https://www.facebook.com/lldmavondale/')], null, arizonaLocations],
  ['us-az-tucson', 'Tucson', 'Tucson', 'Arizona', '201 E 31st St, Tucson, AZ 85713',
    32.197640503151, -110.9668115399, 'America/Phoenix',
    [centenario('un-recinto-preparado-con-amor-para-recibir-bendiciones-de-dios-en-tucson-arizona'),
      source('OpenStreetMap · Edificio de culto', 'https://www.openstreetmap.org/way/1013236301'),
      congregation('https://www.facebook.com/people/La-Luz-del-Mundo-en-Tucson/100066795352117/')],
    null, arizonaLocations, [tucsonAnniversary]],
  ['us-nv-north-las-vegas', 'North Las Vegas', 'North Las Vegas', 'Nevada', '2784 N Martin Luther King Blvd, North Las Vegas, NV 89032',
    36.21034494, -115.16092301, 'America/Los_Angeles',
    [source('MapQuest · Dirección publicada', 'https://www.mapquest.com/us/nevada/la-luz-del-mundo-291014332'),
      source('SuperPages · Sede de North Las Vegas', 'https://www.superpages.com/north-las-vegas-nv/bpp/la-luz-del-mundo-482029327')],
    'https://www.facebook.com/people/LLDM-North-Las-Vegas/100081832136458/', null, [northLasVegasAnniversary]],
  ['us-wa-seattle', 'Seattle', 'Seattle', 'Washington', '4515 Rainier Ave S, Seattle, WA 98118',
    47.56260495, -122.28786604, 'America/Los_Angeles',
    [centenario('anuncian-las-buenas-nuevas-de-salvacion-de-seattle-ee-uu'),
      source('ChamberofCommerce.com · Sede de Seattle', 'https://www.chamberofcommerce.com/business-directory/washington/seattle/church/2013419177-iglesia-la-luz-del-mundo'),
      source('MapQuest · Dirección publicada', 'https://www.mapquest.com/us/washington/luz-del-mundo-12582734')],
    'https://www.facebook.com/lldmseattlewa/'],
  ['us-tx-austin-3rd-street', 'Austin · 3rd Street', 'Austin', 'Texas', '1120 E 3rd St, Austin, TX 78702',
    30.26200941, -97.73251130, 'America/Chicago', [],
    'https://www.facebook.com/p/LLDM-Austin-3rd-Street-100064403427099/', 'https://lldmaustin.org/'],
  ['us-tx-austin-north', 'Austin · Norte', 'Austin', 'Texas', '507 E Wonsley Dr, Austin, TX 78753',
    30.34445223, -97.70072400, 'America/Chicago',
    [centenario('bautismos-en-agua-en-north-austin-texas-la-luz-del-mundo-celebra-centenario'),
      source('Ficha pública · Congregación de Austin', 'https://www.findglocal.com/US/Austin/129430193829979/LLDM-Austin'),
      source('ChamberofCommerce.com · Sede de Austin Norte', 'https://www.chamberofcommerce.com/business-directory/texas/austin/church/2004621701-the-light-of-the-world-la-luz-del-mundo')],
  ],
]

const sourcesWithDestinations = (sources, facebook, officialSite) => [
  ...sources,
  ...(facebook ? [congregation(facebook)] : []),
  ...(officialSite ? [congregation(officialSite)] : []),
]

export const regionalFollowupBroadcasts = [
  {
    id: 'lldm-france-paris-lyon-new-year-recording', publisher: 'La Lumière du Monde · Francia',
    label: 'Grabación · Saludo de París y Lyon',
    url: 'https://www.facebook.com/reel/1288354843058321/', kind: 'watch',
    provider: 'facebook', state: 'ended', reviewed_on,
  },
]

export const regionalFollowupCongregations = [
  {
    slug: 'fr-val-de-marne-lhay-les-roses', name: 'París · L’Haÿ-les-Roses', locality: 'L’Haÿ-les-Roses',
    region: 'Isla de Francia, Francia', country_code: 'FR', time_zone: 'Europe/Paris',
    address: '58 Boulevard Paul Vaillant Couturier, 94240 L’Haÿ-les-Roses, France',
    latitude: 48.780377, longitude: 2.340987, precision: 'street', position_attribution: 'osm', reviewed_on,
    sources: [
      source('Annuaire des entreprises · SIREN 904 056 447', 'https://recherche-entreprises.api.gouv.fr/search?q=904056447'),
      centenario('estudios-biblicos-en-paris-francia-fortalecen-la-fe-de-la-congregacion'),
      source('Google Maps · Ficha pública de la congregación', 'https://www.google.com/maps/search/?api=1&query=%C3%89glise+La+Lumi%C3%A8re+du+Monde+L%E2%80%99Ha%C3%BF-les-Roses+France'),
      source('OpenStreetMap · Boulevard Paul Vaillant Couturier 58', 'https://www.openstreetmap.org/node/8270283138'),
      congregation('https://www.facebook.com/people/La-Lumi%C3%A8re-du-Monde-France/100064418483498/'),
      source('Congregación de París · Dirección publicada', 'https://www.facebook.com/profile.php?id=100064418483498&sk=about_contact_and_basic_info'),
      source(parisChoir.label, parisChoir.url),
      source(parisCentennial.label, parisCentennial.url),
      source(parisPlusPres.label, parisPlusPres.url),
      source(parisCentennialGala.label, parisCentennialGala.url),
    ],
    schedules: [],
    destinations: [parisChoir, parisCentennial, parisPlusPres, parisCentennialGala],
  },
  ...localities.map(([
    slug, name, locality, region, country_code, latitude, longitude, time_zone, pointSource, sources, facebook, officialSite, recordings = [],
  ]) => ({
    slug, name, locality, region, country_code, latitude, longitude, time_zone, reviewed_on,
    precision: 'locality',
    position_attribution: pointSource.url.startsWith('https://www.geonames.org/') ? 'geonames' : 'osm',
    sources: [...sourcesWithDestinations(sources, facebook, officialSite), pointSource],
    schedules: [],
    destinations: [...recordings, ...destinations(slug, facebook, officialSite)],
  })),
  ...usStreets.map(([
    slug, name, locality, state, address, latitude, longitude, time_zone, sources, facebook, officialSite, recordings = [],
  ]) => ({
    slug, name, locality, region: `${state}, EE. UU.`, country_code: 'US', address,
    latitude, longitude, time_zone, reviewed_on, precision: 'street',
    sources: [
      ...sourcesWithDestinations(sources, facebook, officialSite),
      census(address),
      ...recordings.map(recording => source('Grabación de la congregación', recording.url)),
    ],
    schedules: [],
    destinations: [...destinations(slug, facebook, officialSite), ...recordings],
  })),
]
