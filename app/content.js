import {
  BedDouble, Bookmark, BriefcaseBusiness, Globe, HeartPlus, House, Landmark,
  MessageCircleMore, ShieldAlert, Sparkle, TrainFront, UserRound, Utensils, Wallet,
} from 'lucide-react';

export const navigation = [
  { id: 'home', label: 'Home', Icon: House },
  { id: 'for-you', label: 'For you', Icon: Sparkle },
  { id: 'explore', label: 'Explore map', Icon: Globe },
  { id: 'accommodation', label: 'Accommodation', Icon: BedDouble, shortcut: 'Stay' },
  { id: 'food', label: 'Food & restaurants', Icon: Utensils, shortcut: 'Eat' },
  { id: 'transportation', label: 'Transportation', Icon: TrainFront, shortcut: 'Get around' },
  { id: 'healthcare', label: 'Healthcare', Icon: HeartPlus, shortcut: 'Healthcare' },
  { id: 'education-jobs', label: 'Education & jobs', Icon: BriefcaseBusiness, shortcut: 'Learn & work' },
  { id: 'local-culture', label: 'Local culture', Icon: Landmark, shortcut: 'Local culture' },
  { id: 'budget', label: 'Budget planner', Icon: Wallet, shortcut: 'Budget' },
  { id: 'saved', label: 'Saved places', Icon: Bookmark },
  { id: 'ai-assistant', label: 'AI assistant', Icon: MessageCircleMore },
  { id: 'emergency', label: 'Emergency', Icon: ShieldAlert, shortcut: 'Emergency' },
  { id: 'profile', label: 'Profile & settings', Icon: UserRound },
];

export const profiles = {
  ananya: {
    name: 'Ananya', fullName: 'Ananya Sharma', role: 'Student', age: 21,
    greeting: 'Vanakkam, Ananya.',
    intro: 'Your Chennai chapter is looking bright. Here’s a day shaped around you.',
    priorities: 'Vegetarian · Shared housing · Public transport',
    matching: 'Vegetarian meals + low rent + public transport',
    audience: 'a vegetarian student',
    title: 'A good start, on a student budget.',
    description: 'Close to learning. Close to good food. Far from overwhelming.',
    budget: 18000, neighbourhood: 'Adyar', diet: 'Vegetarian',
    transport: 'Public transport · No specific access need in this sample',
    picks: [
      ['Budget-friendly stay', 'Adyar student shared stay', 'Adyar · Sample listing', 'Shared room, a study desk and a short bus ride to nearby campuses.', '₹8,000 / month'],
      ['Vegetarian pick', 'A simple South Indian lunch', 'Adyar · Sample restaurant', 'Vegetarian meals with rice, sambar and seasonal sides.', 'Approx. ₹120 / meal'],
      ['Smarter everyday', 'Make public transport your default', 'Adyar → Guindy · Sample route', 'Compare a local bus and MRTS connection before choosing your commute.', 'Approx. ₹40 one way'],
    ],
  },
  arjun: {
    name: 'Arjun', fullName: 'Arjun Menon', role: 'Working professional', age: 29,
    greeting: 'Make today yours, Arjun.',
    intro: 'A smoother commute. A quieter home. A little more time for yourself.',
    priorities: 'Private home · Guindy office · Low commute',
    matching: 'Private housing + quick lunches + a shorter commute',
    audience: 'a working professional',
    title: 'Less time commuting. More time living.',
    description: 'Your workday is busy enough. Let your neighbourhood do more for you.',
    budget: 45000, neighbourhood: 'Guindy', diet: 'Mixed menu',
    transport: 'Metro-first commute',
    picks: [
      ['Private stay', 'Guindy compact 1 BHK', 'Guindy · Sample listing', 'A private apartment with a workspace corner near the office district.', '₹19,000 / month'],
      ['Workday lunch', 'Velachery Lunch Room', 'Velachery · Fictional restaurant', 'A weekday lunch menu with vegetarian choices.', 'Approx. ₹250 / person'],
      ['Metro-first commute', 'Anna Nagar → Guindy', 'Chennai · Sample route', 'Compare a Metro connection with a short last-mile transfer.', '45–60 min · ₹40–60 sample'],
    ],
  },
  meera: {
    name: 'Meera', fullName: 'Meera Iyer', role: 'Elderly traveller', age: 68,
    greeting: 'Welcome to Chennai, Meera.',
    intro: 'Comfortable stays, easy journeys and unhurried discoveries.',
    priorities: 'Lift access · Nearby care · Low-walking routes',
    matching: 'Lift access + nearby care + low-walking routes',
    audience: 'an elderly traveller',
    title: 'A comfortable base. A city to savour.',
    description: 'An unhurried Chennai stay, with comfort and reassurance close by.',
    budget: 60000, neighbourhood: 'T. Nagar', diet: 'Vegetarian-friendly',
    transport: 'Low-walking routes · Confirm lift access',
    picks: [
      ['Comfortable stay', 'T. Nagar comfortable stay', 'T. Nagar · Sample listing', 'A lift-served building with reception support. Confirm entrance and bathroom access.', '₹2,000 / night'],
      ['Unhurried lunch', 'Anna Nagar Meals House', 'Anna Nagar · Fictional restaurant', 'A simple vegetarian meal. Ask directly about seating and step-free access.', 'Approx. ₹120 / person'],
      ['Easy transfer', 'Pre-arranged cab', 'Anna Nagar → Guindy · Sample route', 'A door-to-door option with potentially fewer walking transfers.', '45–75 min · ₹350–550 sample'],
    ],
  },
};

