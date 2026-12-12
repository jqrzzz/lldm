import { additionalCongregations } from './directory-data/additional-congregations.mjs'
import { argentinaBroadcasts, argentinaCongregations } from './directory-data/argentina.mjs'
import { belizeBroadcasts, belizeCongregations } from './directory-data/belize.mjs'
import { boliviaBroadcasts, boliviaCongregations } from './directory-data/bolivia.mjs'
import { brazilBroadcasts, brazilCongregations } from './directory-data/brazil.mjs'
import { californiaCongregations } from './directory-data/california-venues.mjs'
import { centenarioRegionalCongregations } from './directory-data/centenario-regional.mjs'
import { chileCongregations, chilePublisher } from './directory-data/chile.mjs'
import { colombiaBroadcasts, colombiaCongregations } from './directory-data/colombia.mjs'
import { costaRicaBroadcasts, costaRicaCongregations } from './directory-data/costa-rica.mjs'
import { dominicanCongregations } from './directory-data/dominican-republic.mjs'
import { ecuadorBroadcasts, ecuadorCongregations } from './directory-data/ecuador.mjs'
import { equatorialGuineaBroadcasts, equatorialGuineaCongregations } from './directory-data/equatorial-guinea.mjs'
import { floridaBroadcasts, floridaCongregations } from './directory-data/florida.mjs'
import { georgiaNorthCarolinaCongregations, withCarolinasPositionReview } from './directory-data/georgia-carolinas.mjs'
import { elSalvadorBaptismRecording, elSalvadorCongregations } from './directory-data/el-salvador.mjs'
import { guatemalaBroadcasts, guatemalaCongregations } from './directory-data/guatemala.mjs'
import { hondurasCongregations, hondurasReportedCongregations } from './directory-data/honduras.mjs'
import { internationalCongregations } from './directory-data/international-congregations.mjs'
import { latinAmericaCongregations } from './directory-data/latin-america-venues.mjs'
import { mesoamericaCongregations } from './directory-data/mesoamerica.mjs'
import { mexicoLocalVenueCongregations } from './directory-data/mexico-local-venues.mjs'
import {
  mexicoRegistryLegalNameCongregations,
  mexicoRegistryLocalityCongregations,
  mexicoRegistryNameVariantCongregations,
  mexicoRegistryPairedLegalNameCongregations,
  mexicoRegistryStreetCongregations,
} from './directory-data/mexico-registry-localities.mjs'
import { mexicoVenueCongregations, vallejoVenue } from './directory-data/mexico-venues.mjs'
import { mexicoCongregations } from './directory-data/mexico.mjs'
import { mozambiqueBroadcasts, mozambiqueCongregations } from './directory-data/mozambique.mjs'
import { newYorkBroadcasts, newYorkNewJerseyCongregations, withNewYorkRecordings } from './directory-data/new-york-new-jersey.mjs'
import { nicaraguaBroadcasts, nicaraguaCongregations } from './directory-data/nicaragua.mjs'
import { officialGalleryCongregations } from './directory-data/official-gallery.mjs'
import { panamaBroadcasts, panamaCongregations } from './directory-data/panama.mjs'
import { paraguayBroadcasts, paraguayCongregations } from './directory-data/paraguay.mjs'
import { peruBroadcasts, peruCongregations } from './directory-data/peru.mjs'
import { puertoRicoCongregations } from './directory-data/puerto-rico.mjs'
import { regionalFollowupBroadcasts, regionalFollowupCongregations } from './directory-data/regional-followup.mjs'
import { spainBroadcasts } from './directory-data/spain-venues.mjs'
import { spainCongregations } from './directory-data/spain.mjs'
import { texasBroadcasts, texasExpansionCongregations } from './directory-data/texas-expansion.mjs'
import { texasCongregations } from './directory-data/texas.mjs'
import { uruguayBroadcasts, uruguayCongregations } from './directory-data/uruguay.mjs'
import { usVenueCongregations } from './directory-data/us-venue-review.mjs'

