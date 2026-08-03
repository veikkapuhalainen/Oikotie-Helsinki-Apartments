import { getHeaders } from './utils.js';

// Oikotie api's url
const API_URL = 'https://asunnot.oikotie.fi/api/search';

// Searching apartments only from Helsinki area
const LOCATION_HELSINKI = JSON.stringify([[64, 6, 'Helsinki']]);


// Helper function for parsing the desired data from an apartment card
function normalizeApartment(card) {

  const price = parseFloat((card.data?.price || '').replace(/[^\d,.]/g, '').replace(',', '.'));

  let size = (card?.data.size || '').split('/')[0].trim();
  size = parseFloat(size.replace(/[^\d,.]/g, '').replace(',', '.'));

  // Count the price per square meter manually
  const pricePerSqm = price && size ? Math.round(price / size) : null;

  return {
    id: card.cardId,
    url: card.url,
    description: card.data.description || '',
    roomConfiguration: card.data.roomConfiguration || '',
    rooms: card.data.rooms || null,
    size: card.data.size || '',
    price: card.data.price || '',
    pricePerSqm,
    address: card.location?.address || '',
    district: card.location?.district || '',
    city: card.location?.city || '',
    year: card.data.buildYear || '',
    buildingType: card.cardSubType || '',
    brand: card.company?.companyName || '',
    visits: card.data.visits || 0,
    visitsWeekly: card.data.visitsWeekly || 0,
    location: card.location || null,
    image: card.medias?.[0]?.imageDesktopWebP || card.medias?.[0]?.imageUrl || ''
  };
}


// Helper for locations' parsing
function resolveHelsinkiLocations(districtsParam) {
  if (!districtsParam) {
    const all = JSON.parse(LOCATION_HELSINKI);
    console.log('resolveHelsinkiLocations: no districts, using Helsinki:', all);
    return all;
  }

  const keys = districtsParam
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  const result = [];
  for (const key of keys) {
    const loc = HELSINKI_DISTRICTS[key];
    if (!loc) {
      console.warn('resolveHelsinkiLocations: unknown key', key);
    } else {
      result.push(loc);
    }
  }

  if (result.length === 0) {
    const all = JSON.parse(LOCATION_HELSINKI);
    console.log('resolveHelsinkiLocations: no matches, fallback to Helsinki:', all);
    return all;
  }

  console.log('resolveHelsinkiLocations:', districtsParam, '=>', result);
  return result;
}


  // Helper function to build URLSearchParams with array support
  function buildParams(obj, roomList, conditionList) {
    const p = new URLSearchParams();
    Object.entries(obj || {}).forEach(([k, v]) => {
    if (v === undefined || v === null) return;
    if (Array.isArray(v)) v.forEach(val => p.append(k, String(val)));
    else p.append(k, String(v));
  });
    if (roomList && roomList.length) {
      roomList.forEach(r => p.append('roomCount[]', String(r)));
    }
    if (conditionList && conditionList.length) {
      conditionList.forEach(c => p.append('conditionType[]', String(c)));
  }
    return p;
  };



