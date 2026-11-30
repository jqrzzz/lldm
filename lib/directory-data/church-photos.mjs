const venuePhotos = new Map([
  ['national-city', {
    venueSource: 'https://www.chamberofcommerce.com/business-directory/california/national-city/church/41476044-iglesia-la-luz-del-mundo',
    src: '/church-photos/national-city.jpg',
    width: 960,
    height: 710,
    alt: 'Fachada de La Luz del Mundo en National City',
    author: 'Roman Eugeniusz',
    year: '2015',
    source: 'https://commons.wikimedia.org/wiki/File:National_City,_CA,_USA_-_panoramio_(1).jpg',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  }],
  ['mx-guadalajara-hermosa-provincia', {
    venueSource: 'https://www.openstreetmap.org/way/695998100',
    src: '/church-photos/guadalajara-hermosa-provincia.jpg',
    width: 960,
    height: 720,
    alt: 'Exterior del templo de Hermosa Provincia en Guadalajara',
    author: 'Axel mora',
    source: 'https://commons.wikimedia.org/wiki/File:Templo_La_Luz_de_Mundo.JPG',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  }],
  ['us-az-phoenix', {
    venueSource: 'https://geocoding.geo.census.gov/geocoder/locations/onelineaddress?address=1206%20N%20Laurel%20Ave%2C%20Phoenix%2C%20AZ%2085007&benchmark=Public_AR_Current&format=json',
    src: '/church-photos/phoenix-laurel.jpg',
    width: 1024,
    height: 683,
    alt: 'Vista aérea del templo de La Luz del Mundo en Phoenix',
    author: 'Carol M. Highsmith',
    source: 'https://commons.wikimedia.org/wiki/File:Aerial_View_of_La_Luz_del_Mundo_Church_in_Phoenix,_AZ.jpg',
    license: 'Dominio público',
    licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Highsmith',
  }],
  ['us-ak-anchorage', {
    venueSource: 'https://www.openstreetmap.org/way/827416508',
    src: '/church-photos/anchorage.jpg',
    width: 1200,
    height: 1600,
    alt: 'Exterior del templo de La Luz del Mundo en Anchorage',
    author: 'CesarRoCha97',
    source: 'https://commons.wikimedia.org/wiki/File:Iglesia_La_Luz_Del_Mundo_en_Anchorage,_Alaska,_E.U..jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  }],
  ['mx-jal-guadalajara-bethel', {
    venueSource: 'https://www.openstreetmap.org/way/480542836',
    src: '/church-photos/guadalajara-bethel.jpg',
    width: 600,
    height: 337,
    alt: 'Exterior del templo de La Luz del Mundo en la colonia Bethel, Guadalajara',
    author: 'CesarRoCha97',
    source: 'https://commons.wikimedia.org/wiki/File:Iglesia_la_Luz_Del_Mundo_en_Colonia_Bethel_en_Guadalajara_Jalisco.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  }],
])

export function churchPhotoFor(church) {
  const photo = venuePhotos.get(church.slug)
  return photo && church.sources?.some(source => source.url === photo.venueSource) ? photo : null
}
