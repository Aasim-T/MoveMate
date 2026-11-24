import { catalog } from './bengaluru.mjs';
import { rankWithGemini } from './gemini.mjs';
import { foodOptions, interestOptions, reasons, recommendationCategories, transportOptions } from './profile.mjs';

const label = { ...foodOptions, ...transportOptions, ...interestOptions, ...reasons };
const maxByCategory = { food: 3, places: 4, transport: 3, essential_services: 4 };

function preferencesFor(category, profile) {
  if (category === 'food') return profile.foodPreferences;
  if (category === 'transport') return profile.transportPreferences;
  if (category === 'places') return profile.interests;
  return [];
}

function matchingTags(entry, profile) {
  return preferencesFor(entry.category, profile).filter((tag) => entry.tags.includes(tag));
}

function isEligible(entry, profile) {
  if (entry.category !== 'food') return true;
  const diet = ['vegan', 'vegetarian', 'non-vegetarian'].find((value) => profile.foodPreferences.includes(value));
  return !diet || entry.tags.includes(diet);
}

function relevance(entry, profile) {
  return matchingTags(entry, profile).length * 4
    + Number(entry.tags.includes(profile.reason))
    + Number(Boolean(entry.budgetFlexible) && profile.monthlyBudget <= 20000);
}

function publicRecommendation(entry, profile) {
  const matches = matchingTags(entry, profile);
  let reason = 'A starting point for settling into Bengaluru.';
  if (matches.length) reason = 'Matches your preferences for ' + matches.map((tag) => label[tag].toLowerCase()).join(' and ') + '.';
  else if (entry.tags.includes(profile.reason)) reason = 'Useful when moving for ' + reasons[profile.reason].toLowerCase() + '.';
  else if (entry.category === 'essential_services') reason = 'Helps you identify everyday services during your first week.';
  if (entry.budgetFlexible && profile.monthlyBudget <= 20000) reason += ' Compare current costs against your monthly budget.';
  const { tags, budgetFlexible, ...details } = entry;
  return { ...details, reason };
}

function settlingPlan(guide, profile) {
  const dailyDestination = { college: 'campus', work: 'workplace', family: 'family’s usual destinations', other: 'usual destination' }[profile.reason];
  const task = (text, recommendation) => recommendation
    ? { text, recommendationId: recommendation.id }
    : { text };
  return [
    { day: 1, title: 'Get the essentials sorted', tasks: [
      task('Walk around your accommodation and note landmarks you can use on your way back.'),
      task('Locate a nearby grocery shop or supermarket and compare a few staple prices.', guide.essential_services.find(({ id }) => id === 'grocery-store')),
      task('Find a nearby pharmacy and check its hours directly.', guide.essential_services.find(({ id }) => id === 'local-pharmacy')),
    ] },
    { day: 2, title: 'Try your daily commute', tasks: [
      task('Plan and test the trip from home to your ' + dailyDestination + '.', guide.transport[0]),
      task('Write down the total fare, journey time and walking portion before choosing your regular route.'),
    ] },
    { day: 3, title: 'Start an everyday routine', tasks: [
      task('Try a meal option that fits your food preferences. Check its price before ordering.', guide.food[0]),
      task('Put one local place you would like to revisit into your weekly routine.', guide.places[0]),
      task('Review your first expenses and decide what to set aside for the rest of the month.'),
    ] },
  ];
}

export async function createGuide(profile, providerOptions) {
  const eligible = catalog.filter((entry) => isEligible(entry, profile));
  const { rankedIds = [], ...personalization } = await rankWithGemini(profile, eligible, providerOptions);
  const ranks = new Map(rankedIds.map((id, index) => [id, index]));
  const rank = (id) => ranks.get(id) ?? Infinity;
  const guide = Object.fromEntries(Object.keys(recommendationCategories).map((category) => [
    category,
    eligible.filter((entry) => entry.category === category)
      .sort((a, b) =>
        relevance(b, profile) - relevance(a, profile) || rank(a.id) - rank(b.id))
      .slice(0, maxByCategory[category])
      .map((entry) => publicRecommendation(entry, profile)),
  ]));
  return { destination: profile.destinationCity, personalization, ...guide, settling_plan: settlingPlan(guide, profile) };
}