export const guides = {
  accommodation: {
    title: 'Find your place to belong.',
    intro: 'Explore illustrative stays across Chennai’s neighbourhoods.',
    eyebrow: 'A better place to start',
    hero: 'Room for your kind of life.',
    description: 'From a student shared room to a comfortable serviced stay. Find the trade-offs that work for you.',
    search: 'Adyar, Anna Nagar, Velachery, Guindy or T. Nagar',
    filters: ['Area: All Chennai', 'Budget: Any', 'Stay type: All', 'Access: Confirm directly'],
    cards: [
      ['Shared / student', 'Adyar student shared stay', 'Adyar · Illustrative listing', 'Shared room · Study desk · Local bus access. Deposit and house rules must be confirmed.', '₹8,000 / month · sample'],
      ['Private / professional', 'Guindy compact 1 BHK', 'Guindy · Illustrative listing', 'Private apartment · Workspace corner · Near the office district. Utilities are additional.', '₹19,000 / month · sample'],
      ['Serviced / traveller', 'T. Nagar comfortable stay', 'T. Nagar · Illustrative listing', 'Lift-served building · Reception support. Check entrance steps and bathroom access.', '₹2,000 / night · sample'],
    ],
    tip: 'Check the full cost before you commit.',
    advice: 'Ask about the deposit, utilities, access needs and travel costs before choosing a stay.',
    link: ['budget', 'Compare your monthly budget'],
  },
  food: {
    title: 'A taste of your new city.',
    intro: 'From a quick tiffin to a slow Sunday lunch.',
    eyebrow: 'Good food, good everyday',
    hero: 'Find your next comfort meal.',
    description: 'Vegetarian-first ideas, practical prices and neighbourhood favourites. All restaurants below are fictional samples.',
    search: 'Search a cuisine, meal or neighbourhood',
    filters: ['Diet: Vegetarian first', 'Price: All budgets', 'Area: Adyar + nearby', 'Dining: Dine-in'],
    cards: [
      ['Vegetarian / tiffin', 'Adyar Tiffin Table', 'Adyar · Fictional restaurant', 'Idli, pongal and filter coffee. A simple breakfast idea for your first week.', 'Approx. ₹80 / person'],
      ['Vegetarian / meals', 'Anna Nagar Meals House', 'Anna Nagar · Fictional restaurant', 'Rice, sambar, rasam and vegetable sides. Ask about allergens and preparation.', 'Approx. ₹120 / person'],
      ['Mixed menu / café', 'Velachery Lunch Room', 'Velachery · Fictional restaurant', 'A workday lunch menu with vegetarian choices. Confirm kitchen practices directly.', 'Approx. ₹250 / person'],
    ],
    tip: 'Find your everyday favourites.',
    advice: 'Check ingredients, prices and opening hours locally before visiting.',
    link: ['local-culture', 'Explore local culture'],
  },
  healthcare: {
    title: 'Care, close to you.',
    intro: 'Explore care options. Always verify facilities and availability.',
    eyebrow: 'Reassurance, within reach',
    hero: 'Start with the right care.',
    description: 'Use this sample to plan ahead. For immediate danger, contact emergency services.',
    search: 'Search an area or a care type',
    filters: ['Care: General', 'Area: Chennai', 'Access: Verify directly', 'Availability: Not live'],
    cards: [
      ['General care', 'Adyar family clinic', 'Adyar · Fictional clinic', 'Illustrative primary-care option. Call the actual provider to check clinicians and appointments.', 'Sample visit: ₹500'],
      ['Hospital care', 'Anna Nagar care centre', 'Anna Nagar · Fictional hospital', 'An example hospital listing. Confirm emergency facilities, insurance and accessible entry.', 'Confirm availability directly'],
      ['Pharmacy', 'T. Nagar pharmacy stop', 'T. Nagar · Fictional pharmacy', 'An example pharmacy listing. Confirm stock and operating hours with a licensed pharmacy.', 'Prescription rules apply'],
    ],
    tip: 'Keep essential information handy.',
    advice: 'Save important care details and numbers somewhere you can find them quickly.',
    link: ['emergency', 'Emergency information'],
  },
  'education-jobs': {
    title: 'Your next chapter starts here.',
    intro: 'Discover study pathways and career opportunities in Chennai.',
    eyebrow: 'Learn something. Build something.',
    hero: 'A city full of next steps.',
    description: 'Illustrative pathways for students and professionals. Listings and application details are samples.',
    search: 'Search a course, role or skill',
    filters: ['Show: Learning + jobs', 'Location: Chennai', 'Type: All', 'Experience: Entry + mid'],
    cards: [
      ['Learn / campus', 'Explore Adyar study pathways', 'Adyar · Sample education guide', 'Research local institutions, entry requirements, fees and student support directly.', 'Research local options'],
      ['Work / design', 'Junior product designer', 'Guindy · Fictional employer', 'Sample hybrid role with a portfolio-led application.', 'Illustrative ₹4–6 LPA'],
      ['Learn / short course', 'Build practical digital skills', 'Velachery · Fictional training centre', 'A sample weekend analytics course. Verify provider credentials and placement claims.', 'Illustrative ₹5,000 / course'],
    ],
    tip: 'Give yourself time to compare.',
    advice: 'Confirm requirements, fees and deadlines with the relevant institution or employer.',
    link: ['transportation', 'Compare sample commutes'],
  },
  'local-culture': {
    title: 'Feel a little more local.',
    intro: 'Small rituals. Warm welcomes. A city worth getting to know.',
    eyebrow: 'Go from visitor to a little more local',
    hero: 'Chennai, beyond the checklist.',
    description: 'Discover the everyday rituals that give a place its character. Explore respectfully and at your own pace.',
    search: 'Search a neighbourhood, tradition or experience',
    filters: ['Explore: Everyday culture', 'Pace: Unhurried', 'Area: All Chennai', 'Cost: Low-cost ideas'],
    cards: [
      ['A local hello', 'Start with “Vanakkam”', 'Everyday Chennai · Culture guide', 'A warm Tamil greeting. Try “Nandri” for thank you. A little effort can open a conversation.', 'Small words, warmer welcomes'],
      ['A quiet morning', 'An unhurried Mylapore visit', 'Mylapore · Sample itinerary', 'Explore early, dress respectfully at places of worship and ask before taking photographs.', 'Allow 60–90 min · sample'],
      ['A seaside pause', 'An evening by the coast', 'Besant Nagar · Sample outing', 'Enjoy a gentle promenade stroll. Check weather, accessibility and safe local conditions.', 'Low-cost outing idea'],
    ],
    tip: 'Take it at your own pace.',
    advice: 'Plan for breaks, confirm access where needed and leave room for small discoveries.',
    link: ['food', 'Explore local food'],
  },
};

