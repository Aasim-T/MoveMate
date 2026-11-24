const tourism = 'https://karnatakatourism.org/en';
const transportSource = 'https://bengaluruurban.nic.in/en/how-to-reach/';

const checkedOn = '2026-11-24';

function listing(id, category, name, description, tags, address, source) {
  return {
    id, category, name, description, tags, kind: 'verified_place',
    source: { url: source, checkedOn },
    location: {
      address,
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name + ', ' + address),
    },
  };
}

function guidance(id, category, name, description, tags, source, budgetFlexible = false) {
  return {
    id, category, name, description, tags, kind: 'general_guidance',
    ...(source && { source: { url: source, checkedOn } }),
    budgetFlexible,
  };
}

export const catalog = [
  listing('mtr-lalbagh', 'food', 'MTR Lalbagh Road',
    'A South Indian vegetarian restaurant. Check its menu and prices before visiting.',
    ['vegetarian', 'south-indian'], '14 Lalbagh Road, Bengaluru 560027',
    'https://mavallitiffinrooms.com/locations/lalbagh-road'),
  listing('nagarjuna-residency-road', 'food', 'Nagarjuna, Residency Road',
    'An Andhra restaurant whose published menu includes chicken and mutton biryani.',
    ['non-vegetarian', 'south-indian'], 'Residency Road, Bengaluru', 'https://www.nagarjunarestaurants.com/'),
  guidance('south-indian-meals', 'food', 'South Indian meals near home',
    'Look for a local meals counter or tiffin shop. Compare posted prices and ask what a full meal includes.',
    ['south-indian', 'vegetarian'], null, true),
  guidance('non-veg-meals', 'food', 'Non-vegetarian meal options',
    'Check neighbourhood menus for chicken meals, fish meals or biryani. Ask about portions, ingredients and current prices.',
    ['south-indian', 'non-vegetarian'], null, true),
  guidance('vegan-kitchens', 'food', 'Vegan-friendly meals to look for',
    'Ask whether a dish contains ghee, butter, milk or curd. Confirm ingredients directly before ordering.',
    ['vegan', 'vegetarian'], null, true),
  guidance('north-indian-meals', 'food', 'North Indian thali options',
    'Look for a nearby thali counter and check the menu for dishes and prices that fit your routine.',
    ['north-indian', 'vegetarian'], null, true),

  listing('cubbon-park', 'places', 'Cubbon Park',
    'A central public park for walks and time outdoors.',
    ['parks', 'sports', 'walking', 'family'], 'Ambedkar Veedhi, Bengaluru 560001',
    tourism + '/attractions/cubbon-park/'),
  listing('lalbagh', 'places', 'Lalbagh Botanical Garden',
    'A botanical garden in south Bengaluru with walking paths and planted collections.',
    ['parks', 'walking', 'family'], 'Lalbagh, Bengaluru',
    tourism + '/attractions/lalbagh-botanical-garden/'),
  listing('vital-museum', 'places', 'Visvesvaraya Industrial and Technological Museum',
    'A science and technology museum near Cubbon Park.',
    ['culture', 'family', 'college'], 'Kasturba Road, Bengaluru',
    'https://vismuseum.gov.in/how-to-reach.php'),
  guidance('neighbourhood-cafes', 'places', 'Cafés near your daily route',
    'Compare seating, noise and menu prices at cafés near home, campus or work before choosing a regular spot.',
    ['cafes', 'college', 'work'], null, true),
  guidance('local-sports', 'places', 'A nearby place to play sports',
    'Look for a public recreation ground or a sports facility on your usual route. Check access and booking details directly.',
    ['sports', 'college', 'family'], null, true),

  guidance('namma-metro', 'transport', 'Namma Metro',
    'Check the operator’s current network and plan the connection from the station to your destination.',
    ['metro', 'college', 'work'], transportSource, true),
  guidance('bmtc-bus', 'transport', 'BMTC city buses',
    'Find the closest stops to home and your daily destination. Check current routes and fares with the operator.',
    ['bus', 'college', 'work'], transportSource, true),
  guidance('walk-first-mile', 'transport', 'Walk the first or last stretch',
    'Try the short walk between home, a transport stop and key shops in daylight before relying on it daily.',
    ['walking'], null, true),
  guidance('cab-auto', 'transport', 'Plan a cab or auto for the last mile',
    'Compare a quoted fare when a walk or transit connection is impractical. Check the pickup point in advance.',
    ['cab', 'family']),

  listing('nimhans', 'essential_services', 'NIMHANS',
    'A specialist hospital. Check the institution’s services and choose a facility appropriate to your needs.',
    ['hospital'], 'Hosur Road / Marigowda Road, Bengaluru 560029', 'https://www.nimhans.ac.in/contact-us'),
  guidance('local-pharmacy', 'essential_services', 'Pharmacies near home',
    'Identify a pharmacy near your accommodation and verify its hours directly.',
    ['pharmacy']),
  guidance('grocery-store', 'essential_services', 'Supermarkets and grocery shops',
    'Locate a nearby grocery shop or supermarket and compare a short list of staple prices before choosing where to shop.',
    ['groceries', 'family'], null, true),
  guidance('bank-atm', 'essential_services', 'Banks and ATMs',
    'Use your bank’s official branch or ATM finder to locate an option near home or your daily route.',
    ['bank', 'atm']),
];
