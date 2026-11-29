// November 2026 DENUE venue coordinates corroborated with mapped places of worship.
export function denueSource(part, denueId) {
  return {
    name: `INEGI · DENUE, noviembre de 2026 · Registro ${denueId}`,
    url: `https://www.inegi.org.mx/contenidos/masiva/denue/denue_00_81_${part}_csv.zip`,
  }
}

function reviewedVenue(latitude, longitude, part, denueId, osmType, osmId) {
  return {
    latitude,
    longitude,
    precision: 'street',
    position_attribution: 'inegi',
    sources: [
      denueSource(part, denueId),
      { name: 'OpenStreetMap · Lugar de culto', url: `https://www.openstreetmap.org/${osmType}/${osmId}` },
    ],
  }
}

export const vallejoVenue = {
  ...reviewedVenue(19.4690023, -99.13773882, 1, 782289, 'way', 217900268),
  address: 'Avenida Insurgentes Norte 1113, Vallejo, 07870 Gustavo A. Madero, Ciudad de México',
}

const venues = [
  ["mx-cam-sihochac", "Sihochac", "Sihochac", "Campeche", "America/Merida",
    [19.50033077, -90.58785118], [1, 197909, "node", 6439545556]],
  ["mx-coa-matamoros-hidalgo", "Hidalgo · Matamoros", "Hidalgo", "Coahuila", "America/Monterrey",
    [25.48991139, -103.13906457], [1, 241170, "node", 10881096128]],
  ["mx-coa-torreon-lazaro-cardenas", "Torreón · Lázaro Cárdenas", "Torreón", "Coahuila", "America/Monterrey",
    [25.50003773, -103.41547905], [1, 310492, "node", 14168597509]],
  ["mx-coa-torreon-tierra-y-libertad", "Torreón · Tierra y Libertad", "Torreón", "Coahuila", "America/Monterrey",
    [25.55591616, -103.4132295], [1, 307531, "way", 257373002]],
  ["mx-coa-ciudad-acuna-lazaro-cardenas", "Ciudad Acuña · Lázaro Cárdenas", "Ciudad Acuña", "Coahuila", "America/Matamoros",
    [29.30569659, -100.95015856], [1, 228035, "way", 878597130], "Calle Benjamín Canales 310, Lázaro Cárdenas, 26289 Ciudad Acuña, Coahuila"],
  ["mx-gro-chilpancingo-vista-hermosa", "Chilpancingo · Vista Hermosa", "Chilpancingo de los Bravo", "Guerrero", "America/Mexico_City",
    [17.54880671, -99.5098172], [1, 1367986, "node", 6611914649], "Calle Carlos Castañón 61, Vista Hermosa, 39050 Chilpancingo, Guerrero"],
  ["mx-gro-xochistlahuaca-cruz-larga", "Xochistlahuaca · Cruz Larga", "Xochistlahuaca", "Guerrero", "America/Mexico_City",
    [16.7944485, -98.24122636], [1, 1481641, "node", 7143840420]],
  ["mx-jal-atequiza", "Atequiza · Lomas de Atequiza", "Atequiza", "Jalisco", "America/Mexico_City",
    [20.39325112, -103.14193218], [1, 8845926, "way", 886156985], "Calle Álvaro Obregón 2, Lomas de Atequiza, 45860 Atequiza, Jalisco", "https://www.facebook.com/ATEQUIZAJA30/"],
  ["mx-mich-zitacuaro-el-moral", "Zitácuaro · El Moral", "Heroica Zitácuaro", "Michoacán", "America/Mexico_City",
    [19.42602223, -100.35362228], [1, 2643754, "way", 1087033930]],
  ["mx-mex-san-martin-cuautlalpan", "San Martín Cuautlalpan · La Loma", "San Martín Cuautlalpan", "Estado de México", "America/Mexico_City",
    [19.27918549, -98.83316493], [1, 2377240, "node", 6429148796]],
  ["mx-mex-xonacatlan", "Xonacatlán", "Xonacatlán", "Estado de México", "America/Mexico_City",
    [19.40206175, -99.5310388], [1, 2546468, "node", 14165172267], "Calle José María Morelos y Pavón 122, 52060 Xonacatlán, Estado de México"],
  ["mx-nay-tepic-heriberto-casas", "Tepic · Heriberto Casas", "Tepic", "Nayarit", "America/Mazatlan",
    [21.52052925, -104.90169743], [2, 2885491, "way", 262918546], "Calle Ignacio López Rayón 389, Heriberto Casas, 63080 Tepic, Nayarit"],
  ["mx-nay-san-blas-jose-maria-mercado", "San Blas · José María Mercado", "San Blas", "Nayarit", "America/Mazatlan",
    [21.54179704, -105.27998199], [2, 2874889, "way", 760954146]],
  ["mx-nay-tepic-26-de-septiembre", "Tepic · 26 de Septiembre", "Tepic", "Nayarit", "America/Mazatlan",
    [21.47378785, -104.88298856], [2, 2885966, "way", 925732911], "Calle Heriberto Casas 11, 26 de Septiembre, 63196 Tepic, Nayarit"],
  ["mx-nay-la-labor", "La Labor", "La Labor", "Nayarit", "America/Mazatlan",
    [21.37217482, -104.7192081], [2, 7257434, "way", 1455341468]],
  ["mx-nl-la-ascencion", "La Ascención", "La Ascención", "Nuevo León", "America/Monterrey",
    [24.32432802, -99.91435148], [2, 8261156, "way", 781577988]],
  ["mx-oax-tehuantepec-la-soledad", "Santo Domingo Tehuantepec · La Soledad", "Santo Domingo Tehuantepec", "Oaxaca", "America/Mexico_City",
    [16.32161325, -95.24415504], [2, 3211775, "node", 10055027717], "Avenida Tlaxcala 20, La Soledad, 70760 Santo Domingo Tehuantepec, Oaxaca"],
  ["mx-oax-oaxaca-jose-vasconcelos", "Oaxaca de Juárez · José Vasconcelos", "Oaxaca de Juárez", "Oaxaca", "America/Mexico_City",
    [17.05905958, -96.71096589], [2, 3228523, "node", 12439814384], "Prolongación de Calzada de la República 110 B, José Vasconcelos, 68115 Oaxaca de Juárez, Oaxaca"],
  ["mx-son-puerto-penasco-ferrocarril", "Puerto Peñasco · Ferrocarril Playas", "Puerto Peñasco", "Sonora", "America/Hermosillo",
    [31.31668522, -113.54277929], [2, 3881353, "node", 516798818]],
  ["mx-son-hermosillo-pedregal", "Hermosillo · Pedregal de la Villa", "Hermosillo", "Sonora", "America/Hermosillo",
    [29.04554431, -110.95483954], [2, 3863758, "node", 13757576951], "Calle Plutarco Elías Calles 176, Pedregal de la Villa, 83290 Hermosillo, Sonora"],
  ["mx-tab-cardenas-centro", "Cárdenas · Centro", "Cárdenas", "Tabasco", "America/Mexico_City",
    [17.99439916, -93.37161846], [2, 3965656, "node", 6469072445], "Calle Reforma 27, Centro, 86500 Cárdenas, Tabasco"],
  ["mx-tam-nuevo-laredo-centro", "Nuevo Laredo · Centro", "Nuevo Laredo", "Tamaulipas", "America/Matamoros",
    [27.4939136, -99.49766234], [2, 4137383, "node", 5757203508], "Calle 20 de Noviembre San Antonio 625, Centro, 88000 Nuevo Laredo, Tamaulipas"],
  ["mx-tam-nuevo-laredo-praderas", "Nuevo Laredo · Praderas del Mezquital", "Nuevo Laredo", "Tamaulipas", "America/Matamoros",
    [27.51987588, -99.58957649], [2, 9715394, "node", 5774565431]],
  ["mx-ver-rafael-delgado-tercero", "Rafael Delgado · Tercero", "Rafael Delgado", "Veracruz", "America/Mexico_City",
    [18.81290547, -97.07279286], [2, 4385893, "way", 771011154]],
  ["mx-ver-jalapilla-novillero-chico", "Jalapilla · Novillero Chico", "Jalapilla", "Veracruz", "America/Mexico_City",
    [18.82058143, -97.08275936], [2, 4387843, "way", 1159724555]],
  ["mx-ver-campo-grande", "Campo Grande", "Campo Grande", "Veracruz", "America/Mexico_City",
    [18.82081241, -97.01277863], [2, 8241568, "way", 1358839694]],
  ["mx-zac-jerez-centro", "Jerez de García Salinas · Centro", "Jerez de García Salinas", "Zacatecas", "America/Mexico_City",
    [22.64206834, -102.98697552], [2, 4648690, "node", 6426170118], "Privada Ladrillera 6, Centro, 99300 Jerez de García Salinas, Zacatecas"],
  ["mx-ver-catemaco-centro", "Catemaco · Centro", "Catemaco", "Veracruz", "America/Mexico_City",
    [18.4213118, -95.10921626], [2, 4474255, "way", 1470243270], "Calle Independencia 24, Centro, 95870 Catemaco, Veracruz"],
  ["mx-mor-puente-de-ixtla-san-mateo", "Puente de Ixtla · San Mateo", "Puente de Ixtla", "Morelos", "America/Mexico_City",
    [18.62226023, -99.3198098], [2, 2790377, "way", 1389592294]],
  ["mx-ver-alvarado-pantanal", "Alvarado · Pantanal", "Alvarado", "Veracruz", "America/Mexico_City",
    [18.7791944, -95.7744344], [2, 7774309, "way", 1582531317]],
  ["mx-jal-guadalajara-division-del-norte", "Guadalajara · División del Norte", "Guadalajara", "Jalisco", "America/Mexico_City",
    [20.72194857, -103.33842949], [1, 1881399, "way", 881848973], "Calle Calixto 2940, División del Norte, 44230 Guadalajara, Jalisco"],
  ["mx-sin-culiacan-21-de-marzo", "Culiacán · 21 de Marzo", "Culiacán Rosales", "Sinaloa", "America/Mazatlan",
    [24.77842635, -107.36051688], [2, 3835127, "way", 573462678]],
  ["mx-mor-tetela-del-volcan-san-bartolo", "Tetela del Volcán · San Bartolo", "Tetela del Volcán", "Morelos", "America/Mexico_City",
    [18.88789076, -98.73147126], [2, 2807508, "way", 527286459], "Avenida López Avelar 9, San Bartolo, 62800 Tetela del Volcán, Morelos"],
  ["mx-dgo-la-ciudad", "La Ciudad", "La Ciudad", "Durango", "America/Monterrey",
    [23.73087178, -105.68119266], [1, 7425332, "way", 1239353828]],
  ["mx-oax-huajuapan-santa-teresa", "Huajuapan de León · Santa Teresa", "Heroica Ciudad de Huajuapan de León", "Oaxaca", "America/Mexico_City",
    [17.80542968, -97.76424633], [2, 3197982, "way", 1265002064], "Calle Cedros 11, Agencia Santa Teresa, 69005 Heroica Ciudad de Huajuapan de León, Oaxaca"],
]

export const mexicoVenueCongregations = venues.map(([
  slug, name, locality, state, time_zone, coordinates, evidence, address, facebook,
]) => {
  const venue = reviewedVenue(...coordinates, ...evidence)
  return {
    slug, name, locality, region: `${state}, México`, country_code: 'MX', time_zone,
    ...venue,
    sources: [...venue.sources, ...(facebook ? [{ name: 'Página de la congregación', url: facebook }] : [])],
    ...(address ? { address } : {}),
    reviewed_on: '2026-11-30',
    schedules: [],
    destinations: facebook ? [{
      id: `${slug}-facebook`, provider: 'facebook', kind: 'channel', url: facebook, state: 'unknown',
    }] : [],
  }
})