export const transportCards = [
  ['Public transit', 'Metro + short last mile', 'Anna Nagar Tower → Guindy', 'Sample connection: change at Alandur for Guindy. Check the operator’s route map and service updates.', '45–60 min · ₹40–60 sample'],
  ['Door to door', 'Pre-arranged cab', 'Anna Nagar → Guindy', 'Potentially fewer walking transfers. Traffic and step-in height can affect comfort.', '45–75 min · ₹350–550 sample'],
  ['Budget alternative', 'Local bus connection', 'Anna Nagar → Guindy', 'Verify stops and service numbers locally. Crowding and journey time vary.', '60–90 min · ₹20–50 sample'],
];

export const savedCards = [
  ['Saved / stay', 'Adyar student shared stay', 'Adyar · Sample listing', 'A shared room to research for your student chapter.', '₹8,000 / month · sample', 'accommodation'],
  ['Saved / food', 'Anna Nagar Meals House', 'Anna Nagar · Fictional restaurant', 'A vegetarian lunch idea for your first Chennai week.', 'Approx. ₹120 / person', 'food'],
  ['Saved / culture', 'A slower Mylapore morning', 'Mylapore · Sample itinerary', 'A thoughtful introduction to the neighbourhood with breaks.', 'Explore the culture guide', 'local-culture'],
];

export const expenses = [
  ['Rent & accommodation', 8000], ['Food & groceries', 3600],
  ['Transportation', 1200], ['Utilities & connectivity', 900],
  ['Study & learning', 1300], ['Leisure & personal', 1500],
];

const rupees = new Intl.NumberFormat('en-IN');
export const money = (amount) => '₹' + rupees.format(amount);
