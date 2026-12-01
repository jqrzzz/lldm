const reviewedOn = '2026-11-30'
const cnefe = 'https://ftp.ibge.gov.br/Cadastro_Nacional_de_Enderecos_para_Fins_Estatisticos/Censo_Demografico_2022/Arquivos_CNEFE/CSV/Municipio/'
const rioRecording = 'https://www.facebook.com/aluzdomundobrasil/videos/rio-de-janeiro-brasil-comemora-100-anos-de-esperan%C3%A7a-e-salva%C3%A7%C3%A3o-rio-de-janeiro-b/1499340951736955/'
const rioBaptismTalk = 'https://www.facebook.com/reel/1103982960531404/'
const curitibaRecording = 'https://www.facebook.com/aluzdomundobrasil/videos/379884930547736/'
const curitibaChoir = 'https://www.facebook.com/reel/153223412710821/'
const curitibaArchive = 'https://www.facebook.com/100068493614724/videos/'

function recording(id, url, label) {
  return { id, url, label, provider: 'facebook', kind: 'watch', state: 'ended', reviewed_on: reviewedOn }
}

function archive(id, url) {
  return { id, url, label: 'Archivo de videos', provider: 'facebook', kind: 'channel', state: 'unknown', reviewed_on: reviewedOn }
}

const rioReflections = [
  recording('br-rio-reflection-part-one-recording',
    'https://www.facebook.com/igrejaaluzdomundobrasil/videos/387512869486756/', 'Reflexión · Os planos de Deus (parte 1)'),
  recording('br-rio-reflection-part-two-recording',
    'https://www.facebook.com/igrejaaluzdomundobrasil/videos/293635162899533/', 'Reflexión · Os planos de Deus (parte 2)'),
  recording('br-rio-reflection-part-three-recording',
    'https://www.facebook.com/igrejaaluzdomundobrasil/videos/360467809275376/', 'Reflexión · Os planos de Deus (parte 3)'),
]

const curitibaRevelation = recording('br-curitiba-revelation-recording',
  'https://www.facebook.com/100068493614724/videos/2520686921365268/', 'Grabación · A Revelação')
const curitibaCalvary = recording('br-curitiba-calvary-recording',
  'https://www.facebook.com/100068493614724/videos/343903016774077/', 'Grabación · No monte Calvário')

