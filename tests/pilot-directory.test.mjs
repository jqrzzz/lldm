import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pilotDirectory } from '../lib/pilot-directory.mjs'
import { hasMapPoint, rankedWatchLinks } from '../lib/viewer.mjs'
import { churchPhotoFor } from '../lib/directory-data/church-photos.mjs'
import { hondurasCongregations } from '../lib/directory-data/honduras.mjs'
import { centenarioRegionalCongregations } from '../lib/directory-data/centenario-regional.mjs'
import { colombiaCongregations } from '../lib/directory-data/colombia.mjs'
import { floridaCongregations } from '../lib/directory-data/florida.mjs'
import { georgiaNorthCarolinaCongregations } from '../lib/directory-data/georgia-carolinas.mjs'
import { newYorkNewJerseyCongregations } from '../lib/directory-data/new-york-new-jersey.mjs'
import { houstonCanalRecordings, texasExpansionCongregations } from '../lib/directory-data/texas-expansion.mjs'

test('the reviewed pilot keeps approximate pins, attributable sources, and public links separate from live status', () => {
  assert.ok(pilotDirectory.churches.length > 1)
  assert.deepEqual(new Set(pilotDirectory.churches.map(church => church.country_code)), new Set([
    'AR', 'AU', 'BE', 'BO', 'BR', 'BZ', 'CA', 'CH', 'CL', 'CO', 'CR', 'DE', 'DO', 'EC', 'ES', 'FR', 'GB',
    'GQ', 'GT', 'HN', 'IL', 'IT', 'MX', 'MZ', 'NI', 'NL', 'NZ', 'PA', 'PE', 'PL', 'PR', 'PT', 'PY', 'ST', 'SV', 'US', 'UY', 'VE',
  ]))
  const nationalCity = pilotDirectory.churches.find(church => church.slug === 'national-city')
  assert.equal(nationalCity.address, '605 E 8th St, National City, CA 91950')
  assert.ok(nationalCity.sources.some(source => source.url === 'https://www.facebook.com/lldmnationalcity/'))
  assert.equal(nationalCity.destinations.length, 2)
  const [nationalCityRecording, nationalCityArchive] = rankedWatchLinks(nationalCity.destinations)
  assert.equal(nationalCityRecording.kind, 'watch')
  assert.equal(nationalCityRecording.state, 'ended')
  assert.equal(nationalCityRecording.url, 'https://www.facebook.com/reel/1309414488028619/')
  assert.equal(nationalCityRecording.label, 'Ver grabación · 25 may. 2026')
  assert.ok(nationalCity.sources.some(source => source.url === nationalCityRecording.url))
  assert.equal(nationalCityArchive.kind, 'watch')
  assert.equal(nationalCityArchive.state, 'ended')
  assert.equal(nationalCityArchive.url, 'https://www.facebook.com/100067185921653/videos/1098533826893874')
  assert.equal(nationalCityArchive.label, 'Grabación · 10 ago. 2016')
  assert.ok(nationalCity.sources.some(source => source.url === nationalCityArchive.url))
  const nationalCityPhoto = churchPhotoFor(nationalCity)
  assert.equal(nationalCityPhoto.src, '/church-photos/national-city.jpg')
  assert.equal(nationalCityPhoto.author, 'Roman Eugeniusz')
  assert.equal(nationalCityPhoto.license, 'CC BY-SA 3.0')
  assert.equal(churchPhotoFor({ ...nationalCity, sources: [] }), null)
  const malabo = pilotDirectory.churches.find(church => church.slug === 'gq-malabo')
  const timbabe = pilotDirectory.churches.find(church => church.slug === 'gq-malabo-timbabe')
  assert.equal(malabo.locality, 'Ela Nguema')
  assert.ok(malabo.sources.some(source => source.url === 'https://www.openstreetmap.org/way/197139838'))
  assert.ok(timbabe.sources.some(source => source.url === 'https://www.geonames.org/2309527/'))
  assert.deepEqual(malabo.destinations.map(destination => destination.url), [
    'https://www.facebook.com/reel/1521010919525711/',
    'https://www.facebook.com/reel/2156337898269738/',
    'https://www.facebook.com/61553222822488/videos/382008304914467/',
  ])
  const israel = pilotDirectory.churches.filter(church => church.country_code === 'IL')
  assert.deepEqual(israel.map(church => church.slug).sort(), ['il-nazareth', 'il-tel-aviv'])
  for (const church of israel) {
    assert.equal(church.time_zone, 'Asia/Jerusalem')
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.deepEqual(church.schedules, [])
    assert.deepEqual(church.destinations, [])
  }
  const nazareth = israel.find(church => church.slug === 'il-nazareth')
  assert.equal(nazareth.address, 'P852+CR, Nazareth, Israel')
  assert.ok(nazareth.sources.some(source => source.url === 'https://www.openstreetmap.org/way/1084413917'))
  const telAviv = israel.find(church => church.slug === 'il-tel-aviv')
  assert.equal(telAviv.address, '87 Levinski St, Tel Aviv-Yafo, Israel')
  assert.ok(telAviv.sources.some(source => source.url === 'https://www.openstreetmap.org/node/2079222167'))
  const sanAntonio = pilotDirectory.churches.find(church => church.slug === 'san-antonio')
  assert.deepEqual(sanAntonio.destinations.map(link => link.url), ['https://www.lldmsat.org/'])
  const houston = pilotDirectory.churches.find(church => church.slug === 'us-tx-houston-central')
  assert.deepEqual(houston.destinations.map(link => link.url), [
    'https://www.youtube.com/channel/UC0pWIUTOqVky7m32bOYkwgQ',
    'https://lldmhoustoncentral.org/',
  ])
  assert.equal(houston.destinations[0].state, 'unknown')
  assert.deepEqual(houston.schedules.map(rule => [rule.weekday, rule.time]), [[7, '10:00'], [7, '17:00']])
  assert.equal(pilotDirectory.broadcasts.find(link => link.id === 'lldm-youtube').url, 'https://www.youtube.com/@IglesiaLaLuzdelMundo')
  const northAustin = pilotDirectory.churches.find(church => church.slug === 'us-tx-austin-north')
  assert.equal(northAustin.precision, 'street')
  assert.equal(northAustin.address, '507 E Wonsley Dr, Austin, TX 78753')
  const vallejo = pilotDirectory.churches.find(church => church.slug === 'vallejo')
  assert.equal(vallejo.address, 'Avenida Insurgentes Norte 1113, Vallejo, 07870 Gustavo A. Madero, Ciudad de México')
  assert.equal(vallejo.precision, 'street')
  assert.equal(vallejo.position_attribution, 'inegi')
  assert.deepEqual(vallejo.destinations.map(link => link.url), [
    'https://www.youtube.com/c/ElMensajeroLLDMVallejo', 'https://lldmvallejo.org/',
  ])
  assert.equal(vallejo.destinations[0].state, 'unknown')
  assert.ok(vallejo.sources.some(source => source.url === 'https://www.facebook.com/VallejoLLDM'))
  const melbourne = pilotDirectory.churches.find(church => church.slug === 'au-vic-melbourne-tullamarine')
  assert.equal(melbourne.address, 'Unit 8, 9 Lindaway Place, Tullamarine VIC 3043')
  assert.equal(melbourne.precision, 'street')
  assert.ok(melbourne.sources.some(source => source.url === 'https://www.openstreetmap.org/node/12419396177'))
  assert.deepEqual(melbourne.schedules.map(rule => [rule.weekday, rule.time]), [[7, '10:00']])
  assert.deepEqual(melbourne.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/548691784673149/',
    'https://www.facebook.com/reel/875043684525051/',
    'https://www.facebook.com/reel/1244550916036696/',
    'https://www.facebook.com/reel/1861442437398779/',
  ])
  const brisbane = pilotDirectory.churches.find(church => church.slug === 'au-qld-brisbane-carina')
  assert.equal(brisbane.address, '270 Stanley Road, Carina QLD 4152')
  assert.equal(brisbane.time_zone, 'Australia/Brisbane')
  assert.equal(brisbane.precision, 'street')
  assert.ok(brisbane.sources.some(source => source.url === 'https://www.openstreetmap.org/node/6292375830'))
  assert.deepEqual(brisbane.schedules, [])
  assert.deepEqual(brisbane.destinations, [])
  const alburyWodonga = pilotDirectory.churches.find(church => church.slug === 'au-albury-wodonga')
  assert.equal(alburyWodonga.precision, 'locality')
  assert.equal(alburyWodonga.position_attribution, 'abs')
  assert.equal(alburyWodonga.address, undefined)
  assert.deepEqual(alburyWodonga.destinations, [])
  const replay = pilotDirectory.broadcasts.find(link => link.id === 'centenario-guapiles-replay')
  assert.equal(replay.state, 'ended')
  assert.equal(replay.label, 'Grabación · 8 nov. 2026')
  assert.equal(replay.url, 'https://www.facebook.com/122129853470955253/videos/1617458167061062/')
  const puertoReplay = pilotDirectory.broadcasts.find(link => link.id === 'centenario-puerto-la-libertad-replay')
  assert.equal(puertoReplay.label, 'Grabación · 29 nov. 2026')
  assert.equal(puertoReplay.url, 'https://www.facebook.com/122129853470955253/videos/1139103082044719/')
  const centenarioChannel = pilotDirectory.broadcasts.find(link => link.id === 'centenario-facebook-broadcasts')
  assert.equal(centenarioChannel.url, 'https://www.facebook.com/lldmcentenario/live/')
  assert.equal(centenarioChannel.state, 'unknown')
  assert.equal(centenarioChannel.kind, 'channel')
  assert.equal(rankedWatchLinks([puertoReplay, centenarioChannel])[0], centenarioChannel)
  const baptismReplay = pilotDirectory.broadcasts.find(link => link.id === 'lldm-jalisco-lazaro-cardenas-baptism-replay')
  assert.equal(baptismReplay.state, 'ended')
  assert.equal(baptismReplay.label, 'Grabación · 7 sep. 2025')
  assert.equal(baptismReplay.url, 'https://www.facebook.com/LldmLCardenas/videos/1898690304009413/')
  const tala = pilotDirectory.churches.find(church => church.slug === 'mx-jal-tala-jacarandas')
  assert.equal(tala.precision, 'street')
  assert.match(tala.address, /Emiliano Zapata 47/)
  const ciudadGuzman = pilotDirectory.churches.find(church => church.slug === 'mx-jal-ciudad-guzman')
  assert.equal(ciudadGuzman.precision, 'locality')
  assert.equal(ciudadGuzman.address, undefined)
  const puntaDeMita = pilotDirectory.churches.find(church => church.slug === 'mx-nay-punta-de-mita-corral-del-risco')
  assert.equal(puntaDeMita.time_zone, 'America/Bahia_Banderas')
  assert.equal(puntaDeMita.precision, 'street')
  assert.equal(puntaDeMita.address, undefined)
  const houstonCanal = pilotDirectory.churches.find(church => church.slug === 'us-tx-houston-canal')
  assert.equal(houstonCanal.address, '4719 Canal St, Houston, TX 77011')
  assert.equal(houstonCanal.precision, 'street')
  assert.equal(houstonCanal.destinations[0].url, 'https://www.facebook.com/lldmcanalhouston/')
  const henderson = pilotDirectory.churches.find(church => church.slug === 'us-nv-henderson')
  assert.equal(henderson.precision, 'locality')
  assert.equal(henderson.address, undefined)
  assert.equal(henderson.destinations[0].id, 'us-nv-henderson-may-2026-recording')
  const reno = pilotDirectory.churches.find(church => church.slug === 'us-nv-reno')
  assert.equal(reno.address, '516 Denslowe Dr, Reno, NV 89512')
  assert.equal(reno.precision, 'street')
  assert.ok(reno.sources.some(source => source.url === 'https://www.openstreetmap.org/node/12289518870'))
  assert.deepEqual(reno.destinations, [])
  const eastChicago = pilotDirectory.churches.find(church => church.slug === 'us-in-east-chicago')
  assert.equal(eastChicago.precision, 'locality')
  assert.equal(eastChicago.address, undefined)
  assert.deepEqual(eastChicago.destinations, [])
  assert.equal(eastChicago.time_zone, 'America/Chicago')
  const indianapolis = pilotDirectory.churches.find(church => church.slug === 'us-in-indianapolis')
  assert.equal(indianapolis.time_zone, 'America/Indiana/Indianapolis')
  assert.equal(indianapolis.address, '2842 Shelby St, Indianapolis, IN 46203')
  assert.equal(indianapolis.precision, 'street')
  assert.ok(indianapolis.sources.some(source => source.url === 'https://www.openstreetmap.org/way/958945369'))
  const missionStreet = pilotDirectory.churches.find(church => church.slug === 'us-ca-san-francisco')
  assert.equal(missionStreet.address, '3199 Mission St, San Francisco, CA 94110')
  assert.deepEqual(missionStreet.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/3004298593247825/',
    'https://www.facebook.com/lldmsfo/',
  ])
  const fallbrook = pilotDirectory.churches.find(church => church.slug === 'us-ca-fallbrook')
  assert.equal(fallbrook.precision, 'street')
  assert.equal(fallbrook.address, '290 N Main Ave, Fallbrook, CA 92028')
  assert.deepEqual(fallbrook.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/532449608321502/',
    'https://www.facebook.com/reel/272876486951892/',
    'https://www.facebook.com/reel/2036086066605342/',
  ])
  const southBay = pilotDirectory.churches.find(church => church.slug === 'us-ca-san-diego-south-bay')
  assert.equal(southBay.address, '635 Beyer Way, San Diego, CA 92154')
  assert.deepEqual(southBay.destinations, [])
  const escondido = pilotDirectory.churches.find(church => church.slug === 'us-ca-escondido')
  assert.equal(escondido.address, '345 W 7th Ave, Escondido, CA 92025')
  const redlands = pilotDirectory.churches.find(church => church.slug === 'us-ca-redlands')
  assert.equal(redlands.precision, 'street')
  assert.equal(redlands.address, '302 S 4th St, Redlands, CA 92373')
  assert.equal(redlands.position_attribution, 'osm')
  const huntingtonPark = pilotDirectory.churches.find(church => church.slug === 'us-ca-huntington-park')
  assert.equal(huntingtonPark.precision, 'street')
  assert.equal(huntingtonPark.address, '6828 Rugby Ave, Huntington Park, CA 90255')
  assert.ok(huntingtonPark.sources.some(source => source.name.endsWith('320346726')))
  const elCentro = pilotDirectory.churches.find(church => church.slug === 'us-ca-el-centro')
  assert.deepEqual(elCentro.destinations.map(link => link.kind), ['watch', 'watch', 'watch', 'watch', 'channel'])
  assert.deepEqual(elCentro.destinations.filter(link => link.kind === 'watch').map(link => link.url), [
    'https://www.facebook.com/reel/8828008350616718/', 'https://www.facebook.com/reel/1890907818888744/',
    'https://www.facebook.com/reel/447192674798310/',
    'https://www.facebook.com/reel/1270351531182283/',
  ])
  const salinas = pilotDirectory.churches.find(church => church.slug === 'us-ca-salinas')
  assert.equal(salinas.destinations[0].url, 'https://www.facebook.com/reel/1563652007537189/')
  assert.equal(salinas.destinations[0].state, 'ended')
  const perris = pilotDirectory.churches.find(church => church.slug === 'us-ca-perris')
  assert.deepEqual(perris.destinations.map(link => link.kind), ['watch', 'watch', 'channel'])
  assert.equal(perris.destinations[0].url, 'https://www.facebook.com/reel/654297090807091/')
  assert.equal(perris.destinations[1].url, 'https://www.facebook.com/reel/223753850472391/')
  const queens = pilotDirectory.churches.find(church => church.slug === 'us-ny-queens')
  assert.equal(queens.address, '37-38 92nd St, Jackson Heights, NY 11372')
  assert.equal(queens.time_zone, 'America/New_York')
  for (const [slug, address, osmPath] of [
    ['us-ca-gilroy', '7299 Eigleberry St, Gilroy, CA 95020', 'way/1465010119'],
    ['us-ca-palmdale', '37707 Palm Vista Ave, Palmdale, CA 93550', 'way/13434221'],
    ['us-ny-buffalo', '1092 Walden Ave, Buffalo, NY 14211', 'node/8457901802'],
    ['us-ca-orange', '305 W Almond Ave, Orange, CA 92866', 'way/982887727'],
    ['us-ca-santa-ana', '512 E Santa Ana Blvd, Santa Ana, CA 92701', 'node/5514948756'],
  ]) {
    const church = pilotDirectory.churches.find(church => church.slug === slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/${osmPath}`))
  }
  const highland = pilotDirectory.churches.find(church => church.slug === 'us-ca-san-bernardino-highland')
  const eStreet = pilotDirectory.churches.find(church => church.slug === 'us-ca-san-bernardino')
  assert.equal(highland.address, '248 W Highland Ave, San Bernardino, CA 92405')
  assert.equal(eStreet.address, '736 N E St, San Bernardino, CA 92410')
  assert.notEqual(highland.latitude, eStreet.latitude)
  for (const slug of ['us-ca-fontana', 'us-ca-west-los-angeles', 'us-md-frederick', 'us-wi-madison']) {
    const church = pilotDirectory.churches.find(church => church.slug === slug)
    assert.equal(church.precision, 'locality')
    assert.equal(church.position_attribution, 'geonames')
    assert.equal(church.address, undefined)
    assert.deepEqual(church.destinations, [])
  }
  const spain = pilotDirectory.churches.filter(church => church.country_code === 'ES')
  assert.equal(spain.length, 45)
  assert.equal(spain.filter(church => church.address && church.precision === 'street').length, 38)
  assert.equal(spain.find(church => church.slug === 'es-fuengirola').precision, 'street')
  const barcelona = spain.find(church => church.slug === 'es-barcelona')
  assert.equal(barcelona.precision, 'street')
  assert.equal(barcelona.address, undefined)
  const reus = spain.find(church => church.slug === 'es-reus')
  assert.equal(reus.address, 'Carrer del Camí Vell de Salou 43, 43205 Reus')
  assert.equal(reus.position_attribution, 'cartociudad')
  const madrid = spain.find(church => church.slug === 'es-madrid')
  assert.equal(madrid.address, 'Paseo de Santa María de la Cabeza 75, 28045 Madrid')
  const [madridRecording, madridChannel] = madrid.destinations
  assert.equal(madridRecording.kind, 'watch')
  assert.equal(madridRecording.state, 'ended')
  assert.equal(madridRecording.label, 'Grabación · Escuela dominical')
  assert.match(madridRecording.url, /\/2819809195021096\/$/)
  assert.equal(madridChannel.kind, 'channel')
  const getafe = spain.find(church => church.slug === 'es-getafe')
  const santAndreu = spain.find(church => church.slug === 'es-sant-andreu-de-la-barca')
  assert.equal(getafe.address, 'Calle Cedra 35, 28903 Getafe')
  assert.equal(santAndreu.address, 'Carretera de Barcelona 56, 08740 Sant Andreu de la Barca')
  assert.ok([getafe, santAndreu].every(church => church.position_attribution === 'osm'))
  assert.equal(spain.find(church => church.slug === 'es-el-fraile-tenerife').time_zone, 'Atlantic/Canary')
  const lewisham = pilotDirectory.churches.find(church => church.slug === 'gb-london-lewisham')
  assert.equal(lewisham.address, 'Limes Hall, Limes Grove, London SE13 6DD')
  assert.deepEqual(lewisham.destinations.map(link => link.url), ['https://www.facebook.com/reel/975637974997892/'])
  const oldKentRoad = pilotDirectory.churches.find(church => church.slug === 'gb-london-old-kent-road')
  assert.equal(oldKentRoad.precision, 'building')
  assert.equal(oldKentRoad.position_attribution, 'osm')
  assert.equal(oldKentRoad.address, '155 Old Kent Road, London SE1 5UT')
  assert.ok(oldKentRoad.sources.some(source => source.url === 'https://www.openstreetmap.org/way/455961865'))
  assert.deepEqual(oldKentRoad.schedules, [])
  assert.equal(churchPhotoFor(oldKentRoad).author, 'Stephen Richards')
  assert.equal(churchPhotoFor(oldKentRoad).year, '2013')
  assert.deepEqual(oldKentRoad.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/2330146904409238/',
    'https://www.facebook.com/TlotwUK/videos/931771472823743/',
    'https://www.facebook.com/watch/?v=1804450660985674',
  ])
  const auckland = pilotDirectory.churches.find(church => church.slug === 'nz-auckland')
  assert.equal(auckland.time_zone, 'Pacific/Auckland')
  assert.equal(auckland.precision, 'locality')
  assert.equal(auckland.address, undefined)
  assert.ok(auckland.sources.some(source => source.name.includes('CC63554')))
  assert.deepEqual(auckland.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/1271028254983109/',
    'https://www.facebook.com/reel/1203420757890642/',
    'https://www.facebook.com/reel/1481968856221181/',
    'https://www.facebook.com/reel/2998657547056973/',
    'https://www.facebook.com/tlotwnz/videos/527781434375809/',
  ])
  const paris = pilotDirectory.churches.find(church => church.slug === 'fr-val-de-marne-lhay-les-roses')
  assert.equal(paris.name, 'París · L’Haÿ-les-Roses')
  assert.equal(paris.locality, 'L’Haÿ-les-Roses')
  assert.equal(paris.precision, 'street')
  assert.equal(paris.position_attribution, 'osm')
  assert.equal(paris.address, '58 Boulevard Paul Vaillant Couturier, 94240 L’Haÿ-les-Roses, France')
  assert.ok(paris.sources.some(source => source.url === 'https://recherche-entreprises.api.gouv.fr/search?q=904056447'))
  assert.ok(paris.sources.some(source => source.url === 'https://www.openstreetmap.org/node/8270283138'))
  assert.deepEqual(paris.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/791956636802552/',
    'https://www.facebook.com/reel/1690521569041352/',
    'https://www.facebook.com/reel/726562487138294/',
    'https://www.facebook.com/reel/2522202258249565/',
  ])
  const warsaw = pilotDirectory.churches.find(church => church.slug === 'pl-varsovia')
  assert.equal(warsaw.name, 'Varsovia')
  assert.equal(warsaw.locality, 'Warszawa')
  assert.equal(warsaw.precision, 'locality')
  assert.equal(warsaw.address, undefined)
  assert.ok(warsaw.sources.some(source => source.name === 'MSWiA · Registro religioso 186'))
  const brussels = pilotDirectory.churches.find(church => church.slug === 'be-brussels')
  assert.equal(brussels.precision, 'street')
  assert.equal(brussels.position_attribution, 'osm')
  assert.equal(brussels.address, '29 Boulevard d’Anvers, 1000 Bruxelles')
  assert.deepEqual(brussels.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/1895684321599759/',
    'https://www.facebook.com/reel/2531653740580644/',
    'https://www.facebook.com/reel/2237486293674182/',
  ])
  const amsterdam = pilotDirectory.churches.find(church => church.slug === 'nl-amsterdam')
  assert.equal(amsterdam.name, 'Ámsterdam')
  assert.equal(amsterdam.time_zone, 'Europe/Amsterdam')
  assert.equal(amsterdam.precision, 'street')
  assert.equal(amsterdam.position_attribution, 'osm')
  assert.equal(amsterdam.address, 'Haarlemmerweg 527, 1055 PL Amsterdam')
  assert.ok(amsterdam.sources.some(source => source.name.includes('0363200000119833')))
  assert.ok(amsterdam.sources.some(source => source.url === 'https://www.openstreetmap.org/node/2808544515'))
  assert.deepEqual(amsterdam.destinations, [])
  assert.deepEqual(amsterdam.schedules, [])
  const odivelas = pilotDirectory.churches.find(church => church.slug === 'pt-lisbon-odivelas')
  assert.equal(odivelas.time_zone, 'Europe/Lisbon')
  assert.equal(odivelas.precision, 'street')
  assert.equal(odivelas.address, 'Rua António Maria Bravo 14, 2675-549 Odivelas, Portugal')
  assert.ok(odivelas.sources.some(source => source.url === 'https://www.instagram.com/lldm_lisboa/'))
  assert.deepEqual(odivelas.schedules.map(rule => [rule.weekday, rule.time]), [
    [7, '10:00'], [1, '19:00'], [2, '19:00'], [3, '19:00'], [4, '19:00'], [5, '19:00'], [6, '19:00'],
  ])
  assert.deepEqual(odivelas.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/1518764896546621/', 'https://www.facebook.com/reel/1651731586317522/',
    'https://www.facebook.com/reel/889491077456188/', 'https://www.facebook.com/reel/1585827169680737/',
  ])
  const elvas = pilotDirectory.churches.find(church => church.slug === 'pt-elvas')
  assert.equal(elvas.time_zone, 'Europe/Lisbon')
  assert.equal(elvas.precision, 'street')
  assert.equal(elvas.address, 'Rua do Emigrante 11, 7350-165 Elvas, Portugal')
  assert.ok(elvas.sources.some(source => source.url === 'https://www.facebook.com/profile.php?id=61564984922102'))
  assert.deepEqual(elvas.destinations.map(link => link.url), ['https://www.facebook.com/reel/1235403588450479/'])
  assert.deepEqual(elvas.schedules, [])
  const slugs = new Set()
  for (const church of pilotDirectory.churches) {
    assert.ok(!slugs.has(church.slug))
    slugs.add(church.slug)
    if (church.precision) {
      assert.ok(hasMapPoint(church))
      assert.ok(['locality', 'street', 'building'].includes(church.precision))
      assert.ok(church.sources.length >= 2)
    } else {
      assert.equal(church.latitude, null)
      assert.equal(church.longitude, null)
      assert.ok(church.sources.length)
    }
    assert.match(church.reviewed_on, /^\d{4}-\d{2}-\d{2}$/)
    new Intl.DateTimeFormat('es', { timeZone: church.time_zone })
  }

  const recordingIds = new Set([
    replay.id, puertoReplay.id, baptismReplay.id, madridRecording.id,
    nationalCityRecording.id, nationalCityArchive.id,
    'br-curitiba-revelation-recording', 'br-curitiba-calvary-recording',
    'br-rio-reflection-part-one-recording', 'br-rio-reflection-part-two-recording', 'br-rio-reflection-part-three-recording',
    'lldm-brazil-louvo-tua-vontade-recording', 'it-milan-centenary-recording',
    'it-turin-december-2024-recording', 'it-turin-po-hymn-recording',
    'us-tn-pegram-nashville-choir-recording',
    'de-berlin-november-2023-testimony-recording', 'lldm-france-paris-lyon-new-year-recording',
    'br-rio-anniversary-recording', 'br-rio-baptism-talk-recording', 'br-curitiba-greeting-recording', 'br-curitiba-choir-recording',
    'lldm-brazil-centennial-choir', 'lldm-brazil-encontro-choir', 'lldm-nicaragua-choir-replay',
    'sv-belen-sunday-school-baptism-recording', 'sv-chirilagua-recording',
    'sv-melara-anniversary-recording', 'lldm-el-salvador-western-concert-recording',
    'lldm-el-salvador-el-tamarindo-opening-recording',
    'centenario-plaza-bolivar-replay', 'centenario-un-siglo-de-luz-replay',
    'sv-tonacatepeque-san-jose-las-flores-recording', 'lldm-el-salvador-national-baptism-replay',
    'gt-amatitlan-recording', 'gt-escuintla-el-carmen-recording', 'gt-jutiapa-recording',
    'gt-barberena-choir-recording', 'gt-escuintla-choir-recording', 'gt-jumaytepeque-anniversary-recording',
    'lldm-guatemala-las-pozas-anniversary', 'gt-huehuetenango-la-laguna-greeting',
    'hn-francisco-morazan-ciudad-espana-recording', 'hn-olancho-barrio-ojo-de-agua-recording',
    've-urena-choir-recording', 've-san-fernando-convocation-recording', 'lldm-venezuela-choir-rehearsal',
    've-caracas-greeting-recording', 've-la-victoria-testimony-recording', 've-san-fernando-welcome-recording',
    'lldm-venezuela-san-isidro-preparation-recording',
    'au-sydney-greeting-recording', 'au-sydney-april-2025-recording', 'au-sydney-hymn-recording',
    'au-sydney-centenary-square-recording', 'au-melbourne-anniversary-recording',
    'au-melbourne-tenth-anniversary-recording', 'au-melbourne-seventh-anniversary-recording',
    'au-melbourne-greeting-recording', 'nz-auckland-seventh-anniversary-recording',
    'us-ca-fallbrook-anniversary-greeting-recording', 'us-ca-fallbrook-jubilee-recording',
    'us-ca-fallbrook-birthday-greeting-recording', 'us-ca-perris-youth-greeting-recording',
    'us-ca-el-centro-july-2024-recording', 'us-ca-san-francisco-en-su-corazon-recording',
    'us-ca-el-centro-greeting-recording', 'us-ca-salinas-anniversary-greeting-recording',
    'au-sydney-birthday-greeting-recording', 'nz-auckland-fourth-anniversary-recording',
    'co-medellin-granizal-greeting-recording', 'gt-zacapa-teculutan-anniversary-recording',
    'gt-quiche-chichicastenango-anniversary-recording',
    'lldm-spain-alcantarilla-outreach-choir-recording', 'lldm-spain-alcantarilla-regional-rehearsal-recording',
    'co-pereira-el-remanso-greeting-recording', 'co-pereira-guayacanes-greeting-recording',
    'co-pereira-villa-santana-worship-recording', 'co-pereira-villa-santana-anniversary-recording',
    'co-bello-metropolitan-choir-rehearsal-recording',
    'nz-auckland-centennial-recording', 'nz-auckland-anniversary-recording', 'nz-auckland-11th-anniversary-recording',
    'gb-lewisham-history-recording', 'gb-old-kent-road-centennial-recording',
    'gb-old-kent-road-april-2026-recording', 'gb-old-kent-road-centennial-testimony-recording',
    'ca-surrey-may-service-recording', 'ca-quebec-anniversary-recording', 'ca-ottawa-choir-recording',
    'ca-edmonton-alberta-hymn-recording', 'ca-toronto-anniversary-recording', 'ca-toronto-choir-recording',
    'fr-lhay-paris-choir-recording', 'fr-lhay-paris-centennial-recording',
    'fr-lhay-paris-plus-pres-recording', 'fr-lhay-paris-centennial-gala-recording',
    'be-brussels-outreach-recording', 'de-berlin-anniversary-recording', 'de-berlin-may-2024-recording', 'it-naples-anniversary-recording',
    'be-brussels-july-2026-choir-recording', 'be-brussels-may-2026-greeting-recording',
    'it-naples-august-2021-recording', 'lldm-italy-bari-introduction-recording',
    'ch-vernier-may-2024-recording', 'ch-lausanne-anniversary-recording',
    'ch-vernier-anniversary-recording', 'lldm-switzerland-zurich-greeting-recording',
    'us-hi-hilo-anniversary-recording', 'us-id-nampa-anniversary-recording', 'us-az-phoenix-centennial-recording',
    'us-az-tucson-anniversary-recording', 'us-nv-henderson-may-2026-recording', 'us-nv-north-las-vegas-anniversary-recording',
    'mx-oax-santa-rosa-anniversary-recording',
    'lldm-italy-naples-bari-recording',
    'pt-lisbon-praise-service-recording', 'pt-lisbon-greeting-recording', 'pt-elvas-greeting-recording',
    'pt-lisbon-centenary-recording', 'pt-lisbon-gloria-recording',
    'us-ca-el-centro-december-2024-recording', 'us-ca-el-centro-santa-cena-recording', 'us-ca-perris-may-2025-recording',
    'lldm-argentina-catan-sign-language-recording', 'lldm-argentina-tucuman-mission-recording',
    'py-la-lomita-anniversary-recording', 'lldm-paraguay-villarrica-greeting-recording', 'uy-general-flores-invitation-recording',
    'lldm-belize-congregations-greeting-recording', 'do-hato-invitation-recording', 'do-villa-duarte-anniversary-recording',
    'do-villa-duarte-proverbs-recording', 'do-hato-mayor-greeting-recording',
    'gt-quiche-chipaca-anniversary-recording', 'gt-la-esperanza-quetzaltenango-archive-recording',
    'pr-guayama-new-year-recording', 'pr-ponce-anniversary-recording',
    'cr-heredia-anniversary-recording', 'lldm-costa-rica-caribbean-choir', 'lldm-costa-rica-southern-choir',
    'cr-liberia-centenary-recording', 'cr-siquirres-meeting-recording',
    'pe-lima-sunday-school-excerpt', 'pe-lima-greeting-recording', 'pe-trujillo-greeting-recording', 'lldm-peru-santa-cena-welcome',
    'lldm-peru-lima-centennial-recording',
    'cl-quinta-normal-recording', 'cl-colina-recording', 'cl-maule-recording',
    'cl-villa-hurtado-recording', 'cl-valdivia-choir-recording',
    'cl-nueva-imperial-praise-recording', 'cl-osorno-santa-cena-recording', 'cl-puerto-montt-recording',
    'do-hato-fiesta-recording', 'do-la-romana-baptism-excerpt', 'do-la-romana-ministerial-greeting',
    'ec-ambato-congregation-recording', 'ec-esmeraldas-public-clip', 'ec-guayaquil-sunday-school-excerpt',
    'ec-esmeraldas-gathering-recording', 'lldm-colombia-medellin-7-de-mayo-recording',
    'ec-duran-reading-recording', 'ec-duran-children-hymn-recording', 'ec-duran-year-end-2022-recording', 'lldm-ecuador-benevolence-reflection',
    'ec-machala-24-greeting-recording', 'lldm-ecuador-november-broadcast-replay',
    'lldm-ecuador-november-replay', 'lldm-ecuador-worship-excerpt',
    'pa-la-chorrera-choir-recording', 'pa-david-anniversary-recording', 'pa-las-garzas-greeting-recording',
    'lldm-panama-corriente-grande',
    'pa-guabito-anniversary-recording', 'pa-la-mina-congregation-recording', 'pa-nueva-esperanza-greeting-recording',
    'pa-arraijan-san-jose-temple-recording', 'pa-las-tablas-anniversary-recording', 'pa-tocumen-greeting-recording',
    'lldm-panama-centennial-changuinola',
    'py-lambare-greeting-recording', 'py-la-lomita-greeting-recording', 'py-luque-greeting-recording',
    'lldm-paraguay-greeting-recording',
    'bo-riberalta-greeting-recording', 'bo-trinidad-outreach-recording', 'bo-trinidad-greeting-recording', 'bo-cochabamba-greeting-recording',
    'bo-el-alto-la-paz-choir-recording', 'bo-oruro-baptism-recording', 'bo-las-brisas-greeting-recording',
    'bo-las-brisas-sunday-school-excerpt', 'bo-warnes-greeting-recording', 'bo-warnes-choir-recording', 'bo-tarija-greeting-recording',
    'bo-sucre-greeting-recording', 'bo-yacuiba-greeting-recording',
    'lldm-bolivia-fifty-years-recording', 'lldm-bolivia-centennial-preparations',
    'ar-rafael-castillo-baptism-recording', 'ar-corrientes-greeting-recording', 'ar-mendoza-greeting-recording',
    'ar-mendoza-sign-language-recording',
    'lldm-argentina-choir-excerpt', 'lldm-buenos-aires-december-baptism-recording',
    'uy-general-flores-santa-cena-recording', 'uy-general-flores-greeting-recording',
    'uy-aparicio-saravia-outreach-recording', 'uy-paysandu-first-stone-recording',
    'lldm-uruguay-montevideo-baptism-excerpt', 'lldm-uruguay-rivera-presentation-excerpt',
    'bz-pomona-english-song-recording', 'bz-santa-elena-english-song-recording',
    'bz-orange-walk-invitation-recording', 'lldm-belize-anniversary-recording',
    'pr-guayama-anniversary-recording', 'pr-ponce-hymn-recording', 'pr-ponce-greeting-recording',
    'pr-guayama-believe-in-jesus-recording', 'pr-guayama-2019-visit-recording', 'pr-guayama-2025-birthday-recording',
    'mx-bc-tijuana-valle-dorado-song-recording', 'mx-bc-tijuana-camino-verde-bienaventurados-recording',
    'gq-bata-sunday-school-excerpt', 'gq-bata-temple-inauguration-recording', 'gq-bata-history-recording',
    'gq-bata-presentation-recording', 'gq-ela-nguema-day-of-joy-recording', 'lldm-africa-un-grande-honor-recording',
    'gq-bata-centenary-art-recording', 'lldm-bata-africa-centenary-recording',
    'bo-santa-cruz-palmira-greeting-recording', 'bo-el-alto-la-paz-temple-anniversary-recording',
    'bz-benque-viejo-congregation-recording', 'lldm-belize-santa-cena-2022-recording',
    'gq-ela-nguema-choir-recording', 'gq-ela-nguema-history-recording',
    'lldm-bata-africa-outreach-recording',
    'gq-timbabe-choir-recording', 'gq-niefang-mongo-bible-study-recording', 'lldm-malabo-anniversary-recording',
    'lldm-mozambique-baptism-recording', 'lldm-luanda-baptism-recording',
    'mz-dondo-sunday-school-recording', 'lldm-mozambique-beira-outreach-recording', 'lldm-guinea-bissau-baptism-recording',
    'co-antioquia-caucasia-greeting-recording', 'co-antioquia-sopetran-greeting-recording',
    'co-antioquia-taraza-greeting-recording', 'co-antioquia-vegachi-greeting-recording',
    'co-antioquia-yarumal-greeting-recording', 'co-pereira-alfonso-lopez-anniversary-recording',
    'co-santa-marta-choir-recording', 'co-viterbo-greeting-recording', 'co-ocana-greeting-recording',
    'co-marsella-baptism-recording', 'lldm-colombia-bucaramanga-norte-recording',
    'us-fl-miami-greeting-recording', 'us-fl-miami-anniversary-recording',
    'us-fl-orlando-outreach-recording', 'us-fl-orlando-community-recording',
    'us-fl-bradenton-santa-cena-recording', 'us-fl-bradenton-may-2026-recording', 'lldm-tampa-2019-greeting-recording',
    'us-tx-fort-worth-greeting-recording', 'us-tx-houston-champions-greeting-recording',
    'us-tx-irving-greeting-recording', 'us-tx-waco-district-greeting-recording',
    'us-tx-houston-canal-aprisco-recording', 'us-tx-houston-canal-centenario-recording',
    'lldm-dallas-december-greeting-recording',
    'us-ny-queens-si-oscura-recording', 'us-ny-queens-cada-paso-recording',
    'us-ny-brooklyn-santa-cena-recording', 'us-ny-brooklyn-greeting-recording',
    'us-ny-bay-shore-gratitude-recording', 'us-ny-bay-shore-marina-recording',
    'us-ny-uniondale-choir-recording', 'us-ny-uniondale-roosevelt-recording', 'lldm-new-york-new-rochelle-choir-recording',
    'lldm-new-york-veterans-parade-recording',
    'us-ga-alma-temple-recording', 'us-ga-norcross-choir-recording',
    'us-nc-lexington-new-year-recording', 'us-nc-lexington-century-invitation-recording',
    'ni-juigalpa-recording', 'ni-la-empresa-recording', 'ni-nandasmo-recording', 'ni-posoltega-recording',
    'ni-ometepe-san-marcos-recording', 'ni-ometepe-tichana-recording', 'lldm-nicaragua-el-fortin-recording',
    'lldm-brazil-aflicao-recording', 'lldm-brazil-centennial-testimony-recording',
    'lldm-brazil-brasilia-hymn-recording', 'lldm-brazil-salvador-testimony-recording',
    'es-gijon-meeting-place-recording', 'es-arrecife-lanzarote-recording', 'lldm-spain-tenerife-september-recording',
    'lldm-spain-tenerife-santa-cena-recording', 'lldm-spain-tenerife-outreach-recording',
    'lldm-spain-tenerife-june-2024-service-recording', 'lldm-spain-tenerife-august-2026-welcome-recording',
    'lldm-italy-bari-hymnbook-recording', 'lldm-malabo-may-2026-baptism-recording',
    'lldm-gabon-libreville-hymn-recording',
    'mz-dondo-choir-rehearsal-recording', 'mz-dondo-fellowship-recording', 'mz-dondo-ninth-anniversary-recording',
    'lldm-mozambique-sofala-outreach-recording', 'es-barcelona-may-2024-greeting-recording',
    'co-antioquia-santa-fe-de-antioquia-greeting-recording',
    'co-antioquia-san-carlos-greeting-recording',
  ])
  for (const target of [...pilotDirectory.churches.flatMap(church => church.destinations), ...pilotDirectory.broadcasts]) {
    assert.equal(new URL(target.url).protocol, 'https:')
    assert.equal(target.state, recordingIds.has(target.id) ? 'ended' : 'unknown')
    assert.equal(target.live_until, undefined)
  }
})

test('regional reports distinguish corroborated directions, street estimates and locality pins', () => {
  const saoTome = pilotDirectory.churches.find(church => church.slug === 'st-sao-tome')
  assert.equal(saoTome.country_code, 'ST')
  assert.equal(saoTome.time_zone, 'Africa/Sao_Tome')
  assert.equal(saoTome.precision, 'street')
  assert.equal(saoTome.position_attribution, 'osm')
  assert.equal(saoTome.address, '8PJG+778, São Tomé, São Tomé e Príncipe')
  assert.deepEqual(saoTome.schedules, [])
  assert.deepEqual(saoTome.destinations, [])
  assert.ok(saoTome.sources.some(source => source.url === 'https://www.openstreetmap.org/way/167105961'))
  assert.equal(centenarioRegionalCongregations.length, 26)
  assert.equal(centenarioRegionalCongregations.filter(church => church.destinations.length).length, 3)
  const verifiedAddresses = new Map([
    ['us-ak-anchorage', '106 E Fireweed Ln, Anchorage, AK 99503'],
    ['us-or-canby', '311 N Juniper St, Canby, OR 97013'],
    ['us-or-portland', '4700 NE 105th Ave, Portland, OR 97220'],
    ['us-or-salem', '580 Highland Ave NE, Salem, OR 97301'],
    ['us-or-woodburn', '195 E Lincoln St, Woodburn, OR 97071'],
    ['us-wa-vancouver', '3214 N St, Vancouver, WA 98663'],
    ['us-hi-hilo', '1967 Kinoole St, Hilo, HI 96720'],
    ['us-id-nampa', '323 13th Ave S, Nampa, ID 83651'],
    ['us-or-aurora', '13533 Ehlen Rd NE, Aurora, OR 97002'],
  ])
  const streetEstimates = new Set(['us-hi-hilo', 'us-id-nampa', 'us-or-aurora'])
  for (const church of centenarioRegionalCongregations) {
    const expectedAddress = verifiedAddresses.get(church.slug)
    const estimate = streetEstimates.has(church.slug)
    assert.equal(church.precision, expectedAddress || estimate ? 'street' : 'locality')
    assert.equal(church.address, expectedAddress)
    assert.equal(church.position_attribution, estimate ? 'census' : (expectedAddress ? 'osm' : 'geonames'))
    assert.equal(new URL(church.sources[0].url).hostname, 'www.lldmcentenario.org')
  }
  const arizona = new Map(pilotDirectory.churches.filter(church => church.time_zone === 'America/Phoenix').map(church => [church.slug, church]))
  const phoenix = arizona.get('us-az-phoenix')
  assert.deepEqual(phoenix.schedules.map(rule => [rule.weekday, rule.time]), [[7, '10:00']])
  assert.equal(phoenix.destinations[0].id, 'us-az-phoenix-centennial-recording')
  for (const [slug, address] of [
    ['us-az-avondale', '7 E Kinderman Dr, Avondale, AZ 85323'],
    ['us-az-tucson', '201 E 31st St, Tucson, AZ 85713'],
  ]) {
    const church = arizona.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.destinations[0].kind, 'official_site')
  }
  for (const slug of ['us-az-lake-havasu-city', 'us-az-mesa', 'us-az-phoenix-sunnyslope', 'us-az-show-low', 'us-az-yuma']) {
    const church = arizona.get(slug)
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
    assert.deepEqual(church.destinations.map(link => link.kind), ['official_site'])
  }
})

test('Latin American venue listings distinguish directions, area pins and public congregation pages', () => {
  const churches = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  const caracas = churches.get('ve-caracas')
  assert.ok(caracas.sources.some(source => source.url === 'https://www.facebook.com/LaLuzDelMundoCaracasVenezuela/'))
  const laVictoria = churches.get('ve-apure-la-victoria')
  const urena = churches.get('ve-urena')
  const sanFernando = churches.get('ve-san-fernando-de-apure')
  const venezuela = [...churches.values()].filter(church => church.country_code === 'VE')
  assert.equal(venezuela.length, 7)
  for (const church of venezuela) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Caracas')
  }
  for (const church of [laVictoria, urena]) {
    assert.equal(church.precision, 'locality')
    assert.equal(church.position_attribution, 'geonames')
    assert.equal(church.address, undefined)
  }
  for (const [slug, address] of [
    ['ve-caracas', 'G37C+GFH, Caracas, Distrito Capital, Venezuela'],
    ['ve-barinas', 'JQRM+4F, Barinas, Venezuela'],
    ['ve-carabobo-valencia', '42VJ+J5P, Valencia, Carabobo, Venezuela'],
    ['ve-falcon-coro', '98J5+FMC, Coro, Falcón, Venezuela'],
    ['ve-san-fernando-de-apure', 'VGG9+6Q9, San Fernando de Apure, Venezuela'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.equal(church.address, address)
  }
  for (const [church, videoIds] of [
    [caracas, ['217600825835796']],
    [laVictoria, ['1395476302448069']],
    [urena, ['1018485750400237']],
    [sanFernando, ['1213710680508067', '2971387749687474']],
  ]) {
    assert.equal(church.destinations.length, videoIds.length)
    for (const [index, recording] of church.destinations.entries()) {
      assert.equal(recording.kind, 'watch')
      assert.equal(recording.state, 'ended')
      assert.ok(recording.url.endsWith(`/${videoIds[index]}/`))
      assert.ok(church.sources.some(source => source.url === recording.url))
    }
  }
  for (const slug of ['ve-barinas', 've-carabobo-valencia', 've-falcon-coro']) {
    assert.deepEqual(churches.get(slug).destinations, [])
  }
  const venezuelaPublisher = pilotDirectory.broadcasts.find(link => link.id === 'lldm-venezuela-reels')
  assert.equal(venezuelaPublisher.kind, 'channel')
  assert.equal(venezuelaPublisher.state, 'unknown')
  const venezuelaChoir = pilotDirectory.broadcasts.find(link => link.id === 'lldm-venezuela-choir-rehearsal')
  assert.equal(venezuelaChoir.kind, 'watch')
  assert.equal(venezuelaChoir.state, 'ended')
  const sanIsidroRecording = pilotDirectory.broadcasts.find(link => link.id === 'lldm-venezuela-san-isidro-preparation-recording')
  assert.equal(sanIsidroRecording.kind, 'watch')
  assert.equal(sanIsidroRecording.state, 'ended')
  assert.equal(urena.sources.filter(source => source.url.includes('query_place_id=')).length, 2)
  assert.notEqual(urena.latitude, sanFernando.latitude)
  const marroquin = churches.get('co-cali-marroquin')
  const laureano = churches.get('co-cali-laureano-gomez')
  const sanJoseDePare = churches.get('co-san-jose-de-pare')
  assert.equal(marroquin.locality, 'Cali')
  assert.notEqual(marroquin.longitude, laureano.longitude)
  assert.equal(marroquin.precision, 'locality')
  assert.equal(marroquin.position_attribution, 'geonames')
  assert.equal(marroquin.address, undefined)
  assert.deepEqual(marroquin.destinations, [])
  assert.equal(sanJoseDePare.precision, 'street')
  assert.equal(sanJoseDePare.position_attribution, 'osm')
  assert.equal(sanJoseDePare.address, 'XC7M+VH, San José de Pare, Boyacá, Colombia')
  assert.ok(sanJoseDePare.sources.some(source => source.url === 'https://www.openstreetmap.org/way/799358163'))
  assert.deepEqual(sanJoseDePare.destinations, [])
  const granizal = churches.get('co-medellin-granizal')
  assert.equal(granizal.precision, 'street')
  assert.equal(granizal.position_attribution, 'osm')
  assert.equal(granizal.address, 'Calle 104 #39B-21, Medellín')
  assert.equal(granizal.destinations[0].url, 'https://www.facebook.com/LldmDistrito1Col/videos/1080355426156545/')
  assert.equal(granizal.destinations[0].state, 'ended')
  const quiroga = churches.get('co-bogota-quiroga-sur')
  assert.equal(quiroga.precision, 'locality')
  assert.equal(quiroga.address, undefined)
  const pereiraSlugs = [
    'co-pereira-alfonso-lopez', 'co-pereira-villa-navarra', 'co-pereira-villa-santana',
    'co-pereira-el-remanso', 'co-pereira-guayacanes',
  ]
  const pereira = pereiraSlugs.map(slug => churches.get(slug))
  assert.equal(new Set(pereira.map(church => church.latitude)).size, 5)
  assert.ok(pereira.slice(0, 2).every(church => church.precision === 'locality' && !church.address))
  for (const [slug, code, locality, osmId] of [
    ['co-pereira-villa-santana', 'Q8XM+C5', 'Pereira, Risaralda', '75566717'],
    ['co-pereira-el-remanso', 'Q8QH+3J', 'Pereira, Risaralda', '817584879'],
    ['co-pereira-guayacanes', 'Q7V7+RJ', 'Pereira, Risaralda', '697003415'],
    ['co-bello-hermosa-provincia', '8FW4+54', 'Bello, Antioquia', '273116743'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, `${code}, ${locality}, Colombia`)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/way/${osmId}`))
    assert.ok(church.destinations.some(link => link.kind === 'watch'))
    assert.ok(church.destinations.filter(link => link.kind === 'watch').every(link => link.state === 'ended'))
  }
  const caracoli = churches.get('co-bogota-caracoli')
  assert.equal(caracoli.precision, 'street')
  assert.equal(caracoli.address, undefined)
  assert.equal(caracoli.destinations[0].state, 'unknown')
  const barranquilla = churches.get('co-barranquilla')
  assert.notEqual(barranquilla.latitude, churches.get('co-atlantico-soledad').latitude)
  assert.equal(barranquilla.precision, 'locality')
  assert.equal(barranquilla.address, undefined)
  const sopetran = churches.get('co-antioquia-sopetran')
  assert.equal(sopetran.time_zone, 'America/Bogota')
  assert.ok(sopetran.sources.some(source => source.url === 'https://www.geonames.org/11885795/'))
  assert.equal(sopetran.destinations[0].url, 'https://www.facebook.com/reel/315718954043761/')
  for (const [slug, placeId, reelId] of [
    ['co-antioquia-santa-fe-de-antioquia', '3689816', '1205481866858242'],
    ['co-antioquia-san-carlos', '3670000', '762194685190576'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
    assert.equal(church.time_zone, 'America/Bogota')
    assert.ok(church.sources.some(source => source.url === `https://www.geonames.org/${placeId}/`))
    assert.equal(church.destinations[0].url, `https://www.facebook.com/reel/${reelId}/`)
    assert.equal(church.destinations[0].state, 'ended')
  }
  const neiva = churches.get('co-neiva')
  assert.equal(neiva.precision, 'locality')
  assert.equal(neiva.address, undefined)
  assert.deepEqual(neiva.destinations, [])
  const zona5 = churches.get('gt-guatemala-ciudad-de-guatemala')
  assert.equal(zona5.precision, 'street')
  assert.equal(zona5.address, undefined)
  assert.ok(zona5.sources.some(source => source.url === 'https://www.openstreetmap.org/way/405342604'))
  const sanNicolas = churches.get('sv-san-miguel-san-nicolas')
  const sanCarlos = churches.get('sv-san-miguel-san-carlos')
  assert.notEqual(sanNicolas.latitude, sanCarlos.latitude)
  assert.notEqual(sanNicolas.destinations[0].url, sanCarlos.destinations[0].url)
  const elSalvador = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-el-salvador')
  assert.equal(elSalvador.url, 'https://www.facebook.com/LaLuzdelMundoElSalvador/reels/')
  assert.equal(elSalvador.state, 'unknown')
})

