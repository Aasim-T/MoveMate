export const destination = 'Bengaluru';

export const recommendationCategories = {
  food: 'Food', places: 'Places and lifestyle', transport: 'Transportation', essential_services: 'Essential services',
};

export const reasons = {
  college: 'College or study', work: 'Work or internship', family: 'Family', other: 'Other',
};

export const foodOptions = {
  vegetarian: 'Vegetarian', vegan: 'Vegan', 'non-vegetarian': 'Non-vegetarian',
  'south-indian': 'South Indian', 'north-indian': 'North Indian', flexible: 'No preference',
};

export const transportOptions = {
  bus: 'Bus', metro: 'Metro', walking: 'Walking', cab: 'Cab or auto', flexible: 'No preference',
};

export const interestOptions = {
  parks: 'Parks', cafes: 'Cafés', sports: 'Sports', culture: 'Culture', flexible: 'No preference',
};

export const sampleProfile = {
  originCity: 'Chennai', destinationCity: destination, reason: 'college', monthlyBudget: 20000,
  foodPreferences: ['south-indian', 'non-vegetarian'],
  transportPreferences: ['bus', 'metro'], interests: ['parks', 'cafes', 'sports'],
};

function readOptions(input, options, label) {
  if (!Array.isArray(input) || !input.length || input.length > Object.keys(options).length) {
    return { error: 'Select at least one ' + label + '.' };
  }
  if (input.some((key) => typeof key !== 'string' || !Object.hasOwn(options, key))) {
    return { error: 'Choose ' + label + ' from the available options.' };
  }
  const values = [...new Set(input)];
  if (values.includes('flexible') && values.length > 1) {
    return { error: 'Choose specific options or select No preference.' };
  }
  return { values };
}

export function validateProfile(input) {
  const body = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
  const errors = {};
  const originCity = typeof body.originCity === 'string' ? body.originCity.trim().replace(/\s+/g, ' ') : '';
  if (!originCity || originCity.length > 80 || !/^[\p{L}\p{M}][\p{L}\p{M} .,'’\-]*$/u.test(originCity)) {
    errors.originCity = 'Enter a city name with up to 80 characters.';
  }
  if (typeof body.destinationCity !== 'string' || body.destinationCity.trim().toLowerCase() !== destination.toLowerCase()) {
    errors.destinationCity = 'Choose Bengaluru for this prototype.';
  }
  if (typeof body.reason !== 'string' || !Object.hasOwn(reasons, body.reason)) {
    errors.reason = 'Choose a reason for moving.';
  }
  if (!Number.isSafeInteger(body.monthlyBudget) || body.monthlyBudget < 1 || body.monthlyBudget > 10000000) {
    errors.monthlyBudget = 'Enter a whole monthly budget from ₹1 to ₹1,00,00,000.';
  }
  const food = readOptions(body.foodPreferences, foodOptions, 'food preference');
  const transport = readOptions(body.transportPreferences, transportOptions, 'transport preference');
  const interests = readOptions(body.interests, interestOptions, 'interest');
  if (food.error) errors.foodPreferences = food.error;
  else if (food.values.includes('non-vegetarian') && food.values.some((value) => value === 'vegan' || value === 'vegetarian')) {
    errors.foodPreferences = 'Choose either a vegetarian or non-vegetarian preference.';
  }
  if (transport.error) errors.transportPreferences = transport.error;
  if (interests.error) errors.interests = interests.error;
  if (Object.keys(errors).length) return { errors };
  return {
    profile: {
      originCity, destinationCity: destination, reason: body.reason, monthlyBudget: body.monthlyBudget,
      foodPreferences: food.values, transportPreferences: transport.values, interests: interests.values,
    },
  };
}
