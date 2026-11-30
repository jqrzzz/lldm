import { additionalSpainCongregations, spainVenueReviews } from './spain-venues.mjs'

// Regional event directory. The base coordinates represent localities.
const regionalSource = {
  name: 'Directorio regional · Centenario España',
  url: 'https://github.com/azvoice/lldm/blob/50c7510278f36d77745a2b67fac848e063745937/index.html#L496-L507',
}

const places = [
  ["es-almeria", "Almería", "Almería", "Andalucía", 36.83814, -2.45974, "Europe/Madrid", "geonames", "https://www.geonames.org/2521886/"],
  ["es-cordoba", "Córdoba", "Córdoba", "Andalucía", 37.89155, -4.77275, "Europe/Madrid", "geonames", "https://www.geonames.org/2519240/"],
  ["es-el-ejido", "El Ejido", "El Ejido", "Andalucía", 36.77629, -2.81456, "Europe/Madrid", "geonames", "https://www.geonames.org/2518494/"],
  ["es-granada", "Granada", "Granada", "Andalucía", 37.18817, -3.60667, "Europe/Madrid", "geonames", "https://www.geonames.org/2517117/", "https://www.facebook.com/profile.php?id=61565900161056"],
  ["es-jaen", "Jaén", "Jaén", "Andalucía", 37.76922, -3.79028, "Europe/Madrid", "geonames", "https://www.geonames.org/2516395/"],
  ["es-mijas", "Mijas", "Mijas", "Andalucía", 36.59575, -4.63728, "Europe/Madrid", "geonames", "https://www.geonames.org/2513882/"],
  ["es-motril", "Motril", "Motril", "Andalucía", 36.75066, -3.5179, "Europe/Madrid", "geonames", "https://www.geonames.org/2513477/"],
  ["es-sevilla", "Sevilla", "Sevilla", "Andalucía", 37.38283, -5.97317, "Europe/Madrid", "geonames", "https://www.geonames.org/2510911/"],
  ["es-sevilla-san-jeronimo", "Sevilla · San Jerónimo", "Sevilla", "Andalucía", 37.42454, -5.98458, "Europe/Madrid", "geonames", "https://www.geonames.org/2511364/"],
  ["es-zaragoza", "Zaragoza", "Zaragoza", "Aragón", 41.65606, -0.87734, "Europe/Madrid", "geonames", "https://www.geonames.org/3104324/"],
  ["es-gijon", "Gijón", "Gijón", "Asturias", 43.53573, -5.66152, "Europe/Madrid", "geonames", "https://www.geonames.org/3121424/"],
  ["es-santander", "Santander", "Santander", "Cantabria", 43.46589, -3.80493, "Europe/Madrid", "geonames", "https://www.geonames.org/3109718/"],
  ["es-salamanca", "Salamanca", "Salamanca", "Castilla y León", 40.96882, -5.66388, "Europe/Madrid", "geonames", "https://www.geonames.org/3111108/"],
  ["es-tordesillas", "Tordesillas", "Tordesillas", "Castilla y León", 41.50202, -5.00146, "Europe/Madrid", "geonames", "https://www.geonames.org/3107952/"],
  ["es-valladolid", "Valladolid", "Valladolid", "Castilla y León", 41.65541, -4.72353, "Europe/Madrid", "geonames", "https://www.geonames.org/3106672/"],
  ["es-alcazar-de-san-juan", "Alcázar de San Juan", "Alcázar de San Juan", "Castilla-La Mancha", 39.39011, -3.20827, "Europe/Madrid", "geonames", "https://www.geonames.org/2522131/", "https://www.facebook.com/profile.php?id=61565864691932"],
  ["es-cuenca", "Cuenca", "Cuenca", "Castilla-La Mancha", 40.06667, -2.13333, "Europe/Madrid", "geonames", "https://www.geonames.org/3124132/"],
  ["es-tarancon", "Tarancón", "Tarancón", "Castilla-La Mancha", 40.00851, -3.00731, "Europe/Madrid", "geonames", "https://www.geonames.org/3108317/", "https://www.facebook.com/profile.php?id=100066905280036"],
  ["es-barcelona", "Barcelona", "Barcelona", "Cataluña", 41.38879, 2.15899, "Europe/Madrid", "geonames", "https://www.geonames.org/3128760/"],
  ["es-reus", "Reus", "Reus", "Cataluña", 41.15612, 1.10687, "Europe/Madrid", "geonames", "https://www.geonames.org/3111933/"],
  ["es-sant-andreu-de-la-barca", "Sant Andreu de la Barca", "Sant Andreu de la Barca", "Cataluña", 41.44659, 1.97187, "Europe/Madrid", "geonames", "https://www.geonames.org/3110885/"],
  ["es-getafe", "Getafe", "Getafe", "Comunidad de Madrid", 40.30571, -3.73295, "Europe/Madrid", "geonames", "https://www.geonames.org/3121437/"],
  ["es-madrid", "Madrid", "Madrid", "Comunidad de Madrid", 40.4165, -3.70256, "Europe/Madrid", "geonames", "https://www.geonames.org/3117735/"],
  ["es-parla", "Parla", "Parla", "Comunidad de Madrid", 40.23604, -3.76752, "Europe/Madrid", "geonames", "https://www.geonames.org/3114256/"],
  ["es-torrejon-de-ardoz", "Torrejón de Ardoz", "Torrejón de Ardoz", "Comunidad de Madrid", 40.45535, -3.46973, "Europe/Madrid", "geonames", "https://www.geonames.org/3107784/"],
  ["es-valdemoro", "Valdemoro", "Valdemoro", "Comunidad de Madrid", 40.19081, -3.67887, "Europe/Madrid", "geonames", "https://www.geonames.org/3106868/"],
  ["es-alicante", "Alicante", "Alicante", "Comunidad Valenciana", 38.34517, -0.48149, "Europe/Madrid", "geonames", "https://www.geonames.org/2521978/"],
  ["es-castellon-de-la-plana", "Castellón de la Plana", "Castellón de la Plana", "Comunidad Valenciana", 39.98567, -0.04935, "Europe/Madrid", "geonames", "https://www.geonames.org/2519752/"],
  ["es-denia", "Dénia", "Dénia", "Comunidad Valenciana", 38.84078, 0.10574, "Europe/Madrid", "geonames", "https://www.geonames.org/2518878/"],
  ["es-puerto-de-sagunto", "Puerto de Sagunto", "Puerto de Sagunto", "Comunidad Valenciana", 39.6622, -0.21749, "Europe/Madrid", "geonames", "https://www.geonames.org/2518210/"],
  ["es-valencia", "Valencia", "Valencia", "Comunidad Valenciana", 39.47391, -0.37966, "Europe/Madrid", "geonames", "https://www.geonames.org/2509954/"],
  ["es-valencia-la-zaidia", "Valencia · La Zaidia", "Valencia", "Comunidad Valenciana", 39.48657, -0.37519, "Europe/Madrid", "osm", "https://www.openstreetmap.org/relation/5764479"],
  ["es-badajoz", "Badajoz", "Badajoz", "Extremadura", 38.87789, -6.97061, "Europe/Madrid", "geonames", "https://www.geonames.org/2521420/"],
  ["es-vigo", "Vigo", "Vigo", "Galicia", 42.23282, -8.72264, "Europe/Madrid", "geonames", "https://www.geonames.org/3105976/"],
  ["es-ibiza", "Ibiza", "Ibiza", "Islas Baleares", 38.90883, 1.43296, "Europe/Madrid", "geonames", "https://www.geonames.org/2516479/"],
  ["es-palma-de-mallorca", "Palma de Mallorca", "Palma de Mallorca", "Islas Baleares", 39.56939, 2.65024, "Europe/Madrid", "geonames", "https://www.geonames.org/2512989/"],
  ["es-arrecife-lanzarote", "Arrecife · Lanzarote", "Arrecife", "Islas Canarias", 28.96302, -13.54769, "Atlantic/Canary", "geonames", "https://www.geonames.org/2521570/"],
  ["es-el-fraile-tenerife", "El Fraile · Tenerife", "El Fraile", "Islas Canarias", 28.0122, -16.66872, "Atlantic/Canary", "osm", "https://www.openstreetmap.org/node/263732355"],
  ["es-pamplona", "Pamplona", "Pamplona", "Navarra", 42.81687, -1.64323, "Europe/Madrid", "geonames", "https://www.geonames.org/3114472/"],
  ["es-bilbao", "Bilbao", "Bilbao", "País Vasco", 43.26271, -2.92528, "Europe/Madrid", "geonames", "https://www.geonames.org/3128026/"],
  ["es-vitoria-gasteiz", "Vitoria-Gasteiz", "Vitoria-Gasteiz", "País Vasco", 42.84998, -2.67268, "Europe/Madrid", "geonames", "https://www.geonames.org/3104499/"],
  ["es-alcantarilla", "Alcantarilla", "Alcantarilla", "Región de Murcia", 37.96939, -1.21714, "Europe/Madrid", "geonames", "https://www.geonames.org/2522152/"],
  ["es-bullas", "Bullas", "Bullas", "Región de Murcia", 38.04667, -1.67227, "Europe/Madrid", "geonames", "https://www.geonames.org/2520727/"],
  ["es-lorca", "Lorca", "Lorca", "Región de Murcia", 37.67119, -1.7017, "Europe/Madrid", "geonames", "https://www.geonames.org/2514891/"],
]

export const spainCongregations = [
  ...places.map(([
    slug, name, locality, region, latitude, longitude, time_zone, position_attribution, coordinateSource, facebook,
  ]) => {
    const {
      point, evidence = [], facebook: reviewedPage = facebook, recordings = [],
      reviewed_on = '2026-11-29', ...venue
    } = spainVenueReviews[slug] ?? {}
    const { source, ...position } = point ?? {
      latitude, longitude, precision: 'locality', position_attribution,
      source: { name: position_attribution === 'osm' ? 'OpenStreetMap' : 'GeoNames', url: coordinateSource },
    }
    return {
      slug, name, locality, region, country_code: 'ES', time_zone,
      ...venue, ...position,
      reviewed_on,
      sources: [
        regionalSource, ...evidence,
        ...(reviewedPage ? [{ name: 'Facebook de la congregación', url: reviewedPage }] : []),
        source,
      ],
      schedules: [],
      destinations: [
        ...recordings,
        ...(reviewedPage ? [{
          id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: reviewedPage, state: 'unknown',
        }] : []),
      ],
    }
  }),
  ...additionalSpainCongregations,
]