test('Florida names the corroborated addresses, marks Pensacola approximate and credits Tampa recordings by city', () => {
  assert.equal(floridaCongregations.length, 7)
  const addresses = new Map([
    ['us-fl-bradenton', '1202 Manatee Ave E, Bradenton, FL 34208'],
    ['us-fl-miami', '815 SW 12th Ave, Miami, FL 33130'],
    ['us-fl-orlando', '6415 Winegard Rd, Orlando, FL 32809'],
    ['us-fl-pensacola', '6 E Johnson Ave, Pensacola, FL 32534'],
    ['us-fl-quincy', '2489 Pat Thomas Pkwy, Quincy, FL 32351'],
    ['us-fl-lake-worth-beach', '231 N Federal Hwy, Lake Worth Beach, FL 33460'],
    ['us-fl-tampa-busch', '1919 E Busch Blvd, Tampa, FL 33612'],
  ])
  for (const church of floridaCongregations) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.country_code, 'US')
    assert.equal(church.precision, 'street')
    assert.equal(church.address, addresses.get(church.slug))
    assert.equal(church.time_zone, church.slug === 'us-fl-pensacola' ? 'America/Chicago' : 'America/New_York')
    assert.deepEqual(church.schedules, [])
    if (church.slug === 'us-fl-quincy') {
      const photo = churchPhotoFor(church)
      assert.equal(photo.year, '2026')
      assert.ok(church.sources.some(source => source.url === photo.source))
    } else {
      assert.ok(church.sources.some(source => source.url.startsWith('https://geocoding.geo.census.gov/')))
    }
    for (const target of church.destinations) {
      assert.equal(target.kind, 'watch')
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  assert.equal(floridaCongregations.flatMap(church => church.destinations).length, 6)
  const tampaGreeting = pilotDirectory.broadcasts.find(target => target.id === 'lldm-tampa-2019-greeting-recording')
  assert.equal(tampaGreeting.publisher, 'La Luz del Mundo · Tampa')
  assert.equal(tampaGreeting.state, 'ended')
})

