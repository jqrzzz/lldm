import assert from 'node:assert/strict'
import { test } from 'node:test'
import { pilotDirectory } from '../lib/pilot-directory.mjs'
import { hasMapPoint } from '../lib/viewer.mjs'
import { hondurasCongregations } from '../lib/directory-data/honduras.mjs'
import { centenarioRegionalCongregations } from '../lib/directory-data/centenario-regional.mjs'

test('the reviewed pilot keeps approximate pins, attributable sources, and public links separate from live status', () => {
  assert.ok(pilotDirectory.churches.length > 1)
  assert.deepEqual(new Set(pilotDirectory.churches.map(church => church.country_code)), new Set(['AR', 'AU', 'BO', 'BR', 'BZ', 'CA', 'CL', 'CO', 'CR', 'DE', 'DO', 'EC', 'ES', 'FR', 'GB', 'GQ', 'GT', 'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'SV', 'US', 'UY']))
  const nationalCity = pilotDirectory.churches.find(church => church.slug === 'national-city')
  assert.equal(nationalCity.address, '605 E 8th St, National City, CA 91950')
  assert.ok(nationalCity.destinations.some(link => link.url === 'https://www.facebook.com/lldmnationalcity/'))
  const ottawa = pilotDirectory.churches.find(church => church.slug === 'ca-on-ottawa')
  assert.equal(ottawa.precision, 'locality')
  assert.equal(ottawa.address, undefined)
  const northAustin = pilotDirectory.churches.find(church => church.slug === 'us-tx-austin-north')
  assert.equal(northAustin.precision, 'street')
  assert.equal(northAustin.address, '507 E Wonsley Dr, Austin, TX 78753')
  const vallejo = pilotDirectory.churches.find(church => church.slug === 'vallejo')
  assert.equal(vallejo.address, 'Avenida Insurgentes Norte 1113, Vallejo, 07870 Gustavo A. Madero, Ciudad de México')
  assert.equal(vallejo.precision, 'street')
  assert.equal(vallejo.position_attribution, 'inegi')
  assert.ok(vallejo.destinations.some(link => link.url === 'https://lldmvallejo.org/'))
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
  const missionStreet = pilotDirectory.churches.find(church => church.slug === 'us-ca-san-francisco')
  assert.equal(missionStreet.address, '3199 Mission St, San Francisco, CA 94110')
  assert.deepEqual(missionStreet.destinations.map(link => link.url), ['https://www.facebook.com/lldmsfo/'])
  const fallbrook = pilotDirectory.churches.find(church => church.slug === 'us-ca-fallbrook')
  assert.equal(fallbrook.precision, 'locality')
  assert.equal(fallbrook.address, undefined)
  const redlands = pilotDirectory.churches.find(church => church.slug === 'us-ca-redlands')
  assert.equal(redlands.precision, 'street')
  assert.equal(redlands.address, undefined)
  const spain = pilotDirectory.churches.filter(church => church.country_code === 'ES')
  assert.equal(spain.length, 44)
  assert.ok(spain.every(church => !church.address && church.precision === 'locality'))
  assert.equal(spain.find(church => church.slug === 'es-el-fraile-tenerife').time_zone, 'Atlantic/Canary')
  const slugs = new Set()
  for (const church of pilotDirectory.churches) {
    assert.ok(!slugs.has(church.slug))
    slugs.add(church.slug)
    if (church.precision) {
      assert.ok(hasMapPoint(church))
      assert.ok(['locality', 'street'].includes(church.precision))
      assert.ok(church.sources.length >= 2)
    } else {
      assert.equal(church.latitude, null)
      assert.equal(church.longitude, null)
      assert.ok(church.sources.length)
    }
    assert.match(church.reviewed_on, /^\d{4}-\d{2}-\d{2}$/)
    new Intl.DateTimeFormat('es', { timeZone: church.time_zone })
  }

  for (const target of [...pilotDirectory.churches.flatMap(church => church.destinations), ...pilotDirectory.broadcasts]) {
    assert.equal(new URL(target.url).protocol, 'https:')
    assert.equal(target.state, 'unknown')
    assert.equal(target.live_until, undefined)
  }
})

test('regional congregation reports supply locality pins without inferring venue or live status', () => {
  assert.equal(centenarioRegionalCongregations.length, 34)
  assert.equal(centenarioRegionalCongregations.filter(church => church.destinations.length).length, 6)
  for (const church of centenarioRegionalCongregations) {
    assert.equal(church.precision, 'locality')
    assert.equal(church.address, undefined)
    assert.equal(church.position_attribution, 'geonames')
    assert.equal(new URL(church.sources[0].url).hostname, 'www.lldmcentenario.org')
    assert.equal(new URL(church.sources[1].url).hostname, 'www.geonames.org')
  }
})

test('Latin American venue listings distinguish directions, area pins and public congregation pages', () => {
  const churches = new Map(pilotDirectory.churches.map(church => [church.slug, church]))
  const granizal = churches.get('co-medellin-granizal')
  assert.equal(granizal.precision, 'street')
  assert.equal(granizal.position_attribution, 'osm')
  assert.equal(granizal.address, 'Calle 104 #39B-21, Medellín')
  const quiroga = churches.get('co-bogota-quiroga-sur')
  assert.equal(quiroga.precision, 'locality')
  assert.equal(quiroga.address, undefined)
  const puntaArenas = churches.get('cl-punta-arenas')
  assert.equal(puntaArenas.precision, 'locality')
  assert.equal(puntaArenas.time_zone, 'America/Punta_Arenas')
  assert.deepEqual(puntaArenas.destinations, [])
  const laChorrera = churches.get('pa-la-chorrera')
  assert.equal(laChorrera.precision, 'locality')
  assert.equal(laChorrera.address, undefined)
  assert.deepEqual(laChorrera.destinations, [{
    id: 'pa-la-chorrera-facebook', provider: 'facebook', kind: 'channel',
    url: 'https://www.facebook.com/LLDMLaChorreraPanama/', state: 'unknown',
  }])
  const laBarriada = churches.get('pa-bocas-la-barriada')
  assert.equal(laBarriada.locality, 'Changuinola')
  assert.equal(laBarriada.precision, 'locality')
  assert.equal(laBarriada.address, undefined)
  assert.deepEqual(laBarriada.destinations, [])
  const rio = churches.get('br-rio')
  assert.equal(rio.time_zone, 'America/Sao_Paulo')
  assert.equal(rio.precision, 'locality')
  assert.equal(rio.destinations[0].url, 'https://www.facebook.com/aluzdomundobrasil/')
})

test('Honduras keeps unmatched temples in the directory without guessed pins or contact details', () => {
  assert.equal(hondurasCongregations.length, 71)
  assert.equal(hondurasCongregations.filter(hasMapPoint).length, 67)
  assert.equal(hondurasCongregations.filter(item => item.destinations.length).length, 22)
  assert.ok(hondurasCongregations.every(item => !item.address && !item.phone))
  const unresolved = hondurasCongregations.find(item => item.slug === 'hn-cortes-pena-blanca')
  assert.equal(unresolved.precision, null)
  assert.equal(unresolved.sources[0].url, 'https://lldmhonduras.org/directorio-templos/')
  const pasoHondo = hondurasCongregations.find(item => item.slug === 'hn-valle-paso-hondo')
  assert.equal(pasoHondo.locality, 'Goascorán')
  assert.equal(pasoHondo.precision, 'locality')
  const vidaNueva = hondurasCongregations.find(item => item.slug === 'hn-cortes-vida-nueva')
  assert.equal(vidaNueva.precision, null)
  assert.equal(vidaNueva.destinations[0].state, 'unknown')
})