export const brazilCongregations = [
  {
    slug: 'br-rio', name: 'Río de Janeiro · Madureira', locality: 'Río de Janeiro', region: 'Río de Janeiro, Brasil',
    address: 'Estrada Intendente Magalhães 10, Madureira, Rio de Janeiro - RJ, 21341-332, Brasil',
    latitude: -22.882905, longitude: -43.342595, precision: 'street', position_attribution: 'ibge',
    sources: [
      { name: 'IBGE · Registro de Madureira 43649782', url: `${cnefe}33_RJ/` },
      { name: 'CNPJá · Registro de Madureira', url: 'https://cnpja.com/office/68772300000122' },
      { name: 'Google Maps · Ficha pública en Madureira', url: 'https://www.google.com/maps/search/?api=1&query=Igreja+a+Luz+do+Mundo+Rio+de+Janeiro&query_place_id=ChIJfxIvQcRimQARGk5E7XREKx8' },
      { name: 'ViaCEP · Estrada Intendente Magalhães', url: 'https://viacep.com.br/ws/21341332/json/' },
      { name: 'Congregación de Río de Janeiro · Videos', url: 'https://www.facebook.com/igrejaaluzdomundobrasil/reels/' },
      { name: 'A Luz do Mundo Brasil · Grabación de Río de Janeiro', url: rioRecording },
      { name: 'Congregación de Río de Janeiro · Enseñanza sobre el bautismo', url: rioBaptismTalk },
      ...rioReflections.map(({ label, url }) => ({ name: label, url })),
    ],
    destinations: [
      recording('br-rio-anniversary-recording', rioRecording, 'Grabación · Centenario'),
      recording('br-rio-baptism-talk-recording', rioBaptismTalk, 'Grabación · Enseñanza sobre el bautismo'),
      ...rioReflections,
    ],
  },
  {
    slug: 'br-sao-paulo-saude', name: 'São Paulo · Saúde', locality: 'Saúde', region: 'São Paulo, Brasil',
    latitude: -23.61105, longitude: -46.64158, precision: 'locality', position_attribution: 'geonames',
    sources: [
      { name: 'GeoNames · Punto de Saúde', url: 'https://www.geonames.org/3445075/' },
      { name: 'Google Maps · Ficha pública del templo', url: 'https://www.google.com/maps/search/?api=1&query=Igreja+A+Luz+do+Mundo+Igreja+do+Deus+Vivo+Coluna+e+Apoio+S%C3%A3o+Paulo' },
      { name: 'ViaCEP · Rua Décio, Saúde', url: 'https://viacep.com.br/ws/04055090/json/' },
    ],
    destinations: [],
  },
  {
    slug: 'br-curitiba', name: 'Curitiba', locality: 'Curitiba', region: 'Paraná, Brasil',
    latitude: -25.42778, longitude: -49.27306, precision: 'locality', position_attribution: 'geonames',
    sources: [
      { name: 'GeoNames · Punto de Curitiba', url: 'https://www.geonames.org/3464975/' },
      { name: 'LLDM News · Bautismos en Curitiba', url: 'https://lldmnews.com/4693-2/' },
      { name: 'A Luz do Mundo Curitiba · Archivo', url: curitibaArchive },
      { name: 'A Luz do Mundo Brasil · Grabación de Curitiba', url: curitibaRecording },
      { name: 'Congregación de Curitiba · Coro', url: curitibaChoir },
      { name: 'A Luz do Mundo Curitiba · A Revelação', url: curitibaRevelation.url },
      { name: 'A Luz do Mundo Curitiba · No monte Calvário', url: curitibaCalvary.url },
    ],
    destinations: [
      recording('br-curitiba-greeting-recording', curitibaRecording, 'Grabación · Saludo de Curitiba'),
      recording('br-curitiba-choir-recording', curitibaChoir, 'Grabación · Coro de Curitiba'),
      curitibaRevelation,
      curitibaCalvary,
      archive('br-curitiba-archive', curitibaArchive),
    ],
  },
].map(church => ({
  ...church, country_code: 'BR', time_zone: 'America/Sao_Paulo', reviewed_on: reviewedOn, schedules: [],
}))

export const brazilBroadcasts = [
  {
    publisher: 'A Luz do Mundo · Brasil',
    ...recording('lldm-brazil-aflicao-recording', 'https://www.facebook.com/aluzdomundobrasil/videos/louvor-h%C3%A1-momentos-de-afli%C3%A7%C3%A3o/1423947023060993/', 'Grabación · Há momentos de aflição'),
  },
  {
    publisher: 'A Luz do Mundo · Brasil',
    ...recording('lldm-brazil-centennial-testimony-recording', 'https://www.facebook.com/aluzdomundobrasil/videos/2440494559709189/', 'Grabación · Testimonio del Centenario'),
  },
  {
    publisher: 'A Luz do Mundo · Brasil',
    ...recording('lldm-brazil-salvador-testimony-recording', 'https://www.facebook.com/reel/1036833888774567/', 'Grabación · Testimonio desde Salvador'),
  },
  {
    publisher: 'Igreja a Luz do Mundo Brasil',
    ...recording('lldm-brazil-brasilia-hymn-recording', 'https://www.facebook.com/reel/328297822377725/', 'Grabación · Coro de Brasilia'),
  },
  {
    publisher: 'A Luz do Mundo · Brasil',
    ...recording('lldm-brazil-centennial-choir', 'https://www.facebook.com/100064860991502/videos/2189118691861626/', 'Grabación · Coro del Centenario'),
  },
  {
    publisher: 'A Luz do Mundo · Brasil',
    ...recording('lldm-brazil-encontro-choir', 'https://www.facebook.com/100064860991502/videos/2550696195398356/', 'Grabación · Encontro Glorioso'),
  },
  {
    publisher: 'A Luz do Mundo · Brasil',
    ...recording('lldm-brazil-louvo-tua-vontade-recording',
      'https://www.facebook.com/100064860991502/videos/1343155764634413/', 'Grabación · Louvo Tua Vontade'),
  },
  {
    publisher: 'A Luz do Mundo · Brasil',
    ...archive('lldm-brazil-archive', 'https://www.facebook.com/100064860991502/videos/'),
  },
]