test('Texas credits its recordings and distinguishes separate venues and approximate pins', () => {
  const sumner = pilotDirectory.churches.find(church => church.slug === 'us-tx-sumner')
  assert.equal(sumner.address, '9959 FM 79, Sumner, TX 75486')
  assert.equal(sumner.precision, 'street')
  assert.equal(sumner.time_zone, 'America/Chicago')
  assert.ok(sumner.sources.some(source => source.url === 'https://www.openstreetmap.org/way/207698526'))
  assert.deepEqual(sumner.schedules, [])
  assert.deepEqual(sumner.destinations, [])
  const bySlug = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  const elPaso = bySlug.get('us-tx-el-paso-idalia')
  const canutillo = bySlug.get('us-tx-canutillo')
  assert.equal(elPaso.address, '3130 Idalia Ave, El Paso, TX 79930')
  assert.equal(canutillo.address, '109 McKnight Rd, Canutillo, TX 79835')
  assert.equal(elPaso.time_zone, 'America/Denver')
  assert.equal(canutillo.time_zone, 'America/Denver')
  assert.equal(bySlug.get('us-tx-pasadena').name, 'Pasadena, Texas')
  assert.equal(bySlug.get('us-ca-pasadena').name, 'Pasadena')

  const centerville = bySlug.get('us-tx-garland-centerville')
  assert.equal(centerville.address, undefined)
  assert.equal(centerville.precision, 'street')
  assert.notEqual(centerville.longitude, bySlug.get('us-tx-garland-first').longitude)
  for (const slug of ['us-tx-houston-champions', 'us-tx-houston-humble', 'us-tx-mission']) {
    const church = bySlug.get(slug)
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
  }

  for (const church of texasExpansionCongregations) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.position_attribution, church.precision === 'street' ? 'osm' : 'geonames')
    assert.deepEqual(church.schedules, [])
    for (const target of church.destinations) {
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  const canal = bySlug.get('us-tx-houston-canal')
  for (const recording of houstonCanalRecordings) {
    assert.ok(canal.destinations.includes(recording))
    assert.ok(canal.sources.some(source => source.url === recording.url))
  }
  const dallasGreeting = pilotDirectory.broadcasts.find(target => target.id === 'lldm-dallas-december-greeting-recording')
  assert.equal(dallasGreeting.publisher, 'La Luz del Mundo · Dallas')
  assert.equal(dallasGreeting.state, 'ended')
})

test('New York and New Jersey preserve address confidence and attribute regional recordings', () => {
  const bySlug = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  const confirmedAddresses = new Map([
    ['us-ny-albany', '373 Central Ave, Albany, NY 12206'],
    ['us-ny-bay-shore', '66 Candlewood Rd, Bay Shore, NY 11706'],
    ['us-ny-buffalo', '1092 Walden Ave, Buffalo, NY 14211'],
    ['us-ny-rochester-dewey', '1446 Dewey Ave, Rochester, NY 14615'],
    ['us-nj-jersey-city', '11 Paterson St, Jersey City, NJ 07307'],
  ])
  for (const church of newYorkNewJerseyCongregations) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.address, confirmedAddresses.get(church.slug))
    assert.equal(church.time_zone, 'America/New_York')
    assert.deepEqual(church.schedules, [])
    assert.equal(church.position_attribution, church.precision === 'street' ? 'osm' : 'geonames')
  }
  const uniondale = bySlug.get('us-ny-uniondale')
  assert.equal(uniondale.precision, 'locality')
  assert.equal(bySlug.get('us-nj-hamilton').precision, 'locality')
  assert.equal(bySlug.get('us-nj-pleasantville').precision, 'street')
  assert.ok(!bySlug.has('us-ny-rochester-child'))
  for (const [slug, count] of [
    ['us-ny-queens', 2], ['us-ny-brooklyn-sunset-park', 2], ['us-ny-bay-shore', 2], [uniondale.slug, 2],
  ]) {
    const church = bySlug.get(slug)
    const recordings = church.destinations.filter(target => target.kind === 'watch')
    assert.equal(recordings.length, count)
    for (const target of recordings) {
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  const uniondalePrimary = rankedWatchLinks(uniondale.destinations)[0]
  assert.equal(uniondalePrimary.url, 'https://www.facebook.com/lldmuniondaleny/live/')
  assert.equal(uniondalePrimary.state, 'unknown')
  const parade = pilotDirectory.broadcasts.find(target => target.id === 'lldm-new-york-new-rochelle-choir-recording')
  assert.equal(parade.publisher, 'La Luz del Mundo · Nueva York')
  assert.ok(!pilotDirectory.churches.some(church => church.slug === 'us-ny-new-rochelle'))
})

test('Georgia and the Carolinas distinguish the Lexingtons, corroborated addresses and street estimates', () => {
  const bySlug = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  const lexingtonGeorgia = bySlug.get('us-ga-lexington')
  const lexingtonNorthCarolina = bySlug.get('us-nc-lexington')
  assert.notEqual(lexingtonGeorgia.name, lexingtonNorthCarolina.name)
  assert.equal(lexingtonGeorgia.address, undefined)
  assert.equal(lexingtonNorthCarolina.address, '330 N Church St, Lexington, NC 27292')
  assert.equal(bySlug.get('us-ga-flowery-branch').address, '5977 Spout Springs Rd, Flowery Branch, GA 30542')
  assert.equal(bySlug.get('us-ga-gainesville').address, '2137 Spring Rd, Gainesville, GA 30504')
  assert.equal(bySlug.get('us-nc-charlotte').address, '9645 Parkton Rd, Charlotte, NC 28215')
  assert.equal(bySlug.get('us-nc-winston-salem').address, undefined)
  assert.ok(!bySlug.has('us-nc-garner'))
  for (const church of georgiaNorthCarolinaCongregations) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/New_York')
    assert.deepEqual(church.schedules, [])
    for (const target of church.destinations) {
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  assert.equal(georgiaNorthCarolinaCongregations.flatMap(church => church.destinations).length, 4)
  for (const slug of ['us-nc-lumberton', 'us-sc-greenville']) {
    const church = bySlug.get(slug)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.equal(church.address, undefined)
    assert.deepEqual(church.destinations, [])
  }
})

test('Colombia attributes street and locality estimates and credits the district recording', () => {
  assert.equal(colombiaCongregations.length, 19)
  const reviewedStreets = new Map([
    ['co-fusagasuga', [630040328, '8JWV+24, Fusagasugá, Colombia']],
    ['co-girardot', [727424922, '855X+33, Girardot, Cundinamarca, Colombia']],
    ['co-palmira', [414284212, 'Calle 42 #13-71, Palmira, Valle del Cauca, Colombia']],
    ['co-tulua', [577838368, '3QXW+QP, Tuluá, Colombia']],
    ['co-tunja', [1432325064, 'GMH2+VH, Tunja, Boyacá, Colombia']],
  ])
  for (const church of colombiaCongregations) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.country_code, 'CO')
    assert.equal(church.time_zone, 'America/Bogota')
    const [way, address] = reviewedStreets.get(church.slug) ?? []
    assert.equal(church.precision, way ? 'street' : 'locality')
    assert.equal(church.position_attribution, way ? 'osm' : 'geonames')
    assert.equal(church.address, address)
    assert.deepEqual(church.schedules, [])
    assert.ok(church.sources.some(source => way
      ? source.url === `https://www.openstreetmap.org/way/${way}`
      : source.url.startsWith('https://www.geonames.org/')))
    for (const destination of church.destinations) {
      assert.equal(destination.kind, 'watch')
      assert.equal(destination.state, 'ended')
      assert.ok(church.sources.some(source => source.url === destination.url))
    }
  }
  const ocaña = colombiaCongregations.find(church => church.slug === 'co-ocana')
  assert.equal(ocaña.region, 'Norte de Santander, Colombia')
  const marsella = colombiaCongregations.find(church => church.slug === 'co-marsella')
  assert.equal(marsella.destinations[0].url, 'https://www.facebook.com/reel/1607882203210809/')
  const districtRecording = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-colombia-bucaramanga-norte-recording')
  assert.equal(districtRecording.publisher, 'La Luz del Mundo · Distrito 7 Colombia')
  assert.equal(districtRecording.state, 'ended')
  const sevenMay = pilotDirectory.churches.find(church => church.slug === 'co-medellin-7-de-mayo')
  const medellinRecording = sevenMay.destinations.find(destination => destination.id === 'lldm-colombia-medellin-7-de-mayo-recording')
  assert.equal(medellinRecording.url, 'https://www.facebook.com/reel/1074360033663152/')
  assert.ok(sevenMay.sources.some(source => source.url === medellinRecording.url))
  assert.ok(!pilotDirectory.broadcasts.some(destination => destination.id === medellinRecording.id))
  assert.equal(medellinRecording.state, 'ended')
  for (const [slug, address, osmId] of [
    ['co-medellin-7-de-mayo', '797M+MJ, Medellín, Antioquia, Colombia', '279258702'],
    ['co-medellin-moravia', '7CHM+C5, Medellín, Antioquia, Colombia', '174389079'],
    ['co-popayan', 'FCQF+JF, Popayán, Cauca, Colombia', '65478745'],
  ]) {
    const church = pilotDirectory.churches.find(entry => entry.slug === slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/way/${osmId}`))
  }
})

test('Mozambique distinguishes tested directions and locality pins from regional recordings', () => {
  const maputo = pilotDirectory.churches.find(church => church.slug === 'mz-maputo')
  assert.ok(hasMapPoint(maputo))
  assert.equal(maputo.country_code, 'MZ')
  assert.equal(maputo.time_zone, 'Africa/Maputo')
  assert.equal(maputo.precision, 'street')
  assert.equal(maputo.position_attribution, 'osm')
  assert.equal(maputo.address, '3H4W+C3V, Maputo, Moçambique')
  assert.deepEqual(maputo.schedules, [])
  assert.ok(maputo.sources.some(source => source.url === 'https://www.openstreetmap.org/way/255783928'))
  assert.deepEqual(maputo.destinations, [])
  const dondo = pilotDirectory.churches.find(church => church.slug === 'mz-dondo')
  assert.ok(hasMapPoint(dondo))
  assert.equal(dondo.country_code, 'MZ')
  assert.equal(dondo.time_zone, 'Africa/Maputo')
  assert.equal(dondo.precision, 'locality')
  assert.equal(dondo.address, undefined)
  assert.deepEqual(dondo.schedules, [])
  assert.ok(dondo.sources.some(source => source.url === 'https://www.geonames.org/1024696/'))
  const [sundaySchool] = dondo.destinations
  assert.equal(sundaySchool.url, 'https://www.facebook.com/reel/2265891887304596/')
  assert.equal(sundaySchool.state, 'ended')
  assert.ok(dondo.sources.some(source => source.url === sundaySchool.url))
  assert.equal(pilotDirectory.churches.some(church => church.country_code === 'AO'), false)
  assert.equal(pilotDirectory.churches.some(church => church.country_code === 'GW'), false)
  const mozambique = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-mozambique-baptism-recording')
  assert.equal(mozambique.publisher, 'Lectura Semanal Biblia')
  assert.match(mozambique.label, /Mozambique/)
  assert.equal(mozambique.state, 'ended')
  const luanda = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-luanda-baptism-recording')
  assert.equal(luanda.publisher, 'La Luz del Mundo · Bata')
  assert.match(luanda.label, /Luanda, Angola/)
  assert.equal(luanda.state, 'ended')
  const beira = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-mozambique-beira-outreach-recording')
  assert.equal(beira.publisher, 'La Luz del Mundo · Beira, Mozambique')
  assert.equal(beira.state, 'ended')
  const guineaBissau = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-guinea-bissau-baptism-recording')
  assert.equal(guineaBissau.publisher, 'La Luz del Mundo · Jurisdicción de África')
  assert.equal(guineaBissau.state, 'ended')
})

test('Equatorial Guinea keeps corroborated directions and area estimates distinct', () => {
  const churches = new Map(pilotDirectory.churches.filter(church => church.country_code === 'GQ')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 4)
  const elaNguema = churches.get('gq-malabo')
  assert.equal(elaNguema.address, 'QR42+46, Malabo, Guinea Ecuatorial')
  assert.equal(elaNguema.precision, 'street')
  assert.equal(elaNguema.position_attribution, 'osm')
  assert.equal(elaNguema.destinations.length, 3)
  const bata = churches.get('gq-bata')
  assert.equal(bata.address, 'VQ4Q+GHW, Bata, Guinea Ecuatorial')
  assert.equal(bata.precision, 'street')
  assert.equal(bata.position_attribution, 'osm')
  assert.ok(bata.sources.some(source => source.url === 'https://www.openstreetmap.org/way/623682973'))
  assert.ok(bata.destinations.some(destination => destination.url === 'https://www.facebook.com/reel/1011135331407923/'))
  const mongo = churches.get('gq-niefang-mongo')
  assert.equal(mongo.locality, 'Distrito de Niefang')
  assert.ok(mongo.sources.some(source => source.url === 'https://www.geonames.org/12168421/'))
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'Africa/Malabo')
    assert.deepEqual(church.schedules, [])
    if (church !== elaNguema && church !== bata) {
      assert.equal(church.precision, 'locality')
      assert.equal(church.address, undefined)
      assert.ok(church.destinations.length > 0)
    }
    for (const target of church.destinations) {
      assert.equal(target.kind, 'watch')
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  assert.equal(pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-malabo-anniversary-recording').state, 'ended')
  const regionalChoir = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-africa-un-grande-honor-recording')
  assert.equal(regionalChoir.state, 'ended')
  assert.equal(regionalChoir.publisher, 'La Luz del Mundo · Ela Nguema')
})

test('Puerto Rico keeps the two worship locations approximate and links local recordings', () => {
  const churches = pilotDirectory.churches.filter(church => church.country_code === 'PR')
  assert.deepEqual(churches.map(church => church.slug), ['pr-guayama', 'pr-ponce'])
  for (const church of churches) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Puerto_Rico')
    assert.deepEqual(church.schedules, [])
    for (const target of church.destinations) {
      assert.equal(target.kind, 'watch')
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  const [guayama, ponce] = churches
  assert.equal(guayama.precision, 'street')
  assert.equal(guayama.position_attribution, 'osm')
  assert.equal(guayama.address, 'XVMM+FM, Guayama, Puerto Rico')
  assert.equal(ponce.precision, 'locality')
  assert.equal(ponce.position_attribution, 'geonames')
  assert.equal(ponce.address, undefined)
  assert.deepEqual(guayama.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/552735407912930/', 'https://www.facebook.com/reel/1576968999691609/',
    'https://www.facebook.com/LldmPuertoRico/videos/m%C3%A1s-el-que-cree-en-jes%C3%BAs-en-memoria-de-dios-estar%C3%A1/2154791964601346/',
    'https://www.facebook.com/LldmPuertoRico/videos/2565167963777085/',
    'https://www.facebook.com/reel/1052007146778975/',
  ])
  assert.equal(ponce.destinations.length, 3)
  assert.equal(ponce.destinations[0].url, 'https://www.facebook.com/reel/307320173943678/')
  assert.equal(ponce.destinations[2].url, 'https://www.facebook.com/reel/1701693787373026/')
})

test('Belize separates approximate church locations from national videos and local recordings', () => {
  const churches = new Map(pilotDirectory.churches.filter(church => church.country_code === 'BZ')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 10)
  const addresses = new Map([
    ['bz-belize-city', 'GQ2V+RC9, Belize City, Belize'],
    ['bz-belmopan', '10 Tangerine St, Belmopan, Belize'],
    ['bz-pomona', 'XMV2+X56, Pomona, Belize'],
    ['bz-duck-run-1', '6X8P+X66, Duck Run 1, Cayo, Belize'],
  ])
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Belize')
    assert.equal(church.address, addresses.get(church.slug))
    assert.equal(church.precision, addresses.has(church.slug) ? 'street' : 'locality')
    assert.equal(church.position_attribution, addresses.has(church.slug) ? 'osm' : 'geonames')
    assert.deepEqual(church.schedules, [])
    for (const target of church.destinations) {
      assert.equal(target.kind, 'watch')
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  assert.notEqual(churches.get('bz-pomona').longitude, churches.get('bz-dangriga').longitude)
  assert.equal(churches.get('bz-san-pedro').latitude, 17.91598)
  assert.equal(churches.get('bz-belize-city').destinations.length, 0)
  assert.equal(churches.get('bz-benque-viejo').destinations[0].url, 'https://www.facebook.com/reel/7859056154218548/')
  const broadcasts = pilotDirectory.broadcasts.filter(destination => destination.id.startsWith('lldm-belize-'))
  assert.deepEqual(broadcasts.map(({ kind, state }) => [kind, state]), [
    ['watch', 'ended'], ['watch', 'ended'], ['watch', 'ended'], ['channel', 'unknown'],
  ])
  assert.equal(broadcasts[0].url, 'https://www.facebook.com/reel/1211529287224459/')
  assert.equal(broadcasts[2].label, 'Video breve · Santa Cena 2022')
})

test('Uruguay keeps the Montevideo sites distinct and preserves the Paysandú locality estimate', () => {
  const churches = new Map(pilotDirectory.churches.filter(church => church.country_code === 'UY')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 3)
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Montevideo')
    assert.deepEqual(church.schedules, [])
    for (const target of church.destinations) {
      assert.equal(target.kind, 'watch')
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  const flores = churches.get('uy-montevideo-general-flores')
  const saravia = churches.get('uy-montevideo-aparicio-saravia')
  const paysandu = churches.get('uy-paysandu')
  assert.equal(flores.address, 'Avenida General Flores 2580, Montevideo, Uruguay')
  assert.ok([flores, saravia].every(church => church.precision === 'street' && church.position_attribution === 'osm'))
  assert.notEqual(flores.latitude, saravia.latitude)
  assert.equal(saravia.address, '5R8P+267, Montevideo, Uruguay')
  assert.equal(paysandu.precision, 'locality')
  assert.equal(paysandu.position_attribution, 'geonames')
  assert.equal(paysandu.address, undefined)
  assert.ok(flores.destinations.some(link => link.url === 'https://www.facebook.com/reel/1211352869743257/'))
  assert.equal([...churches.values()].flatMap(church => church.destinations).length, 5)
  const broadcasts = pilotDirectory.broadcasts.filter(destination => destination.id.startsWith('lldm-uruguay-'))
  assert.equal(broadcasts.length, 2)
  assert.ok(broadcasts.every(destination => destination.kind === 'watch' && destination.state === 'ended'))
  assert.match(broadcasts[1].label, /Departamento de Rivera/)
})

test('Argentina keeps the capital and provincial Buenos Aires congregations distinct', () => {
  const churches = new Map(pilotDirectory.churches.filter(church => church.country_code === 'AR')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 8)
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.deepEqual(church.schedules, [])
    for (const target of church.destinations) {
      assert.equal(target.kind, 'watch')
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  const castillo = churches.get('ar-buenos-aires')
  const lugano = churches.get('ar-caba-villa-lugano')
  const virreyDelPino = churches.get('ar-ba-virrey-del-pino')
  const alejandroKorn = churches.get('ar-ba-alejandro-korn')
  assert.equal(castillo.address, 'Coronel Aguirre 2519, Rafael Castillo, Buenos Aires, Argentina')
  assert.equal(lugano.address, 'Avenida Castañares 5030, Ciudad Autónoma de Buenos Aires, Argentina')
  assert.equal(virreyDelPino.address, 'José María Cortina 12188, Virrey del Pino, Buenos Aires, Argentina')
  assert.equal(castillo.locality, 'Rafael Castillo')
  assert.equal(lugano.locality, 'Villa Lugano')
  assert.equal(virreyDelPino.locality, 'Virrey del Pino')
  assert.equal(alejandroKorn.locality, 'Alejandro Korn')
  assert.notEqual(virreyDelPino.longitude, castillo.longitude)
  assert.equal(alejandroKorn.address, 'Mansilla 902, Alejandro Korn, Buenos Aires, Argentina')
  assert.notEqual(castillo.region, lugano.region)
  assert.ok([castillo, lugano, virreyDelPino, alejandroKorn]
    .every(church => church.precision === 'street' && church.position_attribution === 'osm'))
  assert.ok(lugano.sources.some(source => new URL(source.url).hostname === 'servicios.usig.buenosaires.gob.ar'))
  assert.ok(virreyDelPino.sources.some(source => new URL(source.url).hostname === 'apis.datos.gob.ar'))
  assert.equal([...churches.values()].filter(church => church.address).length, 7)
  for (const [slug, address, osmWay] of [
    ['ar-corrientes', 'F5GC+F3, Corrientes, Argentina', 1070300007],
    ['ar-mendoza', 'José Hernández 1857, Guaymallén, Mendoza, Argentina', 163088698],
    ['ar-salta', '6H54+67, Salta, Argentina', 196242250],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/way/${osmWay}`))
  }
  assert.equal(churches.get('ar-misiones-posadas').precision, 'locality')
  assert.equal(churches.get('ar-misiones-posadas').time_zone, 'America/Argentina/Cordoba')
  const mendoza = churches.get('ar-mendoza')
  assert.equal(mendoza.time_zone, 'America/Argentina/Mendoza')
  assert.equal(mendoza.locality, 'Guaymallén')
  assert.ok(mendoza.sources.some(source => new URL(source.url).hostname === 'apis.datos.gob.ar'))
  assert.deepEqual(mendoza.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/1378273113417294/', 'https://www.facebook.com/reel/293820939717933/',
  ])
  const broadcasts = pilotDirectory.broadcasts.filter(destination => ['lldm-argentina-', 'lldm-buenos-aires-']
    .some(prefix => destination.id.startsWith(prefix)))
  assert.deepEqual(broadcasts.map(({ kind, state }) => [kind, state]), [
    ['watch', 'ended'], ['watch', 'ended'], ['watch', 'ended'], ['channel', 'unknown'], ['watch', 'ended'], ['channel', 'unknown'],
  ])
  assert.deepEqual(broadcasts.slice(0, 2).map(link => link.url), [
    'https://www.facebook.com/reel/2367683880435878/', 'https://www.facebook.com/reel/812105476395578/',
  ])
})