// Reviewed public snapshot for deployments without a directory database.
export const pilotDirectory = {
  churches: [
    {
      slug: 'san-antonio',
      name: 'San Antonio · Delgado',
      locality: 'San Antonio',
      country_code: 'US',
      region: 'Texas, EE. UU.',
      address: '714 Delgado St, San Antonio, TX 78207',
      time_zone: 'America/Chicago',
      latitude: 29.43748,
      longitude: -98.51464,
      precision: 'street',
      sources: [
        { name: 'Sitio de la congregación', url: 'https://www.lldmsat.org/' },
        { name: 'Geocodificador del Censo de EE. UU.', url: 'https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=714%20Delgado%20St%2C%20San%20Antonio%2C%20TX&benchmark=Public_AR_Current&format=json' },
        { name: 'Página de la congregación', url: 'https://www.facebook.com/lldmsat/' },
      ],
      reviewed_on: '2026-11-30',
      schedules: [
        { id: 'sat-school', weekday: 7, time: '10:00', name: 'Escuela dominical' },
        { id: 'sat-praise-thu', weekday: 4, time: '18:00', name: 'Servicio de alabanza' },
        { id: 'sat-praise-sun', weekday: 7, time: '17:00', name: 'Servicio de alabanza' },
      ],
      destinations: [
        { id: 'sat-site', kind: 'official_site', provider: 'website', url: 'https://www.lldmsat.org/', state: 'unknown' },
      ],
    },
    {
      slug: 'vallejo',
      name: 'Vallejo',
      locality: 'Gustavo A. Madero',
      country_code: 'MX',
      region: 'Ciudad de México, México',
      time_zone: 'America/Mexico_City',
      ...vallejoVenue,
      sources: [
        { name: 'Sitio de la congregación', url: 'https://lldmvallejo.org/' },
        { name: 'Página de la congregación', url: 'https://www.facebook.com/VallejoLLDM' },
        { name: 'Página de transmisiones de la congregación', url: 'https://lldmvallejo.org/inicio/transmision-en-vivo/' },
        ...vallejoVenue.sources,
        { name: 'Ficha pública · Dirección de Vallejo', url: 'https://www.findglocal.com/MX/Gustavo-A.-Madero/213099868723610/La-Luz-del-Mundo-en-Vallejo%2C-CDMX' },
      ],
      reviewed_on: '2026-11-30',
      schedules: [],
      destinations: [
        {
          id: 'vallejo-youtube', provider: 'youtube', kind: 'channel', state: 'unknown',
          url: 'https://www.youtube.com/c/ElMensajeroLLDMVallejo', label: 'Canal de YouTube', reviewed_on: '2026-12-12',
        },
        { id: 'vallejo-site', kind: 'official_site', provider: 'website', url: 'https://lldmvallejo.org/', state: 'unknown' },
      ],
    },
    ...texasCongregations,
    ...texasExpansionCongregations,
    ...usVenueCongregations.map(withNewYorkRecordings),
    ...newYorkNewJerseyCongregations,
    ...georgiaNorthCarolinaCongregations,
    ...californiaCongregations,
    ...additionalCongregations,
    ...mexicoCongregations,
    ...mexicoVenueCongregations,
    ...mexicoLocalVenueCongregations,
    ...mexicoRegistryLocalityCongregations,
    ...mexicoRegistryLegalNameCongregations,
    ...mexicoRegistryNameVariantCongregations,
    ...mexicoRegistryPairedLegalNameCongregations,
    ...mexicoRegistryStreetCongregations,
    ...centenarioRegionalCongregations,
    ...mesoamericaCongregations,
    ...latinAmericaCongregations,
    ...officialGalleryCongregations,
    ...internationalCongregations,
    ...regionalFollowupCongregations.map(withNewYorkRecordings).map(withCarolinasPositionReview),
    ...hondurasCongregations,
    ...hondurasReportedCongregations,
    ...argentinaCongregations,
    ...belizeCongregations,
    ...boliviaCongregations,
    ...brazilCongregations,
    ...chileCongregations,
    ...colombiaCongregations,
    ...costaRicaCongregations,
    ...dominicanCongregations,
    ...ecuadorCongregations,
    ...elSalvadorCongregations,
    ...equatorialGuineaCongregations,
    ...floridaCongregations,
    ...guatemalaCongregations,
    ...mozambiqueCongregations,
    ...nicaraguaCongregations,
    ...panamaCongregations,
    ...paraguayCongregations,
    ...peruCongregations,
    ...puertoRicoCongregations,
    ...spainCongregations,
    ...uruguayCongregations,
  ],
  broadcasts: [
    {
      id: 'lldm-youtube', publisher: 'La Luz del Mundo',
      url: 'https://www.youtube.com/@IglesiaLaLuzdelMundo',
      label: 'Canal de YouTube', provider: 'youtube', kind: 'channel', state: 'unknown',
      reviewed_on: '2026-12-12',
    },
    ...regionalFollowupBroadcasts,
    {
      id: 'centenario-puerto-la-libertad-replay',
      publisher: 'Centenario · Concierto de Puerto de la Libertad',
      label: 'Grabación · 29 nov. 2026',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/122129853470955253/videos/1139103082044719/',
      state: 'ended',
      reviewed_on: '2026-11-30',
    },
    {
      id: 'centenario-guapiles-replay',
      publisher: 'Centenario · Concierto de Guápiles',
      label: 'Grabación · 8 nov. 2026',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/122129853470955253/videos/1617458167061062/',
      state: 'ended',
      reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-jalisco-lazaro-cardenas-baptism-replay',
      publisher: 'Lázaro Cárdenas · Bautismos',
      label: 'Grabación · 7 sep. 2025',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/LldmLCardenas/videos/1898690304009413/',
      state: 'ended',
      reviewed_on: '2026-11-30',
    },
    {
      id: 'centenario',
      publisher: 'Centenario',
      provider: 'website',
      kind: 'broadcast_page',
      url: 'https://www.lldmcentenario.org/en-vivo/',
      state: 'unknown',
      reviewed_on: '2026-11-30',
    },
    {
      id: 'centenario-facebook-broadcasts',
      publisher: 'Centenario',
      label: 'Canal de transmisiones · Facebook',
      provider: 'facebook',
      kind: 'channel',
      url: 'https://www.facebook.com/lldmcentenario/live/',
      state: 'unknown',
      reviewed_on: '2026-12-03',
    },
    {
      id: 'centenario-plaza-bolivar-replay',
      publisher: 'Centenario · Concierto en Plaza Simón Bolívar',
      label: 'Grabación · 22 nov. 2026',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/lldmcentenario/videos/1200923998950499/',
      state: 'ended',
      reviewed_on: '2026-12-03',
    },
    {
      id: 'centenario-un-siglo-de-luz-replay',
      publisher: 'Centenario · Un Siglo de Luz',
      label: 'Grabación · 15 nov. 2026',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/lldmcentenario/videos/1898210564504757/',
      state: 'ended',
      reviewed_on: '2026-12-03',
    },
    chilePublisher,
    ...colombiaBroadcasts,
    elSalvadorBaptismRecording,
    {
      id: 'lldm-el-salvador-western-concert-recording',
      publisher: 'La Luz del Mundo · El Salvador',
      provider: 'facebook',
      kind: 'watch',
      label: 'Extracto · Concierto de la zona occidente',
      url: 'https://www.facebook.com/reel/1148002367987460/',
      state: 'ended',
      reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-el-salvador',
      publisher: 'La Luz del Mundo · El Salvador',
      provider: 'facebook',
      kind: 'channel',
      url: 'https://www.facebook.com/LaLuzdelMundoElSalvador/reels/',
      state: 'unknown',
      reviewed_on: '2026-11-30',
    },
    ...nicaraguaBroadcasts,
    ...guatemalaBroadcasts,
    ...argentinaBroadcasts,
    ...belizeBroadcasts,
    ...boliviaBroadcasts,
    ...brazilBroadcasts,
    ...costaRicaBroadcasts,
    ...ecuadorBroadcasts,
    ...equatorialGuineaBroadcasts,
    ...floridaBroadcasts,
    ...texasBroadcasts,
    ...newYorkBroadcasts,
    ...spainBroadcasts,
    ...mozambiqueBroadcasts,
    {
      id: 'lldm-guinea-bissau-baptism-recording',
      publisher: 'La Luz del Mundo · Jurisdicción de África', label: 'Grabación · Bautismos en Guinea-Bisáu',
      url: 'https://www.facebook.com/reel/1621043865713208/',
      kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: '2026-11-30',
    },
    ...panamaBroadcasts,
    ...paraguayBroadcasts,
    ...peruBroadcasts,
    ...uruguayBroadcasts,
    {
      id: 'lldm-italy-naples-bari-recording',
      publisher: 'Italia · Nápoles y Bari',
      label: 'Grabación · Saludo de aniversario',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/reel/337716808432446/',
      state: 'ended',
      reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-italy-bari-introduction-recording',
      publisher: 'La Luce del Mondo · Bari', label: 'Grabación · Presentación de Bari',
      url: 'https://www.facebook.com/reel/318993043854066/',
      kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-italy-bari-hymnbook-recording',
      publisher: 'La Luce del Mondo · Bari', label: 'Grabación · Cantos Adicionales en italiano',
      url: 'https://www.facebook.com/reel/1462816797834853/',
      kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-switzerland-zurich-greeting-recording',
      publisher: 'La Lumière du Monde · Lausana', label: 'Grabación · Saludo del grupo de Zúrich',
      url: 'https://www.facebook.com/reel/2116805672172721/',
      kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-gabon-libreville-hymn-recording',
      publisher: 'La Luz del Mundo · África', label: 'Grabación · La vie est si belle',
      url: 'https://www.facebook.com/100094155125118/videos/video-libreville-la-vie-est-si-bella/742129985223593/',
      kind: 'watch', provider: 'facebook', state: 'ended', reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-venezuela-choir-rehearsal',
      publisher: 'Orfeón de Venezuela',
      label: 'Grabación · Ensayo del coro',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/LaLuzDelMundoenVenezuela/videos/orfe%C3%B3n-de-venezuela-en-preparaci%C3%B3n-para-la-santa-cena-2026el-coraz%C3%B3n-de-la-igles/1376719131230912/',
      state: 'ended',
      reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-venezuela-san-isidro-preparation-recording',
      publisher: 'Venezuela · San Isidro, Ureña',
      label: 'Grabación · Preparación para la Santa Cena',
      provider: 'facebook',
      kind: 'watch',
      url: 'https://www.facebook.com/reel/1896292861125367/',
      state: 'ended',
      reviewed_on: '2026-11-30',
    },
    {
      id: 'lldm-venezuela-reels',
      publisher: 'La Luz del Mundo · Venezuela',
      provider: 'facebook',
      kind: 'channel',
      url: 'https://www.facebook.com/LaLuzDelMundoenVenezuela/reels/',
      state: 'unknown',
      reviewed_on: '2026-11-30',
    },
  ],
}