// Main function that makes the request to oikotie's api and gathers the headers and params, returns the apartments for current page, the amount of
// total apartments found, page number and size
export default async function handler(req, res) {
  const { method } = req;
  if (method !== 'GET') return res.status(405).end('Method Not Allowed');

  const {
    page = 1,
    pageSize = 50,
    minPrice,
    maxPrice,
    minSize,
    maxSize,
    minPricePerSqm,
    maxPricePerSqm,
    rooms,
    conditions,
    sort = 'published_sort_desc',
    districts,
  } = req.query;

  const pageNum = Number(page);
  const size = Number(pageSize);
  const offset = (pageNum - 1) * size;

  try {
    const headers = await getHeaders();

    const locationsArray = resolveHelsinkiLocations(districts);

    const baseParams = {
      cardType: 100,
      locations: JSON.stringify(locationsArray),
    };

    if (minPrice) baseParams['price[min]'] = minPrice;
    if (maxPrice) baseParams['price[max]'] = maxPrice;
    if (minSize) baseParams['size[min]'] = minSize;
    if (maxSize) baseParams['size[max]'] = maxSize;

    let roomList = null;
    if (rooms) {
      roomList = rooms.split(',').map(s => s.trim()).filter(Boolean);
    }

    let conditionList = null;
    if (conditions) {
      conditionList = conditions.split(',').map(s => s.trim()).filter(Boolean);
    }

    // Make a request to api with limit and offset set to 0 to get the total amount of apartments found
    // Necessary information for pagination
    const totalParams = buildParams({...baseParams, limit: 0, offset: 0, }, roomList, conditionList);
    const totalRes = await fetch(`${API_URL}?${totalParams}`, { headers });
    const totalJson = await totalRes.json();
    const totalUnfiltered = totalJson.found || 0;


  // Create the params to request [pageSize = 50] apartments for current page
    const pageParams = buildParams({
      ...baseParams,
      limit: size,
      offset,
      sortBy: sort
    }, roomList, conditionList);

    const pageRes = await fetch(`${API_URL}?${pageParams}`, { headers });
    const pageJson = await pageRes.json();
    const cards = Array.isArray(pageJson.cards) ? pageJson.cards : [];
    let apartments = cards.map(normalizeApartment);


    // If pricePerSqm filters are set, filter ONLY this page locally
    const needsManual = Boolean(minPricePerSqm || maxPricePerSqm);

    if (needsManual) {
      if (minPricePerSqm) {
        const minPPS = Number(minPricePerSqm);
        apartments = apartments.filter(a => a.pricePerSqm != null && a.pricePerSqm >= minPPS);
      }
      if (maxPricePerSqm) {
        const maxPPS = Number(maxPricePerSqm);
        apartments = apartments.filter(a => a.pricePerSqm != null && a.pricePerSqm <= maxPPS);
      }
    }

    res.json({
      apartments,
      total: totalUnfiltered,
      page: pageNum,
      pageSize: size,
    });

  } catch (err) {
    console.error('❌ Error in /api/apartments:', err);
    res.status(500).json({ error: 'Failed to fetch apartments' });
  }
}