test('Bolivia separates verified directions, neighborhood pins and recorded events', () => {
  const churches = new Map(pilotDirectory.churches.filter(church => church.country_code === 'BO')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 13)
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/La_Paz')
    assert.deepEqual(church.schedules, [])
    for (const target of church.destinations) {
      assert.equal(target.kind, 'watch')
      assert.equal(target.state, 'ended')
      assert.ok(church.sources.some(source => source.url === target.url))
    }
  }
  const lasBrisas = churches.get('bo-santa-cruz-las-brisas')
  assert.equal(lasBrisas.address, 'Calle Río Madera 160, Santa Cruz de la Sierra, Bolivia')
  assert.equal(lasBrisas.precision, 'street')
  assert.equal(lasBrisas.position_attribution, 'osm')
  assert.equal(lasBrisas.destinations[0].id, 'bo-las-brisas-sunday-school-excerpt')
  const palmira = churches.get('bo-santa-cruz-palmira')
  assert.equal(palmira.locality, 'Santa Cruz de la Sierra')
  assert.equal(palmira.precision, 'locality')
  assert.equal(palmira.address, undefined)
  assert.notEqual(palmira.latitude, lasBrisas.latitude)
  assert.ok(palmira.sources.some(source => source.url === 'https://www.openstreetmap.org/node/415163462'))
  assert.equal(churches.get('bo-el-alto').destinations[1].url, 'https://www.facebook.com/reel/1524078477938542/')
  const reviewedRoutes = new Map([
    ['bo-beni-riberalta', 'XXH4+5M7, Riberalta, Bolivia'],
    ['bo-beni-trinidad', '54FP+W3F, Trinidad, Bolivia'],
    ['bo-cochabamba-centro', 'Av. Melchor Pérez de Olguín 1166, Cochabamba, Bolivia'],
    ['bo-el-alto', '57MHGRFG+G3'],
    ['bo-oruro', '3VFV+QM9, Oruro, Bolivia'],
    ['bo-santa-cruz-warnes', 'FRPH+3R8, Warnes, Bolivia'],
  ])
  for (const [slug, address] of reviewedRoutes) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
  }
  assert.equal([...churches.values()].filter(church => church.address).length, 7)
  const laNoria = churches.get('bo-santa-cruz-warnes')
  const satelite = churches.get('bo-santa-cruz-satelite-norte')
  assert.equal(laNoria.precision, 'street')
  assert.equal(satelite.precision, 'locality')
  assert.equal(satelite.locality, 'Satélite Norte')
  assert.equal(satelite.address, undefined)
  assert.notEqual(laNoria.latitude, satelite.latitude)
  assert.deepEqual(satelite.destinations, [])
  assert.notEqual(churches.get('bo-cochabamba-centro').latitude, churches.get('bo-cochabamba-capinota').latitude)
  assert.equal(churches.get('bo-beni-trinidad').destinations[1].id, 'bo-trinidad-greeting-recording')
  assert.equal(laNoria.destinations[1].id, 'bo-warnes-choir-recording')
  for (const [slug, gazetteerId, url] of [
    ['bo-sucre', 3903987, 'https://www.facebook.com/reel/4515370358689141/'],
    ['bo-yacuiba', 3901178, 'https://www.facebook.com/reel/5644584468904756/'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
    assert.ok(church.sources.some(source => source.url === `https://www.geonames.org/${gazetteerId}/`))
    assert.deepEqual(church.destinations.map(destination => destination.url), [url])
  }
  assert.equal(churches.has('bo-montero'), false)
  assert.equal([...churches.values()].flatMap(church => church.destinations).length, 15)
  const broadcasts = pilotDirectory.broadcasts.filter(destination => destination.publisher === 'La Luz del Mundo · Bolivia')
  assert.deepEqual(broadcasts.map(({ kind, state }) => [kind, state]), [
    ['watch', 'ended'], ['watch', 'ended'], ['channel', 'unknown'],
  ])
})

test('Panama distinguishes local congregations, an event recording and the national archive', () => {
  const churches = new Map(pilotDirectory.churches.filter(church => church.country_code === 'PA')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 15)
  assert.equal(new Set([...churches.values()].map(church => `${church.latitude},${church.longitude}`)).size, churches.size)
  const venueRoutes = new Map([
    ['pa-bocas-almirante', '7HRW+Q7R, Almirante, Bocas del Toro, Panamá'],
    ['pa-bocas-guabito', 'F9VP+G8, Guabito, Panamá'],
    ['pa-bocas-las-tablas', 'G7W6+33H, Las Tablas, Changuinola, Panamá'],
    ['pa-chiriqui-david', 'CHMM+P9J, David, Panamá'],
    ['pa-la-chorrera', 'V6MH+V49, La Chorrera, Panamá'],
    ['pa-panama-las-garzas', '4PGX+45, Panamá'],
    ['pa-panama-las-mananitas', '3HXQ+5VW, Las Mañanitas, Panamá'],
    ['pa-panama-nueva-esperanza', '4M39+844, Nueva Esperanza, Panamá'],
    ['pa-panama-tocumen', '4J2G+GM, Tocumen, Panamá'],
    ['pa-panama-oeste-arraijan-san-jose', 'W7H7+VG, Nuevo Arraiján, Panamá'],
    ['pa-veraguas-santiago', '423P+MG, Santiago, Veraguas, Panamá'],
  ])
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Panama')
    const street = venueRoutes.has(church.slug)
    assert.equal(church.precision, street ? 'street' : 'locality')
    assert.equal(church.position_attribution, street ? 'osm' : 'geonames')
    assert.equal(church.address, venueRoutes.get(church.slug))
    assert.deepEqual(church.schedules, [])
    for (const destination of church.destinations) {
      assert.equal(destination.kind, 'watch')
      assert.equal(destination.state, 'ended')
      assert.ok(church.sources.some(source => source.url === destination.url))
    }
  }
  const laChorrera = churches.get('pa-la-chorrera')
  assert.equal(laChorrera.sources[0].url, 'https://www.openstreetmap.org/way/737729613')
  assert.ok(laChorrera.sources.some(source => source.url === 'https://www.facebook.com/LLDMLaChorreraPanama/'))
  assert.equal(churches.get('pa-panama-nueva-esperanza').locality, 'Nueva Esperanza')
  assert.equal(churches.get('pa-bocas-la-barriada').locality, 'Changuinola')
  assert.deepEqual(churches.get('pa-bocas-la-barriada').destinations, [])
  assert.equal(churches.get('pa-bocas-las-tablas').region, 'Bocas del Toro, Panamá')
  assert.equal(churches.get('pa-bocas-las-tablas').sources[0].url, 'https://www.openstreetmap.org/way/186812774')
  assert.equal(churches.get('pa-bocas-la-mina').sources[0].url, 'https://www.geonames.org/12199305/')
  assert.equal(churches.get('pa-bocas-almirante').sources[0].url, 'https://www.openstreetmap.org/way/599423109')
  assert.equal(churches.get('pa-bocas-san-juan').sources[0].url, 'https://www.geonames.org/12202347/')
  assert.equal(churches.get('pa-panama-las-mananitas').sources[0].url, 'https://www.openstreetmap.org/way/176381684')
  const corriente = churches.get('pa-bocas-corriente-grande')
  assert.equal(corriente.locality, 'Corriente Grande')
  assert.equal(corriente.sources[0].url, 'https://www.geonames.org/3711863/')
  assert.ok(corriente.sources.some(source => new URL(source.url).hostname === 'www.inec.gob.pa'))
  assert.equal(corriente.destinations[0].id, 'lldm-panama-corriente-grande')
  assert.equal(corriente.destinations[0].url, 'https://www.facebook.com/reel/3108909949292947/')
  assert.equal([...churches.values()].flatMap(church => church.destinations).length, 10)
  const broadcasts = pilotDirectory.broadcasts.filter(destination => destination.publisher === 'La Luz del Mundo · Panamá')
  assert.deepEqual(broadcasts.map(({ kind, state }) => [kind, state]), [['watch', 'ended'], ['channel', 'unknown']])
  assert.ok(!broadcasts.some(link => link.id === 'lldm-panama-corriente-grande'))
  assert.equal(broadcasts.find(link => link.id === 'lldm-panama-reels').url, 'https://www.facebook.com/laluzdelmundopanama/reels/')
})

test('Paraguay publishes directions for Lambaré and La Lomita and retains the Luque city pin', () => {
  const churches = pilotDirectory.churches.filter(church => church.country_code === 'PY')
  assert.deepEqual(churches.map(church => church.slug).sort(), ['py-central-lambare', 'py-central-luque', 'py-nemby-la-lomita'])
  const addresses = new Map([
    ['py-central-lambare', 'J9HW+F88, Lambaré, Paraguay'],
    ['py-nemby-la-lomita', 'HFWQ+JC, Ñemby, Paraguay'],
  ])
  for (const church of churches) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Asuncion')
    assert.equal(church.address, addresses.get(church.slug))
    assert.deepEqual(church.schedules, [])
    const street = addresses.has(church.slug)
    assert.equal(church.precision, street ? 'street' : 'locality')
    assert.equal(church.position_attribution, street ? 'osm' : 'geonames')
    assert.equal(church.destinations.length, church.slug === 'py-nemby-la-lomita' ? 2 : 1)
    for (const recording of church.destinations) {
      assert.equal(recording.kind, 'watch')
      assert.equal(recording.state, 'ended')
      assert.ok(church.sources.some(source => source.url === recording.url))
    }
  }
  assert.equal(churches.find(church => church.slug === 'py-central-lambare').sources[0].url, 'https://www.openstreetmap.org/way/300731508')
  assert.equal(churches.find(church => church.slug === 'py-nemby-la-lomita').sources[0].url, 'https://www.openstreetmap.org/way/374340185')
  const broadcasts = pilotDirectory.broadcasts.filter(destination => destination.publisher === 'La Luz del Mundo · Paraguay')
  assert.deepEqual(broadcasts.map(({ kind, state }) => [kind, state]), [['watch', 'ended'], ['watch', 'ended'], ['channel', 'unknown']])
  assert.equal(broadcasts[1].url, 'https://www.facebook.com/reel/737496487612428/')
  assert.equal(broadcasts[2].url, 'https://www.facebook.com/LldmParaguayOficial/reels/')
})

test('Ecuador uses approximate pins and separates known recordings from the national archive', () => {
  const churches = pilotDirectory.churches.filter(church => church.country_code === 'EC')
  const venueRoutes = new Map([
    ['ec-azuay-cuenca', '4X2F+7W5, Cuenca, Ecuador'],
    ['ec-cotopaxi-la-mana', '3Q7G+8Q, La Maná, Ecuador'],
    ['ec-guayas-daule', '42VC+R6, Daule, Ecuador'],
    ['ec-guayas-guayaquil', 'R32G+V9Q, Guayaquil, Ecuador'],
    ['ec-loja', '2QHP+GJP, Loja, Ecuador'],
    ['ec-los-rios-babahoyo', '5FRQ+CP7, Babahoyo, Ecuador'],
    ['ec-los-rios-quevedo', '2G6H+PP2, Quevedo, Ecuador'],
    ['ec-orellana-el-coca', 'H262+MW2, Puerto Francisco de Orellana, Ecuador'],
    ['ec-pichincha-quito-guamani', 'MF45+W2P, Quito, Ecuador'],
    ['ec-tungurahua-ambato', 'PCWC+3J, Ambato, Ecuador'],
  ])
  const recordingSlugs = ['ec-el-oro-machala-24-de-septiembre', 'ec-esmeraldas', 'ec-guayas-duran', 'ec-guayas-guayaquil', 'ec-tungurahua-ambato']
  assert.equal(churches.length, 13)
  assert.deepEqual(churches.filter(church => church.address).map(church => church.slug).sort(), [...venueRoutes.keys()])
  assert.deepEqual(churches.filter(church => church.destinations.length).map(church => church.slug).sort(), recordingSlugs)
  for (const church of churches) {
    assert.equal(church.time_zone, 'America/Guayaquil')
    assert.ok(hasMapPoint(church))
    assert.equal(church.position_attribution, venueRoutes.has(church.slug) ? 'osm' : 'geonames')
    assert.equal(church.precision, venueRoutes.has(church.slug) ? 'street' : 'locality')
    assert.equal(church.address, venueRoutes.get(church.slug))
    assert.deepEqual(church.schedules, [])
    for (const destination of church.destinations) {
      assert.equal(destination.kind, 'watch')
      assert.equal(destination.state, 'ended')
      assert.ok(church.sources.some(source => source.url === destination.url))
    }
  }
  const coca = churches.find(church => church.slug === 'ec-orellana-el-coca')
  assert.equal(coca.locality, 'Puerto Francisco de Orellana')
  assert.equal(coca.sources[0].url, 'https://www.openstreetmap.org/way/87105545')
  const esmeraldas = churches.find(church => church.slug === 'ec-esmeraldas')
  assert.equal(esmeraldas.destinations[1].url, 'https://www.facebook.com/reel/340691551857740/')
  const archive = pilotDirectory.broadcasts.filter(destination => destination.publisher === 'La Luz del Mundo · Ecuador')
  assert.deepEqual(archive.map(({ kind, state }) => [kind, state]), [
    ['watch', 'ended'], ['watch', 'ended'], ['watch', 'ended'], ['watch', 'ended'], ['channel', 'unknown'],
  ])
  assert.equal(archive.find(link => link.id === 'lldm-ecuador-benevolence-reflection').url, 'https://www.facebook.com/reel/1595684665927995/')
  assert.equal(archive.find(link => link.id === 'lldm-ecuador-reels').url, 'https://www.facebook.com/LldmEcuador/reels/')
})

test('Brazil displays corroborated directions and keeps locality pins and recordings distinct', () => {
  const churches = new Map(pilotDirectory.churches
    .filter(church => church.country_code === 'BR')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 3)
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Sao_Paulo')
    assert.deepEqual(church.schedules, [])
  }

  const rio = churches.get('br-rio')
  assert.equal(rio.precision, 'street')
  assert.equal(rio.position_attribution, 'ibge')
  assert.match(rio.address, /Intendente Magalhães 10, Madureira/)
  assert.ok(rio.sources.some(source => source.name.endsWith('43649782')))
  assert.ok(rio.sources.some(source => source.url === 'https://cnpja.com/office/68772300000122'))
  const [rioRecording, rioTalk] = rio.destinations
  assert.equal(rioRecording.state, 'ended')
  assert.match(rioRecording.url, /\/1499340951736955\/$/)
  assert.ok(rio.sources.some(source => source.url === rioRecording.url))
  assert.equal(rioTalk.url, 'https://www.facebook.com/reel/1103982960531404/')
  assert.equal(rioTalk.state, 'ended')
  assert.ok(rio.sources.some(source => source.url === rioTalk.url))

  const curitiba = churches.get('br-curitiba')
  const saude = churches.get('br-sao-paulo-saude')
  for (const church of [curitiba, saude]) {
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
  }
  const [curitibaRecording, curitibaChoir] = curitiba.destinations
  const curitibaArchive = curitiba.destinations.find(link => link.kind === 'channel')
  assert.equal(curitibaRecording.kind, 'watch')
  assert.equal(curitibaRecording.state, 'ended')
  assert.match(curitibaRecording.url, /\/379884930547736\/$/)
  assert.equal(curitibaChoir.url, 'https://www.facebook.com/reel/153223412710821/')
  assert.equal(curitibaChoir.state, 'ended')
  assert.ok(curitiba.sources.some(source => source.url === curitibaChoir.url))
  assert.equal(curitibaArchive.kind, 'channel')
  assert.equal(curitibaArchive.state, 'unknown')
  assert.equal(curitibaArchive.url, 'https://www.facebook.com/100068493614724/videos/')
  assert.ok(curitiba.sources.some(source => source.url === curitibaArchive.url))
  assert.deepEqual(saude.destinations, [])

  const brazilLinks = pilotDirectory.broadcasts.filter(link => link.id.startsWith('lldm-brazil-'))
  const countryRecordings = brazilLinks.filter(link => link.kind === 'watch')
  assert.deepEqual(countryRecordings.map(link => link.id).sort(), [
    'lldm-brazil-aflicao-recording', 'lldm-brazil-brasilia-hymn-recording', 'lldm-brazil-centennial-choir',
    'lldm-brazil-centennial-testimony-recording', 'lldm-brazil-encontro-choir',
    'lldm-brazil-louvo-tua-vontade-recording', 'lldm-brazil-salvador-testimony-recording',
  ])
  assert.ok(countryRecordings.every(link => link.state === 'ended'))
  assert.equal(brazilLinks.find(link => link.id === 'lldm-brazil-brasilia-hymn-recording').publisher,
    'Igreja a Luz do Mundo Brasil')
  const nationalArchive = brazilLinks.find(link => link.kind === 'channel')
  assert.equal(nationalArchive.url, 'https://www.facebook.com/100064860991502/videos/')
  assert.equal(nationalArchive.state, 'unknown')
})

test('Peru has corroborated directions, approximate pins and signed-out recordings', () => {
  const churches = new Map(pilotDirectory.churches
    .filter(church => church.country_code === 'PE')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 8)
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Lima')
    assert.deepEqual(church.schedules, [])
  }

  const cajamarca = churches.get('pe-cajamarca')
  assert.equal(cajamarca.address, 'Jirón Mariscal Cáceres 677, Cajamarca, Perú')
  assert.equal(cajamarca.precision, 'street')
  assert.ok(cajamarca.sources.some(source => source.url === 'https://www.openstreetmap.org/way/95227994'))
  const arequipa = churches.get('pe-arequipa-paucarpata')
  assert.equal(arequipa.locality, 'Paucarpata')
  assert.equal(arequipa.precision, 'street')
  assert.match(arequipa.address, /Malecón Arica A-27/)
  assert.ok(arequipa.sources.some(source => source.url === 'https://www.openstreetmap.org/way/549041097'))

  const cusco = churches.get('pe-cusco')
  const huaral = churches.get('pe-huaral')
  const tacna = churches.get('pe-tacna')
  assert.equal(cusco.precision, 'street')
  assert.equal(cusco.address, 'FXRV+XRQ, Cusco, Perú')
  assert.ok(cusco.sources.some(source => source.url === 'https://www.openstreetmap.org/way/864244397'))
  assert.equal(huaral.precision, 'street')
  assert.equal(huaral.address, 'Av. los Naturales 632, Huaral 15201, Perú')
  assert.equal(tacna.locality, 'Pedregal')
  assert.equal(tacna.precision, 'locality')
  assert.ok(tacna.sources.some(source => source.url === 'https://www.openstreetmap.org/node/5171799527'))
  assert.equal(tacna.address, undefined)
  for (const church of [cusco, huaral, tacna]) assert.deepEqual(church.destinations, [])
  const lima = churches.get('pe-lima')
  assert.equal(lima.precision, 'street')
  assert.equal(lima.address, 'Avenida Perú 1505, San Martín de Porres, 15101 Lima')
  assert.ok(lima.sources.some(source => source.name === 'Ministerio de Justicia · Registro 059-2017-JUS/RER'))
  assert.ok(lima.sources.some(source => source.url === 'https://www.facebook.com/LaLuzdelMundoLima/about/'))
  assert.equal(lima.destinations[0].url, 'https://www.facebook.com/LaLuzdelMundoLima/videos/459993521361627/')
  assert.equal(lima.destinations[0].label, 'Extracto · Escuela dominical')
  assert.equal(lima.destinations.length, 2)

  const trujillo = churches.get('pe-trujillo')
  assert.equal(trujillo.precision, 'locality')
  assert.equal(trujillo.address, undefined)
  assert.ok(trujillo.sources.some(source => source.url === 'https://www.geonames.org/3691175/'))
  assert.match(trujillo.destinations[0].url, /\/233779118873426\/$/)

  const archive = pilotDirectory.broadcasts.find(link => link.id === 'lldm-peru-reels')
  assert.equal(archive.url, 'https://www.facebook.com/LaLuzDelMundoPeru/reels/')
  assert.equal(archive.state, 'unknown')
  const welcome = pilotDirectory.broadcasts.find(link => link.id === 'lldm-peru-santa-cena-welcome')
  assert.equal(welcome.url, 'https://www.facebook.com/reel/4051024655109925/')
  assert.equal(welcome.state, 'ended')
  const centennial = pilotDirectory.broadcasts.find(link => link.id === 'lldm-peru-lima-centennial-recording')
  assert.equal(centennial.publisher, 'La Luz del Mundo · Perú')
  assert.equal(centennial.url, 'https://www.facebook.com/reel/1966286484252228/')
  assert.equal(centennial.state, 'ended')
})

test('Dominican listings distinguish the Santo Domingo areas and label recordings separately from live services', () => {
  const churches = new Map(pilotDirectory.churches
    .filter(church => church.country_code === 'DO')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 5)
  const addresses = new Map([
    ['do-hato-mayor-del-rey', 'QP7W+G8, Hato Mayor del Rey, República Dominicana'],
    ['do-santo-domingo-este-la-milagrosa', 'G43Q+4X, Santo Domingo Este, República Dominicana'],
    ['do-santiago-ciruelitos', 'F7HQ+8V, Santiago de los Caballeros, República Dominicana'],
  ])
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Santo_Domingo')
    assert.equal(church.address, addresses.get(church.slug))
    assert.deepEqual(church.schedules, [])
  }

  const milagrosa = churches.get('do-santo-domingo-este-la-milagrosa')
  const duarte = churches.get('do-villa-duarte')
  assert.equal(milagrosa.precision, 'street')
  assert.ok(milagrosa.sources.some(source => source.url === 'https://www.openstreetmap.org/way/28089644'))
  assert.equal(duarte.precision, 'locality')
  assert.notEqual(milagrosa.longitude, duarte.longitude)
  assert.deepEqual(duarte.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/1150882980545460/',
    'https://www.facebook.com/reel/1863617274223619/',
  ])

  const santiago = churches.get('do-santiago-ciruelitos')
  assert.equal(santiago.locality, 'Los Ciruelitos')
  assert.equal(santiago.precision, 'street')
  assert.ok(santiago.sources.some(source => source.url === 'https://www.openstreetmap.org/way/60882546'))
  assert.deepEqual(santiago.destinations, [])
  const romana = churches.get('do-la-romana')
  assert.equal(romana.precision, 'locality')
  assert.deepEqual(romana.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/745384794073508/',
    'https://www.facebook.com/reel/1453691935257730/',
  ])
  const hatoMayor = churches.get('do-hato-mayor-del-rey')
  assert.equal(hatoMayor.precision, 'street')
  assert.deepEqual(hatoMayor.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/1532378538931544/', 'https://www.facebook.com/reel/1660492718524520/',
    'https://www.facebook.com/reel/699450589253467/',
  ])
  assert.ok([...romana.destinations, ...hatoMayor.destinations, ...duarte.destinations]
    .every(link => link.kind === 'watch' && link.state === 'ended'))
})

test('Costa Rica distinguishes nearby area pins and identifies archived recordings', () => {
  const churches = new Map(pilotDirectory.churches
    .filter(church => church.country_code === 'CR')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 23)
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.equal(church.time_zone, 'America/Costa_Rica')
  }
  const directions = [...churches.values()].filter(church => church.address)
  const reviewedDirections = [
    ['cr-heredia-san-rafael', '2V5M+R6Q, San Rafael, Heredia, Costa Rica', 'way/389222270'],
    ['cr-san-jose-general-viejo', '98FQ+P4, General Viejo, Pérez Zeledón, Costa Rica', 'way/579004066'],
    ['cr-san-jose-san-sebastian', 'WW65+994, San José, Costa Rica', 'way/488018935'],
    ['cr-cartago', 'V398+6RR, Cartago, Costa Rica', 'way/1185621034'],
    ['cr-liberia', 'JHR8+C4P, Liberia, Guanacaste, Costa Rica', 'way/365435376'],
    ['cr-matina', '3PG4+GP3, Matina, Limón, Costa Rica', 'way/1448073442'],
    ['cr-limon', 'XXH2+JVP, Limón, Costa Rica', 'way/64571158'],
    ['cr-limon-guapiles', '657V+46X, Guápiles, Limón, Costa Rica', 'way/172665664'],
    ['cr-puntarenas-parrita-sitradique', 'GMGF+553, Parrita, Puntarenas, Costa Rica', 'way/368546585'],
    ['cr-san-jose-barrio-cuba', 'WWF4+JC, San José, Costa Rica', 'way/263157517'],
    ['cr-san-jose-alajuelita', 'VWW3+PPC, Alajuelita, San José, Costa Rica', 'way/61321721'],
  ]
  assert.deepEqual(directions.map(church => church.slug).sort(), reviewedDirections.map(([slug]) => slug).sort())
  for (const [slug, address, source] of reviewedDirections) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.ok(church.sources.some(item => item.url === `https://www.openstreetmap.org/${source}`))
  }
  assert.equal(churches.get('cr-cartago-tres-rios').address, undefined)
  for (const [slug, locality, source] of [
    ['cr-cartago-turrialba-pavones', 'Pavones', '3622489'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.locality, locality)
    assert.equal(church.precision, 'locality')
    assert.ok(church.sources.some(item => item.url === `https://www.geonames.org/${source}/`))
    assert.deepEqual(church.destinations, [])
  }
  for (const [slug, url] of [
    ['cr-liberia', 'https://www.facebook.com/reel/3269912939845497/'],
    ['cr-siquirres', 'https://www.facebook.com/reel/646491614472094/'],
  ]) {
    const church = churches.get(slug)
    assert.ok(church.destinations.some(link => link.url === url && link.state === 'ended'))
    assert.ok(church.destinations.some(link => link.kind === 'channel' && link.state === 'unknown'))
  }

  const quepos = churches.get('cr-quepos-savegre')
  assert.equal(quepos.name, 'Quepos')
  assert.equal(quepos.precision, 'locality')
  assert.ok(quepos.sources.some(source => source.url === 'https://www.geonames.org/3622193/'))
  assert.ok(!quepos.sources.some(source => source.url.endsWith('/395904010')))
  const sanSebastian = churches.get('cr-san-jose-san-sebastian')
  const barrioCuba = churches.get('cr-san-jose-barrio-cuba')
  assert.equal(sanSebastian.precision, 'street')
  assert.notEqual(sanSebastian.address, barrioCuba.address)
  assert.notEqual(sanSebastian.latitude, barrioCuba.latitude)

  const guapiles = churches.get('cr-limon-guapiles')
  const concert = pilotDirectory.broadcasts.find(link => link.id === 'centenario-guapiles-replay')
  assert.ok(guapiles.sources.some(source => source.url === concert.url))
  assert.deepEqual(guapiles.destinations, [])
  const heredia = churches.get('cr-heredia-san-rafael')
  assert.ok(heredia.destinations.some(link => link.url === 'https://www.facebook.com/reel/460407959219069/' && link.state === 'ended'))
  const estrella = churches.get('cr-limon-valle-la-estrella')
  assert.equal(estrella.precision, 'locality')
  assert.ok(estrella.sources.some(source => source.url === 'https://www.openstreetmap.org/node/5173514873'))
  const sanCristobal = churches.get('cr-perez-zeledon-san-cristobal')
  assert.equal(sanCristobal.locality, 'Tinamaste')
  assert.equal(sanCristobal.precision, 'locality')
  const channel = pilotDirectory.broadcasts.find(link => link.id === 'lldm-costa-rica-reels')
  assert.equal(channel.kind, 'channel')
  assert.equal(channel.state, 'unknown')
})

test('El Salvador distinguishes nearby congregations and publishes corroborated directions and recordings', () => {
  const churches = new Map(pilotDirectory.churches
    .filter(church => church.country_code === 'SV')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 46)
  assert.ok([...churches.values()].every(church => hasMapPoint(church) && church.time_zone === 'America/El_Salvador'))

  const reviewedDirections = [
    ['sv-candelaria-cuscatlan', '765HP448+G7F', 'node/6927810350'],
    ['sv-jiquilisco', '8CHJ+5P7, Jiquilisco, El Salvador', 'node/3974076473'],
    ['sv-san-salvador-san-marcos', 'Pasaje Ira 2, San Marcos, El Salvador', 'way/764018997'],
    ['sv-sonsonate', 'P77C+VVV, Sonsonate, El Salvador', 'way/397528815'],
    ['sv-colon-hermosa-provincia', 'PJPF+C58, Lourdes, El Salvador', 'way/398196631'],
    ['sv-ciudad-barrios', 'QP7H+CHC, Ciudad Barrios, El Salvador', 'node/3987114007'],
    ['sv-cinquera', 'V2QR+3G6, Cinquera, El Salvador', 'way/259973440'],
    ['sv-torola-laguna', 'WP2C+738, Carolina, El Salvador', 'way/559262651'],
    ['sv-el-transito', '9M42+GFR, El Tránsito, El Salvador', 'node/3982897918'],
    ['sv-el-transito-la-pradera', '8MW2+3P9, El Tránsito, El Salvador', 'node/4698364496'],
    ['sv-el-transito-primavera', '9M3F+39Q, El Tránsito, El Salvador', 'way/390889456'],
    ['sv-el-transito-el-borbollon', '9P2V+CC4, El Tránsito, El Salvador', 'way/431060127'],
    ['sv-mejicanos-montreal', 'PRV7+4HP, Mejicanos, El Salvador', 'node/12800588203'],
    ['sv-mejicanos-las-palmas', 'PRJ4+69M, Mejicanos, El Salvador', 'way/388293672'],
    ['sv-colonia-maestro-aaron-joaquin', 'PW99+92C, Ilopango, El Salvador', 'way/182083821'],
    ['sv-usulutan', '8HV4+8JP, Usulután, El Salvador', 'way/169406276'],
    ['sv-sonsonate-san-genaro', 'P7M9+HP9, Sonsonate, El Salvador', 'way/386534213'],
    ['sv-chirilagua', '6VC6+MFP, Chirilagua, El Salvador', 'way/741088077'],
    ['sv-loma-larga', '622J+8J8, Loma Larga, El Salvador', 'way/379397018'],
    ['sv-la-union-el-tamarindo', '53FP+J3P, El Tamarindo, El Salvador', 'way/195399165'],
    ['sv-yayantique-la-joya', 'FX88+J9, Yayantique, El Salvador', 'way/835877606'],
  ]
  for (const [slug, address, osmId] of reviewedDirections) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/${osmId}`))
  }
  assert.equal(churches.get('sv-torola').address, undefined)
  assert.equal(churches.get('sv-torola-laguna').region, 'El Salvador')
  assert.ok(churches.get('sv-la-libertad-melara').destinations.some(link =>
    link.id === 'sv-melara-anniversary-recording' && link.state === 'ended'))

  const belen = churches.get('sv-san-salvador-belen')
  assert.equal(belen.address, '5a Avenida Norte, Calle San Carlos #509, San Salvador, El Salvador')
  assert.equal(belen.precision, 'street')
  assert.ok(belen.sources.some(source => source.url === 'https://www.openstreetmap.org/way/1209898775'))
  assert.equal(belen.destinations[0].url, 'https://www.facebook.com/reel/1074602314094910/')
  assert.equal(belen.destinations[0].state, 'ended')

  const santaTecla = churches.get('sv-santa-tecla')
  assert.equal(santaTecla.address, '1-3 B, 6a Calle Oriente, Santa Tecla, El Salvador')
  assert.equal(santaTecla.precision, 'street')
  assert.equal(santaTecla.destinations[0].url, 'https://www.facebook.com/LaLuzdelMundoSantaTecla/reels/')
  const lourdes = churches.get('sv-colon-lourdes-centro')
  const hermosaProvincia = churches.get('sv-colon-hermosa-provincia')
  assert.notEqual(lourdes.latitude, hermosaProvincia.latitude)
  assert.equal(lourdes.address, undefined)
  assert.ok(lourdes.sources.some(source => source.url === 'https://www.openstreetmap.org/way/398200141'))
  assert.ok(hermosaProvincia.sources.some(source => source.url === 'https://www.openstreetmap.org/way/398196631'))

  const laPradera = churches.get('sv-el-transito-la-pradera')
  assert.notEqual(laPradera.latitude, churches.get('sv-el-transito').latitude)
  const lasFlores = churches.get('sv-tonacatepeque-san-jose-las-flores')
  assert.equal(lasFlores.precision, 'locality')
  assert.equal(lasFlores.locality, 'Tonacatepeque')
  assert.equal(lasFlores.destinations[0].state, 'ended')
  const laJoya = churches.get('sv-yayantique-la-joya')
  assert.deepEqual(laJoya.destinations, [])
  assert.ok(laJoya.sources.some(source => source.url === 'https://www.openstreetmap.org/node/6024131275'))
  const lomaLarga = churches.get('sv-loma-larga')
  assert.equal(churchPhotoFor(lomaLarga).author, 'Peter Parker')
  assert.equal(churchPhotoFor(lomaLarga).year, '2010')
  const baptisms = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-el-salvador-national-baptism-replay')
  assert.equal(baptisms.url, 'https://www.facebook.com/reel/741216672386546/')
  assert.equal(baptisms.state, 'ended')
  const inlandTamarindo = churches.get('sv-san-miguel-el-tamarindo')
  assert.equal(inlandTamarindo.locality, 'Cantón Las Delicias')
  assert.equal(inlandTamarindo.precision, 'locality')
  assert.equal(inlandTamarindo.address, undefined)
  assert.equal(inlandTamarindo.destinations[0].url, 'https://www.facebook.com/reel/1164653225803733/')
  assert.equal(inlandTamarindo.destinations[0].state, 'ended')
  assert.equal(inlandTamarindo.destinations[0].publisher, 'La Luz del Mundo · El Salvador')
  assert.ok(pilotDirectory.broadcasts.every(link => link.url !== inlandTamarindo.destinations[0].url))
  assert.equal(churches.get('sv-la-union-el-tamarindo').destinations.length, 0)
})

test('Nicaragua distinguishes approximate pins, verified directions and congregation recordings', () => {
  const churches = new Map(pilotDirectory.churches
    .filter(church => church.country_code === 'NI')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 19)
  const routes = new Map([
    ['ni-esteli', ['3JVX+JPV, Estelí, Nicaragua', 'way/335986617']],
    ['ni-juigalpa', ['3JVM+39, Juigalpa, Nicaragua', 'way/252840660']],
    ['ni-la-dalia', ['47Q7+95G, La Dalia, Nicaragua', 'way/400886336']],
    ['ni-leon', ['C4JR+XWR, León, Nicaragua', 'way/161303101']],
    ['ni-managua', ['5Q2J+553, Managua, Nicaragua', 'node/6185115304']],
    ['ni-masaya', ['XWG7+WM4, Masaya, Nicaragua', 'way/77888922']],
    ['ni-matagalpa', ['W3MM+2PJ, Matagalpa, Nicaragua', 'way/109653422']],
    ['ni-nandaime', ['QW4X+JR5, Nandaime, Nicaragua', 'way/537772302']],
    ['ni-nandasmo', ['WV7F+4J2, Nandasmo, Nicaragua', 'way/202360443']],
    ['ni-posintepe', ['W344+74F, Granada, Nicaragua', 'way/284848725']],
    ['ni-puerto-cabezas', ['2HXM+7JW, Bilwi, Nicaragua', 'way/869946800']],
  ])
  for (const church of churches.values()) {
    const [address, mapObject] = routes.get(church.slug) ?? []
    assert.ok(hasMapPoint(church))
    assert.equal(church.precision, address ? 'street' : 'locality')
    assert.equal(church.time_zone, 'America/Managua')
    assert.equal(church.address, address)
    if (mapObject) {
      assert.equal(church.position_attribution, 'osm')
      assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/${mapObject}`))
    }
  }
  const lasCarolinas = churches.get('ni-las-carolinas')
  assert.equal(lasCarolinas.region, 'Carazo, Nicaragua')
  assert.equal(lasCarolinas.position_attribution, 'osm')
  assert.ok(lasCarolinas.sources.some(source => source.url === 'https://www.openstreetmap.org/relation/18910424'))
  const laEmpresa = churches.get('ni-la-empresa')
  assert.equal(laEmpresa.locality, 'La Empresa')
  assert.notEqual(laEmpresa.latitude, churches.get('ni-la-dalia').latitude)
  assert.ok(laEmpresa.sources.some(source => source.url === 'https://www.openstreetmap.org/node/13807285343'))
  assert.ok(laEmpresa.destinations.some(link => link.state === 'ended' && link.url.endsWith('/4268717466772395/')))
  assert.equal(churches.get('ni-siuna').destinations.length, 0)
  assert.ok(churches.get('ni-rivas').sources.some(source => source.url === 'https://www.openstreetmap.org/node/175896610'))
  const sanMarcos = churches.get('ni-ometepe-san-marcos')
  assert.equal(sanMarcos.region, 'Rivas, Nicaragua')
  assert.equal(sanMarcos.locality, 'San Marcos')
  assert.ok(sanMarcos.sources.some(source => source.url === 'https://www.geonames.org/3616684/'))
  assert.deepEqual(churches.get('ni-leon').destinations, [])
  assert.equal(churches.get('ni-managua').destinations[0].kind, 'channel')
  assert.equal(churches.get('ni-managua').destinations[0].state, 'unknown')
  for (const [slug, videoId] of [
    ['ni-juigalpa', '2716418905374077'],
    ['ni-nandasmo', '3113067282221511'],
    ['ni-posoltega', '835165226314716'],
    ['ni-ometepe-san-marcos', '1503240248108853'],
    ['ni-ometepe-tichana', '948856641387416'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.destinations.length, 1)
    const [destination] = church.destinations
    assert.ok(destination.url.endsWith(`/${videoId}/`))
    assert.ok(church.sources.some(source => source.url === destination.url))
    assert.equal(destination.kind, 'watch')
    assert.equal(destination.state, 'ended')
  }
  const elFortin = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-nicaragua-el-fortin-recording')
  assert.equal(elFortin.state, 'ended')
  assert.ok(elFortin.url.endsWith('/3011357105725796/'))
  assert.equal(churches.has('ni-el-fortin'), false)
  const choir = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-nicaragua-choir-replay')
  assert.equal(choir.kind, 'watch')
  assert.equal(choir.state, 'ended')
  assert.match(choir.publisher, /Guadalajara/)
  const channel = pilotDirectory.broadcasts.find(destination => destination.id === 'lldm-nicaragua-videos')
  assert.equal(channel.kind, 'channel')
  assert.equal(channel.state, 'unknown')
})