// Helsinki areas [id, type, label, Helsinki]
export const HELSINKI_DISTRICTS = {
  alppiharju: [1650, 4, "Alppiharju, Helsinki"],
  alppila: [335403, 4, "Alppila, Helsinki"],
  arabianranta: [335081, 4, "Arabianranta, Helsinki"],
  aurinkolahti: [335121, 4, "Aurinkolahti, Helsinki"],
  etela_haaga: [335375, 4, "Etelä-Haaga, Helsinki"],
  hermanni: [1659, 4, "Hermanni, Helsinki"],
  etu_toolo: [1651, 4, "Etu-Töölö, Helsinki"],
  haaga: [1667, 4, "Haaga, Helsinki"],
  konala: [1670, 4, "Konala, Helsinki"],
  hakaniemi: [335073, 4, "Hakaniemi, Helsinki"],
  herttoniemi: [1681, 4, "Herttoniemi, Helsinki"],
  herttoniemenranta: [335107, 4, "Herttoniemenranta, Helsinki"],
  honkasuo: [7829211, 4, "Honkasuo, Helsinki"],
  ita_pasila: [6347825, 4, "Itä-Pasila, Helsinki"],
  jollas: [335378, 4, "Jollas, Helsinki"],
  kaarela: [1671, 4, "Kaarela, Helsinki"],
  kaartinkaupunki: [1641, 4, "Kaartinkaupunki, Helsinki"],
  kaivopuisto: [1647, 4, "Kaivopuisto, Helsinki"],
  kalasatama: [5695451, 4, "Kalasatama, Helsinki"],
  kamppi: [1642, 4, "Kamppi, Helsinki"],
  kannelmaki: [335093, 4, "Kannelmäki, Helsinki"],
  kapyla: [1663, 4, "Käpylä, Helsinki"],
  karhusaari: [5351195, 4, "Karhusaari, Helsinki"],
  katajanokka: [1646, 4, "Katajanokka, Helsinki"],
  kallio: [1649, 4, "Kallio, Helsinki"],
  keskusta: [5695467, 4, "Keskusta, Helsinki"],
  kivikko: [1698, 4, "Kivikko, Helsinki"],
  koskela: [1664, 4, "Koskela, Helsinki"],
  kruunuvuorenranta: [11820624, 4, "Kruunuvuorenranta, Helsinki"],
  kruununhaka: [1639, 4, "Kruununhaka, Helsinki"],
  kulosaari: [1680, 4, "Kulosaari, Helsinki"],
  kumpula: [1662, 4, "Kumpula, Helsinki"],
  kylasaari: [11820678, 4, "Kyläsaari, Helsinki"],
  laajasalo: [1687, 4, "Laajasalo, Helsinki"],
  lansi_pasila: [5695491, 4, "Länsi-Pasila, Helsinki"],
  latokartano: [1726, 4, "Latokartano, Helsinki"],
  lauttasaari: [1669, 4, "Lauttasaari, Helsinki"],
  lehtisaari: [1707, 4, "Lehtisaari, Helsinki"],
  malmi: [1676, 4, "Malmi, Helsinki"],
  malminkartano: [335094, 4, "Malminkartano, Helsinki"],
  maunula: [335083, 4, "Maunula, Helsinki"],
  meilahti: [1653, 4, "Meilahti, Helsinki"],
  mellunmaki: [335120, 4, "Mellunmäki, Helsinki"],
  munkkiniemi: [1668, 4, "Munkkiniemi, Helsinki"],
  munkkivuori: [335089, 4, "Munkkivuori, Helsinki"],
  mustikkamaa_korkeasaari: [1657, 4, "Mustikkamaa-Korkeasaari, Helsinki"],
  niemenmaki: [335090, 4, "Niemenmäki, Helsinki"],
  oulunkyla: [1666, 4, "Oulunkylä, Helsinki"],
  pajamaki: [335114, 4, "Pajamäki, Helsinki"],
  pakila: [1672, 4, "Pakila, Helsinki"],
  paloheina: [335096, 4, "Paloheinä, Helsinki"],
  pikku_huopalahti: [335077, 4, "Pikku Huopalahti, Helsinki"],
  pohjois_haaga: [335085, 4, "Pohjois Haaga, Helsinki"],
  pohjois_pasila: [11820585, 4, "Pohjois-Pasila, Helsinki"],
  puistola: [335105, 4, "Puistola, Helsinki"],
  puotinharju: [335111, 4, "Puotinharju, Helsinki"],
  puotila: [335113, 4, "Puotila, Helsinki"],
  rastila: [5695535, 4, "Rastila, Helsinki"],
  meri_rastila: [5695499, 4, "Meri-Rastila, Helsinki"],
  roihuvuori: [335108, 4, "Roihuvuori, Helsinki"],
  ruoholahti: [335078, 4, "Ruoholahti, Helsinki"],
  roihupelto: [5695541, 4, "Roihupelto, Helsinki"],
  siltamaki: [335103, 4, "Siltamäki, Helsinki"],
  suurmetsa: [1679, 4, "Suurmetsä, Helsinki"],
  suutarila: [1678, 4, "Suutarila, Helsinki"],
  taka_toolo: [1652, 4, "Taka-Töölö, Helsinki"],
  tali: [1720, 4, "Tali, Helsinki"],
  tapaninkyla: [1677, 4, "Tapaninkylä, Helsinki"],
  tapanila: [1721, 4, "Tapanila, Helsinki"],
  tapaninvainio: [335102, 4, "Tapaninvainio, Helsinki"],
  toolo: [1724, 4, "Töölö, Helsinki"],
  tuomarinkyla: [1673, 4, "Tuomarinkylä, Helsinki"],
  vallila: [1660, 4, "Vallila, Helsinki"],
  vartioharju: [5695595, 4, "Vartioharju, Helsinki"],
  verajalaakso: [5695599, 4, "Veräjälaakso, Helsinki"],
  viikki: [1674, 4, "Viikki, Helsinki"],
  vuosaari: [1692, 4, "Vuosaari, Helsinki"],
  yla_malmi: [335100, 4, "Ylä-Malmi, Helsinki"]
};