test('Honduras publishes corroborated directions and attributes approximate pins', () => {
  assert.equal(hondurasCongregations.length, 71)
  assert.ok(hondurasCongregations.every(hasMapPoint))
  assert.equal(hondurasCongregations.filter(item => item.destinations.length).length, 20)
  assert.ok(hondurasCongregations.every(item => !item.phone))
  const churches = new Map(hondurasCongregations.map(church => [church.slug, church]))
  assert.equal(hondurasCongregations.filter(item => item.address).length, 19)
  for (const [slug, address, precision, source] of [
    ['hn-francisco-morazan-colonia-torocagua', '3QX9+9C6, Tegucigalpa, Honduras', 'street', 'way/320881709'],
    ['hn-olancho-barrio-el-campo', 'R4X5+J6M, Catacamas, Honduras', 'street', 'way/1025941151'],
    ['hn-choluteca-choluteca', '7RV5+PMH, Choluteca, Honduras', 'street', 'way/43659131'],
    ['hn-cortes-la-lima', 'C3P7+6V3, La Lima, Cortés, Honduras', 'street', 'way/754385246'],
    ['hn-olancho-barrio-ojo-de-agua', 'R4Q3+M9X, Catacamas, Honduras', 'street', 'way/322340660'],
    ['hn-cortes-pena-blanca', 'XX99+RQF, Peña Blanca, Cortés, Honduras', 'street', 'way/404132461'],
    ['hn-cortes-santa-cruz-de-yojoa', 'X4H7+MW8, Santa Cruz de Yojoa, Cortés, Honduras', 'street', 'way/754357698'],
    ['hn-francisco-morazan-ciudad-espana', '5JQC+33, Ciudad España, Francisco Morazán, Honduras', 'street', 'way/414276154'],
    ['hn-cortes-colonia-14-de-febrero', 'G3H6+R2, San Pedro Sula, Honduras', 'street', 'way/401676168'],
    ['hn-intibuca-la-esperanza', '8R3P+X4H, La Esperanza, Intibucá, Honduras', 'street', 'way/332585918'],
    ['hn-comayagua-siguatepeque', 'H5P6+WQQ, Siguatepeque, Honduras', 'street', 'way/44520886'],
    ['hn-ocotepeque-antigua-ocotepeque', 'CQ2X+QR3, Antigua Ocotepeque, Honduras', 'street', 'way/489975733'],
    ['hn-islas-de-la-bahia-roatan', '7CVH+5GP, Flowers Bay, Roatán, Honduras', 'street', 'way/1190478337'],
    ['hn-atlantida-las-delicias', 'Q52P+RR8, La Ceiba, Honduras', 'street', 'way/119129343'],
    ['hn-valle-san-lorenzo', 'CGWW+7WF, San Lorenzo, Valle, Honduras', 'street', 'way/401514439'],
    ['hn-yoro-yoro', '4VPH+H2, Yoro, Honduras', 'street', 'way/333353240'],
    ['hn-la-paz-la-paz', '8878+CG7, La Paz, Honduras', 'street', 'way/277178890'],
    ['hn-francisco-morazan-guaimaca', 'G5XF+2VJ, Guaimaca, Honduras', 'street', 'way/631619357'],
    ['hn-cortes-omoa', 'QXJG+6QV, Omoa, Cortés, Honduras', 'street', 'way/202554283'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, precision)
    assert.equal(church.position_attribution, 'osm')
    assert.ok(church.sources.some(item => item.url === `https://www.openstreetmap.org/${source}`))
  }
  for (const slug of [
    'hn-cortes-barrio-abajo', 'hn-comayagua-colonia-monte-fresco', 'hn-puerto-cortes',
    'hn-cortes-cofradia', 'hn-colon-tocoa', 'hn-francisco-morazan-colonia-villanueva',
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, undefined)
    assert.equal(church.precision, 'locality')
  }
  for (const [slug, url] of [
    ['hn-francisco-morazan-ciudad-espana', 'https://www.facebook.com/reel/1027156619680340/'],
    ['hn-olancho-barrio-ojo-de-agua', 'https://www.facebook.com/reel/2003124977294145/'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.destinations[0].url, url)
    assert.equal(church.destinations[0].state, 'ended')
    assert.ok(church.destinations.some(destination => destination.kind === 'channel' && destination.state === 'unknown'))
  }
  const penaBlanca = hondurasCongregations.find(item => item.slug === 'hn-cortes-pena-blanca')
  assert.equal(penaBlanca.locality, 'Peña Blanca')
  assert.equal(penaBlanca.sources[0].url, 'https://lldmhonduras.org/directorio-templos/')
  const arenales = hondurasCongregations.find(item => item.slug === 'hn-el-paraiso-arenales')
  assert.equal(arenales.locality, 'Trojes')
  assert.equal(arenales.precision, 'locality')
  assert.ok(arenales.sources.some(source => source.url === 'https://www.geonames.org/3606292/'))
  const pasoHondo = hondurasCongregations.find(item => item.slug === 'hn-valle-paso-hondo')
  assert.equal(pasoHondo.locality, 'Goascorán')
  assert.equal(pasoHondo.precision, 'locality')
  const vidaNueva = hondurasCongregations.find(item => item.slug === 'hn-cortes-vida-nueva')
  assert.equal(vidaNueva.precision, 'locality')
  assert.equal(vidaNueva.position_attribution, 'osm')
  assert.deepEqual(vidaNueva.destinations, [])
  assert.ok(vidaNueva.sources.some(source => source.url === 'https://www.openstreetmap.org/node/11069654347'))
  assert.ok(vidaNueva.sources.some(source => source.name === 'Página de la congregación'))
  const horizontes = hondurasCongregations.find(item => item.slug === 'hn-santa-barbara-nuevos-horizontes')
  assert.equal(horizontes.locality, 'Protección')
  const santaCruz = hondurasCongregations.find(item => item.slug === 'hn-cortes-santa-cruz-de-yojoa')
  assert.deepEqual(santaCruz.destinations, [])
  const jimerita = pilotDirectory.churches.find(item => item.slug === 'hn-olancho-la-jimerita')
  assert.equal(jimerita.locality, 'Catacamas')
  assert.equal(jimerita.precision, 'locality')
  assert.ok(jimerita.sources.some(source => source.name === 'La Luz del Mundo Honduras · Inauguración'))
})

test('Spain publishes corroborated directions and keeps uncertain venues and island media separate', () => {
  const churches = new Map(pilotDirectory.churches.filter(church => church.country_code === 'ES')
    .map(church => [church.slug, church]))
  const gijon = churches.get('es-gijon')
  const berriozar = churches.get('es-pamplona')
  const valencia = churches.get('es-valencia-la-zaidia')
  assert.equal(gijon.address, 'Calle de Álava 13, 33210 Gijón')
  assert.equal(berriozar.locality, 'Berriozar')
  assert.equal(berriozar.address, 'Calle Lekoartea 11, 31013 Berriozar')
  assert.equal(valencia.address, 'Camí de Montcada 37, 46009 València')
  assert.equal(churches.get('es-almeria').address, 'Carretera de Níjar 36, Los Molinos, 04006 Almería')
  assert.equal([...churches.values()].filter(church => church.address).length, 38)
  for (const [slug, address] of [
    ['es-granada', 'Calle Ziríes 1, 18005 Granada'],
    ['es-motril', 'Calle Santísimo 27, 18600 Motril'],
    ['es-tordesillas', 'Calle Las Flores 35, 47100 Tordesillas'],
    ['es-vitoria-gasteiz', 'Helsinki Kalea 8, 01002 Vitoria-Gasteiz'],
    ['es-cuenca', 'Calle Julio Larrañaga 5, 16004 Cuenca'],
    ['es-badajoz', 'Camino de Madre Vieja 29, 06006 Badajoz'],
    ['es-alcazar-de-san-juan', 'Calle Recreo 55, 13600 Alcázar de San Juan'],
    ['es-el-ejido', 'Calle Semillero 9, 04700 El Ejido'],
    ['es-valencia', 'Carrer del Puigcampana 19, 46013 València'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'cartociudad')
  }
  for (const [slug, address] of [
    ['es-cordoba', 'V6M4+XF, Córdoba, España'],
    ['es-lorca', 'M79X+Q5, Lorca, Murcia, España'],
    ['es-santander', 'C524+6H, Guarnizo, El Astillero, España'],
    ['es-tarancon', '2X5V+VG, Tarancón, Cuenca, España'],
    ['es-puerto-de-sagunto', 'MQ68+XX, Port de Sagunt, España'],
    ['es-bullas', '28RG+H6, Bullas, Murcia, España'],
    ['es-fuengirola', 'G9RF+65, Fuengirola, España'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
  }
  assert.equal(churches.get('es-vigo').precision, 'locality')
  assert.equal(churches.get('es-vigo').address, undefined)
  for (const church of [gijon, berriozar, valencia]) {
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'cartociudad')
    assert.ok(church.sources.some(source => new URL(source.url).hostname === 'www.cartociudad.es'))
  }
  const [arrival] = gijon.destinations
  assert.equal(arrival.state, 'ended')
  assert.ok(gijon.sources.some(source => source.url === arrival.url))
  const arrecife = churches.get('es-arrecife-lanzarote')
  assert.equal(arrecife.address, undefined)
  assert.equal(arrecife.precision, 'locality')
  assert.equal(arrecife.time_zone, 'Atlantic/Canary')
  assert.equal(arrecife.destinations[0].url, 'https://www.facebook.com/reel/896763096063001/')
  assert.equal(arrecife.destinations[0].state, 'ended')
  const tenerife = pilotDirectory.broadcasts.filter(destination => destination.publisher === 'La Luz del Mundo · Tenerife')
  assert.equal(tenerife.length, 5)
  assert.ok(tenerife.every(destination => destination.kind === 'watch' && destination.state === 'ended'))
  const alcantarillaBroadcasts = pilotDirectory.broadcasts.filter(destination => destination.id.startsWith('lldm-spain-alcantarilla-'))
  assert.equal(alcantarillaBroadcasts.length, 2)
  assert.ok(alcantarillaBroadcasts.every(destination => destination.publisher === 'La Luz del Mundo · Jurisdicción de África' &&
    destination.kind === 'watch' && destination.state === 'ended'))
  assert.equal(churches.get('es-el-fraile-tenerife').time_zone, 'Atlantic/Canary')
  assert.ok(churches.get('es-el-fraile-tenerife').destinations.every(destination => destination.state !== 'ended'))
})

test('the denomination gallery supports locality pins and separately corroborated directions', () => {
  const churches = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  const walhalla = churches.get('us-sc-walhalla')
  assert.equal(walhalla.address, '112 N Kenneth St, Walhalla, SC 29691')
  assert.equal(walhalla.precision, 'street')
  assert.equal(walhalla.position_attribution, 'osm')
  assert.ok(walhalla.sources.some(source => source.url === 'https://www.facebook.com/100067101715782/videos/'))
  assert.deepEqual(walhalla.destinations, [])
  for (const slug of ['us-sc-north-charleston', 'us-sc-seneca', 'us-sc-spartanburg']) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
    assert.deepEqual(church.destinations, [])
  }
  for (const slug of ['us-sc-columbia', 'us-nm-albuquerque', 'us-va-woodbridge', 'co-quindio-quimbaya']) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'locality')
    assert.ok(church.sources.some(source => source.url === 'https://www.lldmcentenario.org/iglesias-unidas-al-mensaje-apostolico/'))
    assert.deepEqual(church.destinations, [])
  }
  const bethel = churches.get('mx-jal-guadalajara-bethel')
  assert.equal(bethel.precision, 'locality')
  assert.equal(bethel.address, undefined)
  assert.ok(bethel.sources.some(source => new URL(source.url).hostname === 'www.lldmcentenario.org'))
  assert.deepEqual(bethel.destinations, [])
  for (const [slug, address, corroboration] of [
    ['us-wi-milwaukee', '1316 S Cesar E Chavez Dr, Milwaukee, WI 53204', 'projects.propublica.org'],
    ['us-mn-minneapolis', '3100 Columbus Ave S, Minneapolis, MN 55407', 'www.lldmcentenario.org'],
    ['us-mn-saint-paul', '284 Bates Ave, Saint Paul, MN 55106', 'www.lldmcentenario.org'],
    ['us-ne-omaha', '565 S 24th St, Omaha, NE 68102', 'www.openstreetmap.org'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'street')
    assert.equal(church.address, address)
    assert.equal(church.time_zone, 'America/Chicago')
    assert.deepEqual(church.destinations, [])
    assert.ok(church.sources.some(source => new URL(source.url).hostname === corroboration))
    assert.ok(church.sources.some(source => new URL(source.url).searchParams.get('address') === address))
  }
  const madero = churches.get('mx-tam-ciudad-madero')
  assert.equal(madero.precision, 'street')
  assert.equal(madero.address, 'Cecilio Guzmán Calle 15 506, Heriberto Kehoe, 89510 Ciudad Madero, Tamaulipas')
  assert.ok(madero.sources.some(source => new URL(source.url).hostname === 'www.lldmcentenario.org'))
  assert.deepEqual(madero.destinations, [])
  for (const [slug, address, county] of [
    ['us-pa-allentown', '114 N 13th St, Allentown, PA 18102', '42077'],
    ['us-pa-lancaster', '148 Locust St, Lancaster, PA 17602', '42071'],
    ['us-pa-philadelphia', '900 W Lehigh Ave, Philadelphia, PA 19133', '42101'],
    ['us-tn-memphis', '3310 Raleigh Millington Rd, Memphis, TN 38128', '47157'],
    ['us-tn-pegram', '8663 Old Charlotte Pike, Pegram, TN 37143', '47037'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church?.address, address)
    assert.equal(church.precision, 'street')
    assert.ok(church.sources.some(source => source.url === `https://www2.census.gov/geo/tiger/TIGER2025/EDGES/tl_2025_${county}_edges.zip`))
  }
  const saltLake = churches.get('us-ut-salt-lake-city')
  assert.equal(churchPhotoFor(saltLake).author, 'Stephaniet')
  assert.equal(churchPhotoFor(saltLake).year, '2013')
  const providence = churches.get('us-ri-providence')
  assert.equal(providence.precision, 'locality')
  assert.equal(providence.address, undefined)
  assert.ok(providence.sources.some(source => source.url.endsWith('/933581661')))
  assert.deepEqual(providence.destinations, [])
  const naples = churches.get('it-napoles')
  assert.equal(naples.name, 'Nápoles')
  assert.equal(naples.locality, 'Napoli')
  assert.equal(naples.precision, 'locality')
  assert.equal(naples.address, undefined)
  assert.ok(naples.sources.some(source => source.url === 'https://www.facebook.com/lldmnapoli/about/'))
  assert.deepEqual(naples.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/699613202472670/',
    'https://www.facebook.com/reel/961403724715957/',
  ])
  const rome = churches.get('it-roma-pigneto')
  assert.equal(rome.precision, 'street')
  assert.equal(rome.locality, 'Pigneto')
  assert.equal(rome.address, 'Via Capitan Ottobono 9, 00176 Roma RM, Italia')
  assert.equal(rome.position_attribution, 'osm')
  assert.ok(rome.sources.some(source => source.url === 'https://www.openstreetmap.org/node/7236635261'))
  assert.deepEqual(rome.destinations, [])
  const milan = churches.get('it-milan')
  assert.equal(milan.locality, 'Milano')
  assert.equal(milan.address, 'Via Melchiorre Gioia 86, 20125 Milano MI, Italia')
  assert.equal(milan.precision, 'street')
  assert.equal(milan.position_attribution, 'osm')
  assert.equal(milan.time_zone, 'Europe/Rome')
  assert.ok(milan.sources.some(source => source.url === 'https://dati.comune.milano.it/dataset/ds634-numeri-civici-coordinate'))
  assert.deepEqual(milan.schedules, [])
  assert.deepEqual(milan.destinations.map(link => link.url), ['https://www.facebook.com/reel/1767744660600423/'])
  const turin = churches.get('it-turin-moncalieri')
  assert.equal(turin.address, 'Corso Fratelli Rosselli 2, 10024 Moncalieri TO, Italia')
  assert.equal(turin.precision, 'street')
  assert.equal(turin.position_attribution, 'osm')
  assert.ok(turin.sources.some(source => source.url === 'https://www.openstreetmap.org/way/58779942'))
  assert.deepEqual(turin.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/3009108205908267/',
    'https://www.facebook.com/reel/543082951526982/',
  ])
  const berlin = churches.get('de-berlin')
  assert.equal(berlin.precision, 'locality')
  assert.equal(berlin.address, undefined)
  assert.deepEqual(berlin.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/1265126835690023/',
    'https://www.facebook.com/reel/758433349735975/',
    'https://www.facebook.com/reel/347637124522637/',
  ])
  const franceGreeting = pilotDirectory.broadcasts.find(link => link.id === 'lldm-france-paris-lyon-new-year-recording')
  assert.equal(franceGreeting.publisher, 'La Lumière du Monde · Francia')
  assert.equal(franceGreeting.url, 'https://www.facebook.com/reel/1288354843058321/')
  assert.equal(franceGreeting.state, 'ended')
  for (const [slug, url] of [
    ['ch-geneva-vernier', 'https://www.facebook.com/reel/407944055390773/'],
    ['ch-geneva-vernier', 'https://www.facebook.com/reel/1198185285185163/'],
    ['ch-vaud-lausanne', 'https://www.facebook.com/reel/1721704481791980/'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
    assert.ok(church.destinations.some(link => link.url === url && link.state === 'ended'))
  }
  assert.equal(churches.has('ch-zurich'), false)
  const zurichGreeting = pilotDirectory.broadcasts.find(link => link.id === 'lldm-switzerland-zurich-greeting-recording')
  assert.equal(zurichGreeting.publisher, 'La Lumière du Monde · Lausana')
  assert.equal(zurichGreeting.label, 'Grabación · Saludo del grupo de Zúrich')
  assert.equal(zurichGreeting.url, 'https://www.facebook.com/reel/2116805672172721/')
  assert.equal(zurichGreeting.state, 'ended')
  const bariRecording = pilotDirectory.broadcasts.find(link => link.id === 'lldm-italy-naples-bari-recording')
  assert.equal(bariRecording.publisher, 'Italia · Nápoles y Bari')
  assert.equal(bariRecording.url, 'https://www.facebook.com/reel/337716808432446/')
  assert.equal(bariRecording.state, 'ended')
  const bariIntroduction = pilotDirectory.broadcasts.find(link => link.id === 'lldm-italy-bari-introduction-recording')
  assert.equal(bariIntroduction.publisher, 'La Luce del Mondo · Bari')
  assert.equal(bariIntroduction.url, 'https://www.facebook.com/reel/318993043854066/')
  assert.equal(bariIntroduction.state, 'ended')
  assert.equal(churches.has('it-bari'), false)
  const varsovia = churches.get('pl-varsovia')
  assert.equal(varsovia.precision, 'locality')
  assert.equal(varsovia.address, undefined)
  assert.equal(varsovia.time_zone, 'Europe/Warsaw')
  assert.deepEqual(varsovia.destinations, [])
  const ensenada = churches.get('mx-ensenada')
  assert.equal(ensenada.precision, 'street')
  assert.match(ensenada.address, /Calle Mexicali 102/)
  assert.equal(ensenada.destinations[0].kind, 'official_site')
  assert.equal(ensenada.destinations[0].url, 'https://www.lldmensenada.org.mx/')
  const richmond = churches.get('us-va-richmond')
  assert.equal(richmond.precision, 'street')
  assert.equal(richmond.address, '104 Cowardin Ave, Richmond, VA 23224')
})

test('Canadian listings keep verified directions and signed-out viewing availability separate', () => {
  const churches = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  const toronto = churches.get('ca-on-toronto-north-york')
  assert.equal(toronto.precision, 'street')
  assert.equal(toronto.position_attribution, 'toronto')
  assert.equal(toronto.address, '800 Arrow Rd, Unit 16, North York, ON M9M 2Z8')
  assert.ok(toronto.sources.some(source => source.name.endsWith('9038142')))
  assert.ok(toronto.sources.some(source => source.url === 'https://open.toronto.ca/open-data-licence/'))
  assert.ok(toronto.destinations.some(link => link.url === 'https://www.facebook.com/people/LLDM-Toronto-Canada/100064713367486/'))
  assert.deepEqual(toronto.destinations.filter(link => link.state === 'ended').map(link => link.url), [
    'https://www.facebook.com/reel/993040690092436/',
    'https://www.facebook.com/reel/1086751643638350/',
  ])
  const montreal = churches.get('ca-qc-montreal')
  assert.equal(montreal.address, '547 32e Avenue, Pointe-aux-Trembles, Montréal, QC H1A 3L3')
  assert.equal(montreal.precision, 'street')
  assert.equal(montreal.time_zone, 'America/Toronto')
  assert.ok(montreal.sources.some(source => source.name.includes('1149822141')))
  assert.ok(montreal.sources.some(source => source.name.includes('02100288')))
  const ottawa = churches.get('ca-on-ottawa')
  assert.equal(ottawa.precision, 'locality')
  assert.equal(ottawa.address, undefined)
  assert.ok(ottawa.sources.some(source => source.url.startsWith('https://apps.cra-arc.gc.ca/')))
  assert.deepEqual(ottawa.destinations.map(link => link.url), ['https://www.facebook.com/reel/1510470424010252/'])
  const surrey = churches.get('ca-bc-surrey')
  assert.equal(surrey.locality, 'Surrey')
  assert.equal(surrey.precision, 'street')
  assert.equal(surrey.address, '10705 King George Blvd, Surrey, BC, Canada')
  assert.deepEqual(surrey.destinations.map(link => link.url), ['https://www.facebook.com/reel/26662696970080925/'])
  const quebec = churches.get('ca-qc-quebec-city')
  assert.equal(quebec.precision, 'street')
  assert.equal(quebec.address, '98 Rue Saint-Jean, Québec, QC G1R 1N5')
  assert.equal(churchPhotoFor(quebec).author, 'Jeangagnon')
  assert.equal(churchPhotoFor(quebec).year, '2022')
  assert.deepEqual(quebec.destinations.map(link => link.url), ['https://www.facebook.com/reel/2063851941196023/'])
  assert.equal(churches.get('us-wa-vancouver').country_code, 'US')
  assert.deepEqual(montreal.destinations, [])
  const edmonton = churches.get('ca-ab-edmonton')
  assert.equal(edmonton.precision, 'locality')
  assert.equal(edmonton.address, undefined)
  assert.deepEqual(edmonton.destinations.map(link => link.url), ['https://www.facebook.com/reel/255689408543259/'])
  const sydney = churches.get('au-nsw-sydney')
  assert.equal(sydney.precision, 'locality')
  assert.equal(sydney.address, undefined)
  assert.deepEqual(sydney.destinations.map(link => link.url), [
    'https://www.facebook.com/reel/25054007307603401/',
    'https://www.facebook.com/reel/2126809777744689/',
    'https://www.facebook.com/reel/398195056107182/',
    'https://www.facebook.com/reel/862754814801962/',
    'https://www.facebook.com/lldmsydneyaus/videos/225427932689249/',
  ])
})

test('the Mexico registry keeps locality points, numbered venues and border time zones distinct', () => {
  const churches = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  for (const [slug, address, denueId] of [
    ['mx-bc-tijuana-otay-centenario', 'Calle Ing. Juan Ojeda Robles 759, Tijuana, Baja California', '152958'],
    ['mx-bc-rosarito-plan-libertador', 'CX47+9J, Playas de Rosarito, Baja California, México', '137564'],
    ['mx-jal-tlaquepaque-guayabitos', 'HJX8+G7, San Pedro Tlaquepaque, Jalisco, México', '1738716'],
    ['mx-jal-el-salto-la-huizachera', 'Calle Violeta 12, La Huizachera, Las Pintas, El Salto, Jalisco, México', '1741503'],
    ['mx-mex-san-martin-azcatepec', 'M2MM+CW, San Martín Azcatepec, Estado de México, México', '2093444'],
    ['mx-jal-guadalajara-lomas-del-gallo', 'Calle Fabián Carrillo 4138A, Lomas del Gallo, 44760 Guadalajara, Jalisco, México', '1941434'],
    ['mx-jal-guadalajara-oblatos-la-calera', 'Calle Hacienda La Calera 2788, Oblatos, 44700 Guadalajara, Jalisco, México', '1955172'],
    ['mx-jal-puerto-vallarta-el-pitillal', 'Calle 24 de Febrero 1202, El Mangal, 48290 Puerto Vallarta, Jalisco, México', '1929084'],
    ['mx-jal-las-palmas-de-arriba', 'Calle Francisco Villa 12, 48260 Las Palmas de Arriba, Jalisco, México', '1920986'],
    ['mx-pue-soltepec-el-progreso', '47JC+W6, Soltepec, Puebla, México', '3469359'],
    ['mx-pue-soltepec-cuauhtemoc', 'Calle 10 de Mayo 27, Soltepec, Puebla, México', '3472847'],
    ['mx-mex-nezahualcoyotl-la-aurora', 'C263+2C, Ciudad Nezahualcóyotl, Estado de México, México', '2256116'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'inegi')
    assert.ok(church.sources.some(source => source.name.endsWith(`Registro ${denueId}`)))
    assert.deepEqual(church.destinations, [])
  }
  const santaRosa = churches.get('mx-oax-oaxaca-lomas-de-santa-rosa')
  assert.equal(santaRosa.address, undefined)
  assert.equal(santaRosa.destinations[0].url, 'https://www.facebook.com/reel/2038801983606822/')
  assert.equal(santaRosa.destinations[0].state, 'ended')
  const granjas = churches.get('mx-bc-tijuana-granjas-la-esperanza')
  assert.equal(granjas.time_zone, 'America/Tijuana')
  assert.equal(granjas.precision, 'street')
  assert.equal(granjas.position_attribution, 'osm')
  assert.equal(granjas.address, 'FV8X+7F, Tijuana, Baja California, México')
  assert.ok(granjas.sources.some(source => source.url.endsWith('/100087248077417/')))
  assert.deepEqual(granjas.destinations, [])
  assert.equal(churches.get('mx-tab-jalpa-de-mendez-santa-ana').address, 'Calle 18 de Marzo 46, Santa Ana, 86200 Jalpa de Méndez, Tabasco')
  assert.equal(churches.get('mx-tab-macuspana-antiguo-campo-de-aviacion').address, 'Calle Antiguo Campo de Aviación 62, Macuspana, Tabasco')
  const villahermosa = churches.get('mx-tab-villahermosa')
  assert.equal(villahermosa.precision, 'locality')
  assert.equal(villahermosa.address, undefined)
  assert.ok(villahermosa.sources.some(source => source.url === 'https://lldm.org/casas-de-oracion/'))
  assert.ok(villahermosa.sources.every(source => !source.name.startsWith('INEGI · DENUE')))
  assert.notEqual(churches.get('mx-tab-tamulte-de-las-sabanas').latitude, churches.get('mx-tab-tocoal').latitude)
  const roble = churches.get('mx-bc-ensenada-villa-del-roble')
  assert.equal(roble.address, 'Avenida Isla Ángel de la Guarda 1211, Villa del Roble, 22842 Ensenada, Baja California')
  assert.equal(roble.time_zone, 'America/Tijuana')
  const meteoro = churches.get('mx-bc-mexicali-meteoro')
  const laLuna = churches.get('mx-bc-mexicali-la-luna')
  assert.notEqual(meteoro.longitude, laLuna.longitude)
  assert.equal(meteoro.address, undefined)
  assert.equal(laLuna.address, undefined)
  const vicenteGuerrero = churches.get('mx-bc-san-quintin-vicente-guerrero')
  assert.equal(vicenteGuerrero.name, 'Vicente Guerrero · San Quintín')
  assert.notEqual(vicenteGuerrero.latitude, churches.get('mx-bc-vicente-guerrero-los-algodones').latitude)
  assert.ok(vicenteGuerrero.sources.some(source => source.url === 'https://www.facebook.com/1785873821635166/videos/'))
  assert.deepEqual(vicenteGuerrero.destinations, [])
  assert.equal(churches.get('mx-mich-morelia-hermosa-provincia').address, 'Calle Nazaret 15, Hermosa Provincia, Morelia, Michoacán')
  assert.equal(churches.get('mx-mich-zacapu-libertadores-de-america').address,
    'Calle Augusto César Sandino 83, Libertadores de América, 58685 Zacapu, Michoacán')
  const patzcuaro = churches.get('mx-mich-patzcuaro-morelos')
  assert.equal(patzcuaro.precision, 'street')
  assert.equal(patzcuaro.address, undefined)
  assert.equal([...churches.values()].filter(church => church.locality === 'Pátzcuaro' && church.region === 'Michoacán, México').length, 1)
  const canindo = churches.get('mx-mich-zamora-canindo')
  assert.equal(canindo.precision, 'locality')
  assert.ok(canindo.sources.some(source => source.url.endsWith('/61586756891911/')))
  assert.deepEqual(canindo.destinations, [])
  const teran = churches.get('mx-chis-tuxtla-teran')
  assert.equal(teran.address, 'Calle Tercera Oriente Sur 625, Terán, 29050 Tuxtla Gutiérrez, Chiapas')
  assert.equal(teran.precision, 'street')
  assert.equal(churches.get('mx-chis-tonala').name, 'Tonalá · Chiapas')
  assert.equal(churches.get('mx-jal-tonala').name, 'Tonalá · Jalisco')
  assert.notEqual(churches.get('mx-chis-tonala').latitude, churches.get('mx-jal-tonala').latitude)
  for (const slug of ['mx-chis-las-margaritas', 'mx-chis-chiapa-de-corzo']) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
    assert.ok(church.sources.some(source => source.name === 'Google Maps · Ficha pública del templo'))
  }
  const casitas = churches.get('mx-ver-tecolutla-casitas')
  assert.equal(casitas.precision, 'locality')
  assert.equal(casitas.address, undefined)
  assert.equal([...churches.values()].filter(church => church.locality === 'Casitas' && church.region === 'Veracruz, México').length, 1)
  assert.equal(churches.get('mx-ver-teocelo-centro').address, 'Calle Cohetería 57, Centro, 91615 Teocelo, Veracruz')
  assert.equal(churches.get('mx-ver-xico-san-marcos-de-leon').address, 'Calle Los Carriles Viejos 16, Centro, 91247 San Marcos de León, Veracruz')
  const losRobles = churches.get('mx-ver-medellin-los-robles')
  assert.ok(losRobles.sources.some(source => source.name.endsWith('Registro 4465325')))
  assert.ok(losRobles.sources.some(source => source.url.includes('un-faro-de-fe-inauguran-majestuosa-casa-de-oracion-en-los-robles-veracruz')))
  const sumidero = churches.get('mx-ver-ixtaczoquitlan-sumidero')
  assert.ok(sumidero.sources.some(source => source.url === 'https://www.facebook.com/profile.php?id=61551726275433'))
  assert.deepEqual(sumidero.destinations, [])
  const elSol = churches.get('mx-mex-nezahualcoyotl')
  assert.equal(elSol.name, 'Nezahualcóyotl · El Sol')
  assert.equal(elSol.address, 'Calle 32 120, El Sol, 57200 Ciudad Nezahualcóyotl, Estado de México')
  assert.equal(churches.get('mx-mex-nezahualcoyotl-avenida-chimalhuacan').address,
    'Avenida Chimalhuacán 12, 57210 Ciudad Nezahualcóyotl, Estado de México')
  const ciudadAlegre = churches.get('mx-mex-chimalhuacan-ciudad-alegre')
  assert.equal(ciudadAlegre.locality, 'Acuitlapilco')
  assert.equal(ciudadAlegre.precision, 'locality')
  assert.ok(ciudadAlegre.sources.some(source => source.url.includes('esplendoroso-brillo-en-ciudad-alegre-chimalhuacan')))
  const sanMiguelXico = churches.get('mx-mex-valle-de-chalco-xico')
  assert.equal(sanMiguelXico.precision, 'street')
  assert.equal(sanMiguelXico.address, undefined)
  assert.ok(sanMiguelXico.sources.some(source => source.name.endsWith('Registro 2004265')))
  const zaragoza = churches.get('mx-mex-nicolas-romero-zaragoza')
  assert.ok(zaragoza.sources.some(source => source.url === 'https://www.facebook.com/lldmnredomex/'))
  assert.deepEqual(zaragoza.destinations, [])
  const irapuato = churches.get('mx-gto-irapuato')
  assert.equal(irapuato.address, 'Calle Río Balsas 506, Niños Héroes, 36668 Irapuato, Guanajuato')
  assert.ok(irapuato.sources.some(source => source.name.endsWith('Registro 1332348')))
  assert.deepEqual(irapuato.destinations, [])
  const romita = churches.get('mx-gto-romita-cuauhtemoc')
  assert.equal(romita.precision, 'street')
  assert.equal(romita.address, undefined)
  assert.ok(romita.sources.some(source => source.url === 'https://www.facebook.com/profile.php?id=100064347056092'))
  assert.deepEqual(romita.destinations, [])
  const benitoJuarez = churches.get('mx-sin-benito-juarez-campo-gobierno')
  assert.equal(benitoJuarez.precision, 'locality')
  assert.equal(benitoJuarez.time_zone, 'America/Mazatlan')
  assert.equal(benitoJuarez.address, undefined)
  const acatic = churches.get('mx-jal-acatic-agua-blanca')
  assert.equal(acatic.address, 'Calle Ignacio Altamirano 62, Agua Blanca, 45470 Acatic, Jalisco')
  const ixtapa = churches.get('mx-jal-puerto-vallarta-ixtapa')
  assert.equal(ixtapa.address, 'Calle Lázaro Cárdenas 360, 48280 Ixtapa, Jalisco')
  assert.deepEqual(ixtapa.destinations, [])
  const abedules = churches.get('mx-jal-tlajomulco-los-abedules')
  assert.equal(abedules.precision, 'locality')
  assert.equal(abedules.address, undefined)
  assert.ok(abedules.sources.some(source => source.url === 'https://www.geonames.org/13483977/'))
  const merida = churches.get('mx-yuc-merida')
  assert.equal(merida.name, 'Mérida · Sambulá')
  assert.equal(merida.precision, 'street')
  assert.equal(merida.address, undefined)
  assert.ok(merida.sources.some(source => source.url === 'https://www.facebook.com/61554684712638/videos/'))
  assert.deepEqual(merida.destinations, [])
  assert.equal(churches.get('mx-yuc-motul').address, 'Calle 20 165, Centro, 97430 Motul de Carrillo Puerto, Yucatán')
  const pustunich = churches.get('mx-yuc-pustunich')
  assert.equal(pustunich.precision, 'locality')
  assert.equal(pustunich.address, undefined)
  assert.deepEqual(pustunich.schedules, [])
  const vallejo = churches.get('vallejo')
  const roblesDominguez = churches.get('mx-cdmx-vallejo-robles-dominguez')
  assert.equal(vallejo.address, 'Avenida Insurgentes Norte 1113, Vallejo, 07870 Gustavo A. Madero, Ciudad de México')
  assert.equal(roblesDominguez.address, 'Eje 3 Norte Ingeniero Alfredo Robles Domínguez 224, Vallejo, 07870 Gustavo A. Madero, Ciudad de México')
  assert.notEqual(vallejo.latitude, roblesDominguez.latitude)
  assert.deepEqual(roblesDominguez.destinations, [])
  assert.equal(churches.get('mx-cdmx-iztapalapa').name, 'Iztapalapa · Francisco Villa')
  assert.equal(churches.get('mx-cdmx-iztapalapa').address, undefined)
  assert.equal(churches.get('mx-cdmx-xochimilco-san-gregorio-atlapulco').address, 'Avenida Chapultepec 109, San Gregorio Atlapulco, 16600 Xochimilco, Ciudad de México')
  const arcelia = churches.get('mx-gro-arcelia-progreso')
  const acapulcoProgreso = churches.get('mx-gro-acapulco-progreso')
  assert.equal(arcelia.locality, 'Arcelia')
  assert.equal(arcelia.address, undefined)
  assert.equal(acapulcoProgreso.address, 'Michoacán 17, Progreso, 39350 Acapulco de Juárez, Guerrero')
  const cumbres = churches.get('mx-gro-chilpancingo-cumbres-del-poniente')
  assert.equal(cumbres.precision, 'locality')
  assert.deepEqual(cumbres.destinations, [])
  const tequilaJalisco = churches.get('mx-jal-tequila')
  const tequilaVeracruz = churches.get('mx-ver-tequila')
  assert.equal(tequilaJalisco.name, 'Tequila · Jalisco')
  assert.equal(tequilaVeracruz.name, 'Tequila · Veracruz')
  assert.notEqual(tequilaJalisco.latitude, tequilaVeracruz.latitude)
  assert.ok(tequilaJalisco.sources.some(source => source.url === 'https://www.geonames.org/3981885/'))
  const headquarters = churches.get('mx-guadalajara-hermosa-provincia')
  assert.equal(headquarters.position_attribution, 'osm')
  assert.deepEqual(headquarters.destinations, [])
  const headquartersPhoto = churchPhotoFor(headquarters)
  assert.equal(headquartersPhoto.src, '/church-photos/guadalajara-hermosa-provincia.jpg')
  assert.equal(headquartersPhoto.author, 'Axel mora')
  assert.equal(headquartersPhoto.license, 'CC BY-SA 4.0')
  assert.equal(churchPhotoFor({ ...headquarters, sources: [] }), null)
  for (const slug of [
    'us-az-phoenix', 'us-ak-anchorage', 'mx-jal-guadalajara-bethel',
    'mx-ver-coatepec', 'mx-gto-silao', 'vallejo', 'us-ny-queens', 'us-ny-brooklyn-sunset-park',
    'us-ca-alameda', 'us-or-portland', 'us-ca-orange',
    'mx-chis-tapachula', 'mx-col-manzanillo-hermosa-provincia', 'mx-roo-cancun-region-231',
    'mx-ver-xalapa-alvaro-obregon', 'mx-ver-veracruz-francisco-canal', 'us-dc-washington',
    'us-fl-quincy', 'us-md-silver-spring-georgia-avenue',
    'us-tx-houston-central', 'sv-san-salvador-belen',
  ]) {
    const photo = churchPhotoFor(churches.get(slug))
    assert.ok(photo.src.startsWith('/church-photos/'))
    assert.ok(photo.alt)
    assert.ok(photo.author)
    assert.ok(photo.license)
  }
  const pueblaOriente = churches.get('mx-pue-puebla-21-oriente')
  assert.equal(pueblaOriente.address, 'Avenida 21 Oriente 1009, Puebla, Puebla')
  assert.deepEqual(pueblaOriente.destinations, [])
  const tehuacan = ['gabino-barreda', 'mexico-sur', 'san-vicente-ferrer']
    .map(suffix => churches.get(`mx-pue-tehuacan-${suffix}`))
  assert.equal(new Set(tehuacan.map(church => church.latitude)).size, 3)
  assert.ok(!churches.has('mx-pue-tehuacan'))
  assert.equal(tehuacan[0].address, 'Calle Gabino Barreda 728, 75780 Tehuacán, Puebla')
  assert.equal(tehuacan[1].address, undefined)
  const satelite = churches.get('mx-mor-cuernavaca-satelite')
  assert.equal(satelite.address, 'Calle Jazmín 119, Satélite, 62460 Cuernavaca, Morelos')
  assert.deepEqual(satelite.destinations, [])
  assert.deepEqual(churches.get('mx-mor-cuernavaca').destinations, [])
  const burgos = churches.get('mx-mor-cuautla-pablo-torres-burgos')
  assert.equal(burgos.precision, 'locality')
  assert.equal(burgos.address, undefined)
  assert.ok(burgos.sources.some(source => source.url === 'https://www.geonames.org/11266404/'))
  const palenque = churches.get('mx-chis-palenque')
  assert.equal(palenque.precision, 'locality')
  assert.equal(palenque.address, undefined)
  assert.equal(palenque.time_zone, 'America/Mexico_City')
  assert.ok(palenque.sources.some(source => source.name.endsWith('Registro 8542331')))
  const miguelAleman = churches.get('mx-tam-ciudad-miguel-aleman')
  assert.equal(miguelAleman.time_zone, 'America/Matamoros')
  const orizaba = churches.get('mx-ver-orizaba-centro')
  assert.equal(orizaba.precision, 'street')
  assert.equal(orizaba.address, 'Calle Norte 2 #1314, Centro, Orizaba, Veracruz')
  assert.deepEqual(orizaba.destinations, [])
  const ferrocarrilera = churches.get('mx-ver-xalapa-ferrocarrilera')
  const casaBlanca = churches.get('mx-ver-xalapa-lomas-de-casa-blanca')
  assert.notEqual(ferrocarrilera.longitude, casaBlanca.longitude)
  assert.equal(ferrocarrilera.address, 'Avenida Ferrocarril Interoceánico 397, Ferrocarrilera, Xalapa-Enríquez, Veracruz')
  assert.equal(casaBlanca.precision, 'street')
  assert.equal(casaBlanca.address, undefined)
  const tequila = churches.get('mx-ver-tequila')
  assert.equal(tequila.precision, 'locality')
  assert.ok(tequila.sources.some(source => source.url === 'https://www.geonames.org/3515799/'))
  const libertad = churches.get('mx-bc-tijuana-libertad')
  assert.equal(libertad.address, 'Juan García 11533, Libertad, Tijuana, Baja California')
  assert.equal(libertad.time_zone, 'America/Tijuana')
  const sanFelipe = churches.get('mx-bc-san-felipe-los-arcos')
  assert.equal(sanFelipe.address, 'Calle Mar de Creta 487, Los Arcos, 21850 San Felipe, Baja California')
  const solidaridad = churches.get('mx-bc-mexicali')
  assert.equal(solidaridad.name, 'Mexicali · Solidaridad')
  assert.equal(solidaridad.precision, 'street')
  assert.equal(solidaridad.address, undefined)
  const valleDorado = churches.get('mx-bc-tijuana-valle-dorado')
  assert.equal(valleDorado.precision, 'locality')
  assert.ok(valleDorado.sources.some(source => source.url === 'https://www.facebook.com/lldmvdtj/'))
  const caminoVerde = churches.get('mx-bc-tijuana-camino-verde')
  for (const [church, videoId] of [[valleDorado, '644363821833290'], [caminoVerde, '676903501698273']]) {
    const url = `https://www.facebook.com/reel/${videoId}/`
    assert.deepEqual(church.destinations.map(link => link.url), [url])
    assert.ok(church.sources.some(source => source.url === url))
    assert.equal(church.time_zone, 'America/Tijuana')
    assert.deepEqual(church.schedules, [])
  }
  const cortinas = churches.get('mx-son-ciudad-obregon')
  assert.equal(cortinas.address, 'Boulevard Ignacio Ramírez 134, Cortinas, Ciudad Obregón, Sonora')
  assert.equal(cortinas.precision, 'street')
  const puertoPenasco = churches.get('mx-son-puerto-penasco-lopez-portillo')
  assert.equal(puertoPenasco.address, 'Guillermo Prieto 365, José López Portillo, Puerto Peñasco, Sonora')
  assert.equal(puertoPenasco.time_zone, 'America/Hermosillo')
  assert.notEqual(puertoPenasco.latitude, churches.get('mx-son-puerto-penasco-ferrocarril').latitude)
  const loreto = churches.get('mx-bcs-loreto')
  assert.equal(loreto.time_zone, 'America/Mazatlan')
  assert.equal(loreto.precision, 'locality')
  assert.equal(loreto.address, undefined)
  const cananea = churches.get('mx-son-cananea')
  assert.ok(cananea.sources.some(source => source.url === 'https://www.facebook.com/people/LLDM-Cananea-Sonora/100075906469533/'))
  assert.deepEqual(cananea.destinations, [])
  const samalayuca = churches.get('mx-chh-samalayuca')
  assert.equal(samalayuca.precision, 'locality')
  assert.equal(samalayuca.time_zone, 'America/Ciudad_Juarez')
  const mezquital = churches.get('mx-chh-juarez-el-mezquital')
  assert.equal(mezquital.address, 'Soja 1473, El Mezquital, 32576 Ciudad Juárez, Chihuahua')
  assert.deepEqual(mezquital.destinations, [])
  const creel = churches.get('mx-chh-creel')
  assert.equal(creel.precision, 'street')
  assert.equal(creel.address, undefined)
  assert.ok(creel.sources.some(source => source.url === 'https://www.lldmcentenario.org/en-medio-de-la-sierra-tarahumara-la-luz-del-mundo-brilla/'))
  const nava = churches.get('mx-coa-nava-progreso')
  assert.equal(nava.time_zone, 'America/Matamoros')
  assert.equal(nava.precision, 'street')
  assert.equal(nava.address, undefined)
  const palau = churches.get('mx-coa-palau-tiro-3')
  assert.equal(palau.precision, 'locality')
  assert.equal(palau.address, undefined)
  const gomezPalacio = churches.get('mx-dgo-gomez-palacio-ruben-jaramillo')
  assert.equal(gomezPalacio.address, 'Avenida Francisco Villa 354, Rubén Jaramillo, 35040 Gómez Palacio, Durango')
  assert.notEqual(gomezPalacio.latitude, churches.get('mx-dgo-gomez-palacio').latitude)
  const ninosHeroes = churches.get('mx-coa-saltillo-ninos-heroes')
  assert.ok(ninosHeroes.sources.some(source => source.url === 'https://www.facebook.com/lldmnh'))
  assert.deepEqual(ninosHeroes.destinations, [])
  const eulalio = churches.get('mx-nl-eulalio-villarreal')
  assert.equal(eulalio.address, 'Villa de Santiago 601, Eulalio Villarreal Ayala, Ciudad General Escobedo, Nuevo León')
  assert.ok(eulalio.sources.some(source => source.url.endsWith('/reunion-dominical-en-la-colonia-eulalio-villarreal-de-monterrey/')))
  const fomerrey = churches.get('mx-nl-fomerrey-24')
  assert.equal(fomerrey.precision, 'locality')
  assert.equal(fomerrey.address, undefined)
  assert.ok(fomerrey.sources.some(source => source.url === 'https://www.geonames.org/11423212/'))
  const villaldama = churches.get('mx-nl-villaldama-centro')
  assert.ok(villaldama.sources.some(source => source.url === 'https://www.facebook.com/100063621154521/videos/'))
  assert.deepEqual(villaldama.destinations, [])
  const puertoMadero = churches.get('mx-chis-puerto-madero')
  assert.equal(puertoMadero.precision, 'locality')
  assert.ok(puertoMadero.sources.some(source => source.url.endsWith('/070890148')))
  const sanLucas = churches.get('mx-mor-jiutepec-san-lucas')
  const otilioMontano = churches.get('mx-mor-jiutepec-otilio-montano')
  assert.equal(sanLucas.address, 'Cedros 29, San Lucas, 62573 Jiutepec, Morelos')
  assert.equal(otilioMontano.precision, 'locality')
  assert.equal(otilioMontano.address, undefined)
  assert.equal(otilioMontano.destinations[0].state, 'unknown')
  const valleHermoso = churches.get('mx-tam-valle-hermoso')
  assert.equal(valleHermoso.time_zone, 'America/Matamoros')
  assert.equal(valleHermoso.address, 'Nuevo León 45, Las Palmas, Valle Hermoso, Tamaulipas')
  assert.equal(valleHermoso.precision, 'street')
  const carboneras = churches.get('mx-tam-carboneras')
  assert.equal(carboneras.precision, 'locality')
  assert.equal(carboneras.address, undefined)
  assert.ok(carboneras.sources.some(source => source.url === 'https://www.openstreetmap.org/way/795459228'))
  const riveras = churches.get('mx-tam-reynosa-riveras-del-carmen')
  assert.equal(riveras.time_zone, 'America/Matamoros')
  assert.equal(riveras.precision, 'street')
  assert.equal(riveras.address, undefined)
  const lomas = churches.get('mx-jal-lomas-del-sur')
  assert.equal(lomas.address, 'Calle Loma de la Habana 729, Lomas del Sur, 45650 Tlajomulco de Zúñiga, Jalisco')
  assert.equal(lomas.precision, 'street')
  for (const slug of ['mx-chih-hidalgo-del-parral-fatima', 'mx-mex-texcoco-san-bartolo', 'mx-sin-culiacancito']) {
    const church = churches.get(slug)
    assert.equal(church.precision, 'street')
    assert.equal(church.address, undefined)
    assert.deepEqual(church.destinations, [])
  }
  const ixtlahuacan = churches.get('mx-jal-ixtlahuacan-del-rio')
  assert.equal(ixtlahuacan.precision, 'locality')
  assert.equal(ixtlahuacan.address, undefined)
  assert.ok(ixtlahuacan.sources.some(source => source.url === 'https://www.geonames.org/4004274/'))
  const santiago = churches.get('mx-tlax-san-pablo-del-monte-santiago')
  assert.equal(santiago.address, 'La Paz Norte 103, Santiago, 90940 San Pablo del Monte, Tlaxcala')
  assert.equal(santiago.precision, 'street')
  const rioBlanco = churches.get('mx-ver-rio-blanco-modelo')
  assert.equal(rioBlanco.precision, 'street')
  assert.equal(rioBlanco.address, undefined)
  assert.equal(rioBlanco.destinations[0].url, 'https://www.facebook.com/LaLuzDelMundoRioBlanco/videos/')
  assert.equal(churches.get('mx-nay-san-jose-del-valle').time_zone, 'America/Bahia_Banderas')
  const sanIgnacio = churches.get('mx-nay-san-ignacio-bahia-de-banderas')
  assert.equal(sanIgnacio.locality, 'San Ignacio')
  assert.equal(sanIgnacio.time_zone, 'America/Bahia_Banderas')
  assert.equal(sanIgnacio.precision, 'locality')
  assert.ok(sanIgnacio.sources.some(source => source.url.endsWith('/180200082')))
  const laCompania = churches.get('mx-pue-la-compania-quecholac')
  const sanSimon = churches.get('mx-pue-san-simon-de-bravo')
  assert.equal(laCompania.locality, 'La Compañía')
  assert.equal(laCompania.address, undefined)
  assert.notEqual(laCompania.longitude, sanSimon.longitude)
  assert.deepEqual(laCompania.destinations, [])
  const xicotepec = churches.get('mx-pue-xicotepec-de-juarez')
  assert.ok(xicotepec.sources.some(source => source.name.endsWith('Registro 3424725')))
  assert.ok(xicotepec.sources.some(source => source.name === 'Google Maps · Ficha pública del templo'))
  const bucerias = churches.get('mx-nay-bucerias-javier-ovando')
  assert.equal(bucerias.precision, 'street')
  assert.equal(bucerias.time_zone, 'America/Bahia_Banderas')
  assert.equal(bucerias.address, 'Calle Luis Donaldo Colosio 152, Francisco Javier Ovando, Bucerías, Nayarit')
  const elGuamuchil = churches.get('mx-nay-el-guamuchil')
  const laPenita = churches.get('mx-nay-la-penita-de-jaltemba')
  assert.equal(elGuamuchil.time_zone, 'America/Bahia_Banderas')
  assert.equal(laPenita.time_zone, 'America/Mazatlan')
  assert.ok(elGuamuchil.sources.some(source => source.url.endsWith('/180200037')))
  assert.ok(laPenita.sources.some(source => source.url.endsWith('/180040128')))
  assert.equal(churches.get('mx-nay-tepic-calle-trabajo').address, 'Calle Trabajo 214, Heriberto Casas, 63080 Tepic, Nayarit')
  assert.equal(churches.get('mx-nay-tepic-heriberto-casas').address, 'Calle Ignacio López Rayón 389, Heriberto Casas, 63080 Tepic, Nayarit')
  assert.deepEqual(churches.get('mx-nay-tepic-los-sauces').destinations, [])
  const oaxacaLomaBonita = churches.get('mx-oax-oaxaca-loma-bonita')
  const lomaBonita = churches.get('mx-oax-loma-bonita')
  assert.equal(oaxacaLomaBonita.locality, 'Oaxaca de Juárez')
  assert.equal(lomaBonita.locality, 'Loma Bonita')
  assert.notEqual(oaxacaLomaBonita.latitude, lomaBonita.latitude)
  assert.equal(churches.get('mx-oax-san-antonio-de-la-cal-cipres').address, 'Calle Ciprés 7, San Antonio de la Cal, Oaxaca')
  for (const [slug, address, osmId] of [
    ['mx-oax-cuicatlan-el-llano', 'Q2WQ+FR, San Juan Bautista Cuicatlán, Oaxaca, México', '479210017'],
    ['mx-oax-huatulco-el-crucero', 'QP5C+WW, Fraccionamiento El Crucero, Oaxaca, México', '532327514'],
    ['mx-oax-juchitan-martires-31-de-julio', 'CXXR+MW, Juchitán de Zaragoza, Oaxaca, México', '357838419'],
    ['mx-oax-nochixtlan-chocano', 'FQ9F+R3, Asunción Nochixtlán, Oaxaca, México', '912649511'],
    ['mx-oax-putla-la-curena', '23JF+W2, Putla Villa de Guerrero, Oaxaca, México', '29544654'],
    ['mx-oax-acatlan-de-perez-figueroa', 'G9QQ+QP, Acatlán de Pérez Figueroa, Oaxaca, México', '678670402'],
    ['mx-ver-coatepec', 'Calle Amado Nervo 85, Coatepec, Veracruz, México', '98509607'],
    ['mx-gto-silao', 'Monte Sinaí 47, El Olivar, Silao, Guanajuato, México', '1120241681'],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'inegi')
    assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/way/${osmId}`))
  }
  assert.equal(churches.get('mx-oax-oaxaca-donaji').address, undefined)
  const tuxtepec = churches.get('mx-oax-tuxtepec')
  const manzanillo = churches.get('mx-col-manzanillo-hermosa-provincia')
  assert.notEqual(manzanillo.latitude, churches.get('mx-col-manzanillo').latitude)
  assert.equal(manzanillo.address, 'Boulevard Miguel de la Madrid y Calle Galilea, Santiago, Manzanillo, Colima, México')
  assert.ok(manzanillo.sources.some(source => source.url === 'https://www.openstreetmap.org/way/1338448356'))
  const tapachula = churches.get('mx-chis-tapachula')
  assert.equal(tapachula.precision, 'street')
  assert.equal(tapachula.position_attribution, 'osm')
  assert.equal(tapachula.address, undefined)
  assert.ok(tapachula.sources.some(source => source.url === 'https://tapachulamx.com/lugar/la-luz-del-mundo/'))
  assert.equal(tuxtepec.name, 'San Juan Bautista Tuxtepec · La Esperanza')
  assert.equal(tuxtepec.address, undefined)
  assert.ok(tuxtepec.sources.some(source => source.url === 'https://www.geonames.org/9100664/'))
  const tecali = churches.get('mx-pue-tecali')
  const tzocuilac = churches.get('mx-pue-tecali-tzocuilac')
  assert.equal(tecali.name, 'Tecali de Herrera · 2 Oriente')
  assert.equal(tecali.precision, 'street')
  assert.ok(tecali.sources.some(source => source.url === 'https://www.lldmcentenario.org/un-obrero-silencioso-se-levanta-en-tecali-puebla-mexico/'))
  assert.equal(tzocuilac.precision, 'locality')
  assert.notEqual(tecali.longitude, tzocuilac.longitude)
  const losPirules = churches.get('mx-slp-san-luis-potosi')
  assert.equal(losPirules.address, 'Calle Fidel Briano 300, Los Pirules, 78189 San Luis Potosí, San Luis Potosí')
  assert.equal(churches.get('mx-slp-san-luis-potosi-simon-diaz').address, 'Calle Centinelas 124, Simón Díaz, 78385 San Luis Potosí, San Luis Potosí')
  const elCarmen = churches.get('mx-hgo-tizayuca-el-carmen')
  assert.equal(elCarmen.precision, 'locality')
  assert.equal(elCarmen.position_attribution, 'inegi')
  assert.equal(elCarmen.address, undefined)
  assert.ok(elCarmen.sources.some(source => source.url.endsWith('/130690002')))
  const sanCayetano = churches.get('mx-hgo-pachuca-san-cayetano-el-bordo')
  assert.ok(sanCayetano.sources.some(source => source.url.includes('orfeon-de-la-luz-del-mundo')))
  assert.equal(churches.get('mx-zac-calera-victor-rosales-la-ladrillera').address, 'Ignacio Allende 61, La Ladrillera, Víctor Rosales, Zacatecas')
  assert.equal([...churches.values()].filter(church => church.locality === 'Fresnillo' && church.region === 'Zacatecas, México').length, 1)
  assert.equal(churches.get('mx-ags-aguascalientes-ojocaliente-iii').address, 'San Pedro 612, Ojocaliente III, 20196 Aguascalientes, Aguascalientes')
  assert.equal(churches.get('mx-col-armeria-lazaro-cardenas').address, 'Calle Cuauhtémoc 365, Lázaro Cárdenas, Ciudad de Armería, Colima')
  for (const [slug, address] of [
    ['mx-jal-colotlan', '4P6P+4F, Colotlán, Jalisco, México'],
    ['mx-jal-atotonilco-el-alto', 'GFXR+8R, Atotonilco el Alto, Jalisco, México'],
    ['mx-jal-tonala-jalisco-cuarta-seccion', 'Avenida San Gaspar 335, Tonalá, Jalisco, México'],
    ['mx-jal-san-jose-del-valle', 'Calle Pinos 1, San José del Valle, Tlajomulco de Zúñiga, Jalisco, México'],
    ['mx-jal-guadalajara-tetlan', 'Calle Marcelino Rentería 4317, Guadalajara, Jalisco, México'],
    ['mx-jal-guadalajara-maestro-aaron-joaquin', undefined],
    ['mx-jal-sayula', undefined],
    ['mx-jal-encarnacion-de-diaz', undefined],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'inegi')
    assert.equal(church.time_zone, 'America/Mexico_City')
  }
  const region97 = churches.get('mx-roo-cancun-region-97')
  assert.equal(region97.time_zone, 'America/Cancun')
  assert.equal(region97.precision, 'street')
  assert.equal(region97.address, '44WM+X3, Cancún, Quintana Roo, México')
  assert.equal(region97.destinations[0].id, 'mx-roo-cancun-region-97-facebook')
  assert.equal(region97.destinations[0].state, 'unknown')
  const region231 = churches.get('mx-roo-cancun-region-231')
  assert.equal(region231.precision, 'street')
  assert.equal(region231.address, '55H3+MX, Cancún, Quintana Roo, México')
  assert.notEqual(region231.longitude, region97.longitude)
  assert.equal(churches.get('mx-roo-cancun-region-63').address, '55C9+5Q, Cancún, Quintana Roo, México')
  assert.equal(churches.get('mx-roo-cancun-region-210').address, '546C+9M, Cancún, Quintana Roo, México')
  assert.equal(churches.get('mx-roo-cozumel').address, 'F3V7+32, San Miguel de Cozumel, Quintana Roo, México')
  for (const slug of ['mx-ver-xalapa-alvaro-obregon', 'mx-ver-veracruz-francisco-canal']) {
    assert.equal(churches.get(slug).precision, 'street')
    assert.equal(churches.get(slug).address, undefined)
  }
  assert.deepEqual(churches.get('mx-roo-isla-mujeres').destinations, [])
  assert.equal(churches.get('mx-col-manzanillo').name, 'Manzanillo · Francisco Villa')
  assert.equal(churches.get('mx-col-manzanillo-jalipa').precision, 'locality')
  assert.equal(churches.get('mx-coa-torreon-tlaloc').address, 'Calle Tláloc 2062, 27020 Torreón, Coahuila')
  assert.equal(churches.get('mx-mor-jiutepec-atenatitlan').address, 'Prolongación 6 Este 6, Atenatitlán, 62570 Jiutepec, Morelos')
  const sanCarlos = churches.get('mx-coa-jimenez-san-carlos')
  assert.equal(sanCarlos.time_zone, 'America/Matamoros')
  assert.equal(sanCarlos.precision, 'locality')
  assert.equal(sanCarlos.address, undefined)
  const campestre = churches.get('mx-son-san-luis-rio-colorado')
  assert.equal(campestre.name, 'San Luis Río Colorado · Campestre')
  assert.equal(campestre.precision, 'street')
  assert.equal(campestre.address, undefined)
  assert.equal([...churches.values()].filter(church => church.locality === 'San Luis Río Colorado').length, 1)
  const celaya = churches.get('mx-gto-celaya-lagos')
  assert.equal(celaya.precision, 'street')
  assert.equal(celaya.address, undefined)
})

test('Guatemala uses documented localities and distinguishes congregation and publisher pages', () => {
  const churches = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  const guatemala = pilotDirectory.churches.filter(church => church.country_code === 'GT')
  assert.equal(guatemala.length, 29)
  assert.equal(guatemala.filter(church => church.address).length, 11)
  assert.ok(guatemala.every(church => hasMapPoint(church) && church.time_zone === 'America/Guatemala'))
  assert.deepEqual(churches.get('gt-chimaltenango').destinations, [])
  const reviewedDirections = [
    ['gt-chimaltenango', 'M59Q+C3, Chimaltenango, Guatemala', 'way/104289509'],
    ['gt-villa-nueva', 'GC7G+2WF, Villa Nueva, Guatemala', 'way/50877778'],
    ['gt-barberena', '8J6J+7V, Barberena, Santa Rosa, Guatemala', 'way/163875131'],
    ['gt-alta-verapaz-coban', 'FJ88+27F, Cobán, Guatemala', 'way/1102459510'],
    ['gt-guatemala-ciudad-peronia', 'H9GQ+RFC, Villa Nueva, Guatemala', 'way/1315254032'],
    ['gt-jutiapa', '74W3+9V2, Jutiapa, Guatemala', 'way/190633959'],
    ['gt-quiche-chichicastenango', 'WVPR+7FR, Chichicastenango, Guatemala', 'way/404284013'],
    ['gt-peten-san-benito', 'W37V+JWR, San Benito, Petén, Guatemala', 'way/407164965'],
    ['gt-solola-godinez', 'PW43+6C9, Godínez, Guatemala', 'way/390919785'],
    ['gt-escuintla-el-carmen', '86FP+46J, El Carmen, Escuintla, Guatemala', 'way/1102468205'],
  ]
  for (const [slug, address, osmId] of reviewedDirections) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/${osmId}`))
  }
  assert.equal(churches.get('gt-jalapa').address, undefined)
  assert.equal(churches.has('gt-peten-santa-elena'), false)
  assert.equal(churches.has('gt-el-progreso-sanarate'), false)
  const laEsperanza = churches.get('gt-la-esperanza-quetzaltenango')
  assert.equal(laEsperanza.address, '4a Calle 6-48, Zona 1, La Esperanza, Quetzaltenango, Guatemala')
  assert.equal(laEsperanza.precision, 'street')
  assert.ok(laEsperanza.sources.some(source => source.url === 'https://www.openstreetmap.org/way/173385881'))
  assert.ok(laEsperanza.destinations.some(link => link.url === 'https://www.facebook.com/reel/1379120063212941/' && link.state === 'ended'))
  const zona5 = churches.get('gt-guatemala-ciudad-de-guatemala')
  const zona21 = churches.get('gt-guatemala-zona-21')
  assert.notEqual(zona5.latitude, zona21.latitude)
  assert.equal(zona21.precision, 'locality')
  assert.equal(zona21.address, undefined)
  assert.deepEqual(zona5.destinations, [])
  const publisher = pilotDirectory.broadcasts.find(link => link.id === 'lldm-guatemala-reels')
  assert.equal(publisher.url, 'https://www.facebook.com/lldmgt/reels/')
  assert.equal(publisher.state, 'unknown')
  const lasPozas = churches.get('gt-barberena-las-pozas')
  assert.notEqual(lasPozas.longitude, churches.get('gt-barberena').longitude)
  assert.equal(lasPozas.precision, 'locality')
  assert.equal(lasPozas.address, undefined)
  assert.ok(lasPozas.sources.some(source => source.url === 'https://www.geonames.org/12069384/'))
  assert.equal(lasPozas.destinations[0].id, 'lldm-guatemala-las-pozas-anniversary')
  assert.equal(lasPozas.destinations[0].url, 'https://www.facebook.com/reel/694467377077337/')
  assert.equal(lasPozas.destinations[0].state, 'ended')
  assert.ok(!pilotDirectory.broadcasts.some(link => link.url === lasPozas.destinations[0].url))
  const laLaguna = pilotDirectory.broadcasts.find(link => link.id === 'gt-huehuetenango-la-laguna-greeting')
  assert.equal(laLaguna.url, 'https://www.facebook.com/122141103146779066/videos/651195481229037/')
  assert.equal(laLaguna.state, 'ended')
  assert.equal(churches.has('gt-huehuetenango-la-laguna'), false)
  const jutiapa = churches.get('gt-jutiapa')
  assert.notEqual(jutiapa.latitude, churches.get('gt-jutiapa-el-progreso').latitude)
  assert.equal(jutiapa.destinations[0].url, 'https://www.facebook.com/reel/410066938212316/')
  assert.equal(jutiapa.destinations[0].state, 'ended')
  const escuintla = churches.get('gt-escuintla')
  const elCarmen = churches.get('gt-escuintla-el-carmen')
  assert.notEqual(escuintla.latitude, elCarmen.latitude)
  assert.ok(escuintla.destinations.some(link => link.url === 'https://www.facebook.com/reel/1145043187754678/' && link.state === 'ended'))
  const chichicastenango = churches.get('gt-quiche-chichicastenango')
  assert.equal(chichicastenango.precision, 'street')
  assert.ok(chichicastenango.sources.some(source => source.url === 'https://www.openstreetmap.org/way/404284013'))
  assert.equal(churches.has('gt-quiche-xabiyaguach'), false)
  const chipaca = churches.get('gt-quiche-chipaca')
  assert.equal(chipaca.locality, 'Chipacá')
  assert.equal(chipaca.precision, 'locality')
  assert.equal(chipaca.destinations[0].url, 'https://www.facebook.com/reel/1370703037768757/')
  assert.equal(churches.has('gt-solola-panajachel'), false)
})

test('Chile publishes numbered directions and distinguishes the three Talca-area congregations', () => {
  const churches = new Map(pilotDirectory.churches
    .filter(church => church.country_code === 'CL')
    .map(church => [church.slug, church]))
  assert.equal(churches.size, 25)
  assert.equal([...churches.values()].filter(church => church.address).length, 20)
  for (const church of churches.values()) {
    assert.ok(hasMapPoint(church))
    assert.deepEqual(church.schedules, [])
  }

  const puntaArenas = churches.get('cl-punta-arenas')
  assert.equal(puntaArenas.time_zone, 'America/Punta_Arenas')
  assert.equal(puntaArenas.precision, 'street')
  assert.equal(puntaArenas.address, 'Avenida Independencia 21, Punta Arenas, Chile')
  assert.ok(puntaArenas.sources.some(source => source.url === 'https://www.openstreetmap.org/node/8406031243'))
  assert.deepEqual(puntaArenas.destinations, [])

  const quinta = churches.get('cl-santiago-quinta-normal')
  const pudahuel = churches.get('cl-santiago-pudahuel')
  const renca = churches.get('cl-santiago-renca')
  assert.match(quinta.address, /Meza Bell 2757/)
  assert.match(pudahuel.address, /Santa Victoria 1184/)
  assert.equal(renca.address, 'Rafael Negrete 5095, Renca, Santiago, Chile')
  assert.equal(new Set([quinta.latitude, pudahuel.latitude, renca.latitude]).size, 3)
  assert.equal(quinta.destinations[0].url, 'https://www.facebook.com/reel/1916671942441870/')

  const talca = churches.get('cl-talca-centro')
  const hurtado = churches.get('cl-talca-villa-hurtado')
  const paltos = churches.get('cl-talca-los-paltos')
  assert.match(talca.address, /3½ Sur 2485/)
  assert.equal(hurtado.address, 'Calle 3 Oriente 3009, Talca, Chile')
  assert.equal(paltos.precision, 'locality')
  assert.equal(new Set([talca.latitude, hurtado.latitude, paltos.latitude]).size, 3)
  assert.equal(hurtado.destinations[0].url, 'https://www.facebook.com/reel/2252996078469134/')

  const coronel = churches.get('cl-biobio-coronel')
  assert.equal(coronel.locality, 'Coronel')
  assert.equal(coronel.address, 'XVQ4+2F, Coronel, Biobío, Chile')
  assert.deepEqual(coronel.destinations, [])
  for (const [slug, address, way] of [
    ['cl-alto-hospicio', 'MVGP+FR, Alto Hospicio, Chile', 1283051454],
    ['cl-maule-maule', 'F8M7+4Q, Maule, Chile', 784660961],
    ['cl-los-angeles', 'GJMG+F5, Los Ángeles, Biobío, Chile', 1237119054],
    ['cl-puerto-montt', 'J48Q+V8, Arrayán, Puerto Montt, Chile', 266639591],
  ]) {
    const church = churches.get(slug)
    assert.equal(church.address, address)
    assert.equal(church.precision, 'street')
    assert.equal(church.position_attribution, 'osm')
    assert.ok(church.sources.some(source => source.url === `https://www.openstreetmap.org/way/${way}`))
  }
  for (const slug of ['cl-la-serena', 'cl-maule-puipuyen', 'cl-temuco', 'cl-osorno']) {
    const church = churches.get(slug)
    assert.equal(church.address, undefined)
    assert.equal(church.precision, 'locality')
  }
  for (const [slug, id] of [
    ['cl-nueva-imperial', '560442606405655'], ['cl-osorno', '630716881238048'], ['cl-puerto-montt', '2606040416258096'],
  ]) {
    const [recording] = churches.get(slug).destinations
    assert.equal(recording.url, `https://www.facebook.com/reel/${id}/`)
    assert.equal(recording.kind, 'watch')
    assert.equal(recording.state, 'ended')
  }
  assert.equal(churches.get('cl-valdivia').destinations[0].url, 'https://www.facebook.com/reel/1239774644320229/')
  const chile = pilotDirectory.broadcasts.find(link => link.id === 'lldm-chile')
  assert.equal(chile.kind, 'channel')
  assert.equal(chile.url, 'https://www.facebook.com/LaLuzdelMundoChile/reels/')
  assert.equal(chile.state, 'unknown')
})
